import React, { useState, useEffect } from "react";
import { Player } from "./types";
import { numberToSpanish } from "./numberUtils";
import { playCorrect, playIncorrect, playClick } from "./audio";
import { Sparkles, ArrowRight, HelpCircle, Flame, ArrowUp, ArrowDown, ArrowLeft } from "lucide-react";

interface NumberGameProps {
  players: Player[];
  activePlayerId: 1 | 2;
  onScoreUpdate: (playerId: 1 | 2, points: number) => void;
  onNextTurn: () => void;
  onGameEnd: () => void;
}

export const NumberGame: React.FC<NumberGameProps> = ({
  players,
  activePlayerId,
  onScoreUpdate,
  onNextTurn,
  onGameEnd,
}) => {
  // Game Subtypes
  // "quiz" = Word to digit matching
  // "detective" = Hot/Cold Guessing Game
  const [subType, setSubType] = useState<"quiz" | "detective" | null>(null);

  // --- QUIZ SUB-GAME STATE ---
  const [quizRound, setQuizRound] = useState(1);
  const [targetNumber, setTargetNumber] = useState<number>(0);
  const [targetWord, setTargetWord] = useState<string>("");
  const [options, setOptions] = useState<number[]>([]);
  const [quizFeedback, setQuizFeedback] = useState<{ isCorrect: boolean; text: string } | null>(null);

  // --- DETECTIVE SUB-GAME STATE ---
  const [secretNumber, setSecretNumber] = useState<number>(0);
  const [detectiveGuess, setDetectiveGuess] = useState("");
  const [detectiveHistory, setDetectiveHistory] = useState<{ player: string; pId: 1|2; guess: number; hint: "alto" | "bajo" | "correcto" }[]>([]);
  const [minBound, setMinBound] = useState(1);
  const [maxBound, setMaxBound] = useState(3000);
  const [detectiveRounds, setDetectiveRounds] = useState(1); // Play multiple secrets (e.g. up to 5 secrets)
  const [detectiveWinner, setDetectiveWinner] = useState<1 | 2 | null>(null);

  // Toggle Languages help label
  const getHelperLabel = () => {
    return "Գուշակիր թիվը ըստ գրվածքի";
  };

  const getDetectivePlaceholder = () => {
    return "Մուտքագրեք թիվ (1-3000)";
  };

  // Start a new quiz question
  const startNewQuizRound = () => {
    setQuizFeedback(null);
    // Generate a number between 1 and 3000
    const correctNum = Math.floor(Math.random() * 3000) + 1;
    setTargetNumber(correctNum);
    setTargetWord(numberToSpanish(correctNum));

    // Generate 3 false options with similar magnitudes
    const optSet = new Set<number>();
    optSet.add(correctNum);

    while (optSet.size < 4) {
      const deviation = Math.floor(Math.random() * 200) - 100;
      let altNum = correctNum + deviation;
      if (altNum < 1) altNum = Math.floor(Math.random() * 3000) + 1;
      if (altNum > 3000) altNum = Math.floor(Math.random() * 3000) + 1;
      if (altNum !== correctNum) {
        optSet.add(altNum);
      }
    }

    // Shuffle options
    setOptions(Array.from(optSet).sort(() => Math.random() - 0.5));
  };

  // Start detective secret session
  const startNewDetectiveSession = () => {
    const sec = Math.floor(Math.random() * 3000) + 1;
    setSecretNumber(sec);
    setDetectiveHistory([]);
    setMinBound(1);
    setMaxBound(3000);
    setDetectiveGuess("");
    setDetectiveWinner(null);
  };

  // Run initial state loader
  useEffect(() => {
    if (subType === "quiz") {
      setQuizRound(1);
      startNewQuizRound();
    } else if (subType === "detective") {
      setDetectiveRounds(1);
      startNewDetectiveSession();
    }
  }, [subType]);

  // Handle Quiz selection
  const handleQuizSelection = (selected: number) => {
    if (quizFeedback) return; // Prevent double click

    const isCorrect = selected === targetNumber;
    if (isCorrect) {
      playCorrect();
      setQuizFeedback({
        isCorrect: true,
        text: `¡Excelente! El número es ${targetNumber}.`,
      });
      // award points to the active player
      onScoreUpdate(activePlayerId, 100);
    } else {
      playIncorrect();
      setQuizFeedback({
        isCorrect: false,
        text: `¡Oh no! No es correcto. El número era ${targetNumber}.`,
      });
    }
  };

  const proceedQuiz = () => {
    if (quizRound >= 20) {
      onGameEnd();
    } else {
      setQuizRound((prev) => prev + 1);
      onNextTurn();
      startNewQuizRound();
    }
  };

  // Handle Detective Guess Submission
  const handleDetectiveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(detectiveGuess);
    if (isNaN(parsed) || parsed < 1 || parsed > 3000) return;

    playClick();
    const currActive = players.find(p => p.id === activePlayerId)!;

    if (parsed === secretNumber) {
      playCorrect();
      setDetectiveWinner(activePlayerId);
      onScoreUpdate(activePlayerId, 250); // Big reward for secret guessing
      setDetectiveHistory(prev => [
        { player: currActive.name, pId: activePlayerId, guess: parsed, hint: "correcto" },
        ...prev,
      ]);
    } else if (parsed > secretNumber) {
      playIncorrect();
      setMaxBound(prev => Math.min(prev, parsed - 1));
      setDetectiveHistory(prev => [
        { player: currActive.name, pId: activePlayerId, guess: parsed, hint: "bajo" }, // secret is lower
        ...prev,
      ]);
      setDetectiveGuess("");
      onNextTurn();
    } else {
      playIncorrect();
      setMinBound(prev => Math.max(prev, parsed + 1));
      setDetectiveHistory(prev => [
        { player: currActive.name, pId: activePlayerId, guess: parsed, hint: "alto" }, // secret is higher
        ...prev,
      ]);
      setDetectiveGuess("");
      onNextTurn();
    }
  };

  const nextDetectiveSecret = () => {
    if (detectiveRounds >= 5) {
      onGameEnd();
    } else {
      setDetectiveRounds(prev => prev + 1);
      startNewDetectiveSession();
      onNextTurn();
    }
  };

  return (
    <div className="w-full flex flex-col gap-6">
      {/* Quiz / Detective Selector */}
      {subType === null && (
        <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-3xl p-6 sm:p-10 text-center shadow-2xl relative overflow-hidden">
          <button
            onClick={() => {
              playClick();
              onGameEnd();
            }}
            className="absolute top-4 left-4 inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1.5 rounded-xl font-bold cursor-pointer"
            title="Menú Principal"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Menú</span>
          </button>
          <div className="w-16 h-16 bg-gradient-to-tr from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mx-auto text-4xl mb-4 shadow-lg shadow-orange-500/20">
            🔢
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight uppercase">
            Carrera de Números (1 - 3000)
          </h2>
          <p className="text-sm text-slate-300 max-w-md mx-auto mt-2 leading-relaxed">
            Selecciona un modo: modo palabras o búsqueda del número secreto
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto mt-8">
            <button
              onClick={() => {
                playClick();
                setSubType("quiz");
              }}
              className="group text-left p-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/30 transition-all duration-300 shadow-lg flex flex-col gap-2"
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl">🧠</span>
                <span className="text-white group-hover:text-purple-300 font-bold transition">1. Modo Palabras</span>
              </div>
              <p className="text-xs text-slate-300 leading-normal">
                20 rondas. Mira el nombre en español y elige el número correcto.
              </p>
            </button>

            <button
              onClick={() => {
                playClick();
                setSubType("detective");
              }}
              className="group text-left p-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500/30 transition-all duration-300 shadow-lg flex flex-col gap-2"
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl">🕵️‍♂️</span>
                <span className="text-white group-hover:text-blue-300 font-bold transition">2. Número Secreto</span>
              </div>
              <p className="text-xs text-slate-300 leading-normal">
                Número secreto del 1 al 3000. Adivinen por turnos con pistas "Más alto" o "Más bajo".
              </p>
            </button>
          </div>
        </div>
      )}

      {/* --- SUB-GAME 1: QUIZ --- */}
      {subType === "quiz" && (
        <div className="bg-white/10 backdrop-blur-2xl border border-white/15 rounded-[32px] p-5 sm:p-8 flex flex-col gap-6 shadow-2xl">
          <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/10">
            <div className="flex items-center gap-2">
              <span className="text-xs bg-purple-500/20 text-purple-300 font-extrabold px-3 py-1 rounded-full border border-purple-500/20">
                MODO PALABRAS
              </span>
              <span className="text-xs text-slate-300 font-bold font-mono">
                Ronda {quizRound} de 20
              </span>
            </div>
            <button
              onClick={() => {
                playClick();
                setSubType(null);
              }}
              className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white transition bg-white/5 hover:bg-white/10 border border-white/10 px-2.5 py-1.5 rounded-xl font-bold cursor-pointer hover:scale-103 active:scale-95"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Volver</span>
            </button>
          </div>

          <div className="text-center py-6">
            <span className="text-xs text-purple-300 font-bold tracking-widest uppercase block mb-1">
              ¿Qué número es?
            </span>
            <div className="text-2xl sm:text-4xl font-black text-white p-6 rounded-2xl bg-black/30 border border-white/10 inline-block shadow-inner select-none font-sans capitalize tracking-wide">
              {targetWord}
            </div>
            <p className="text-xs text-slate-300 mt-3 italic">
              💡 {getHelperLabel()}
            </p>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-2 gap-4 max-w-xl mx-auto w-full">
            {options.map((opt, idx) => (
              <button
                key={idx}
                disabled={quizFeedback !== null}
                onClick={() => handleQuizSelection(opt)}
                className={`p-6 rounded-2xl text-2xl font-black font-mono tracking-wide border transition-all duration-300 flex flex-col items-center justify-center gap-1 shadow-md ${
                  quizFeedback
                    ? opt === targetNumber
                      ? "bg-gradient-to-r from-emerald-500 to-green-500 border-green-400 text-slate-950 scale-105"
                      : "bg-black/30 border-white/5 text-slate-600"
                    : "bg-white/5 border-white/10 hover:bg-white/15 hover:border-purple-400 text-white hover:scale-[1.03] active:scale-95 cursor-pointer"
                }`}
              >
                <span>{opt}</span>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest font-sans">
                  Opción {idx + 1}
                </span>
              </button>
            ))}
          </div>

          {/* Feedback Section */}
          {quizFeedback && (
            <div className={`p-5 rounded-2xl border max-w-xl mx-auto w-full text-center animate-fade-in ${
              quizFeedback.isCorrect
                ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"
                : "bg-red-500/15 border-red-500/30 text-red-300"
            }`}>
              <div className="flex items-center justify-center gap-2 mb-1">
                <span className="text-xl">{quizFeedback.isCorrect ? "🎉" : "😢"}</span>
                <h4 className="font-extrabold text-sm">
                  {quizFeedback.isCorrect ? "¡Respuesta Correcta!" : "¡Incorrecto!"}
                </h4>
              </div>
              <p className="text-xs mb-3">{quizFeedback.text}</p>
              
              <button
                onClick={proceedQuiz}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 shadow-md shadow-pink-500/10 text-white font-extrabold px-6 py-2.5 rounded-xl text-xs hover:brightness-110 transition active:scale-95"
              >
                <span>Siguiente Turno</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* --- SUB-GAME 2: DETECTIVE --- */}
      {subType === "detective" && (
        <div className="bg-white/10 backdrop-blur-2xl border border-white/15 rounded-[32px] p-5 sm:p-8 flex flex-col gap-6 shadow-2xl">
          <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/10">
            <div className="flex items-center gap-2">
              <span className="text-xs bg-cyan-500/20 text-cyan-300 font-extrabold px-3 py-1 rounded-full border border-cyan-500/20">
                MODO DETECTIVE SECRETO
              </span>
              <span className="text-xs text-slate-300 font-bold font-mono">
                Misión {detectiveRounds} de 5
              </span>
            </div>
            <button
              onClick={() => {
                playClick();
                setSubType(null);
              }}
              className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white transition bg-white/5 hover:bg-white/10 border border-white/10 px-2.5 py-1.5 rounded-xl font-bold cursor-pointer hover:scale-103 active:scale-95"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Volver</span>
            </button>
          </div>

          {/* Search range visual bar */}
          <div className="bg-black/20 p-5 rounded-2xl border border-white/10 text-center">
            <span className="text-xs text-slate-300 uppercase tracking-widest font-black">
              Rango de Búsqueda
            </span>
            <div className="flex items-center justify-center gap-3 mt-3">
              <div className="text-xl sm:text-2xl font-black font-mono text-cyan-300 min-w-16">
                {minBound}
              </div>
              <div className="flex-1 max-w-xs h-3.5 bg-white/5 rounded-full overflow-hidden relative border border-white/10">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-500 rounded-full"
                  style={{
                    width: `${((maxBound - minBound) / 3000) * 100}%`,
                    marginLeft: `${(minBound / 3000) * 100}%`
                  }}
                />
              </div>
              <div className="text-xl sm:text-2xl font-black font-mono text-cyan-300 min-w-16">
                {maxBound}
              </div>
            </div>
            <p className="text-[10px] text-slate-400 mt-2 font-medium font-mono">
              (El número secreto está entre {minBound} y {maxBound})
            </p>
          </div>

          {/* Active Player action form */}
          {detectiveWinner === null ? (
            <form onSubmit={handleDetectiveSubmit} className="max-w-md mx-auto w-full flex flex-col gap-3">
              <div className="text-center mb-1">
                <span className="text-xs text-slate-300">
                  Turno de: <span className="font-extrabold text-cyan-300 uppercase tracking-wider">{players.find(p => p.id === activePlayerId)?.name}</span>
                </span>
              </div>
              <div className="flex gap-2">
                <input
                  type="number"
                  required
                  min={minBound}
                  max={maxBound}
                  value={detectiveGuess}
                  onChange={(e) => setDetectiveGuess(e.target.value)}
                  placeholder={getDetectivePlaceholder()}
                  className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-lg font-mono text-white focus:outline-none focus:border-cyan-400 text-center shadow-inner"
                />
                <button
                  type="submit"
                  className="bg-gradient-to-r from-cyan-500 via-teal-500 to-emerald-500 text-slate-950 font-black px-6 py-3 rounded-xl hover:brightness-110 transition active:scale-95 flex items-center gap-1.5 shadow-md"
                >
                  <span>Adivinar</span>
                  <HelpCircle className="w-5 h-5 mr-0.5" />
                </button>
              </div>
            </form>
          ) : (
            <div className="bg-emerald-500/15 border border-emerald-500/30 p-6 rounded-2xl max-w-md mx-auto text-center animate-bounce-short">
              <div className="text-3xl mb-2">🏆 ¡Encontrado! 🏆</div>
              <p className="text-sm text-slate-200">
                El número secreto era <span className="font-black font-mono text-xl text-emerald-400">{secretNumber}</span>
              </p>
              <p className="text-xs font-semibold text-emerald-300 mt-1">
                Adivinado por: {players.find(p => p.id === detectiveWinner)?.name} (¡+250 puntos!)
              </p>
              
              <button
                onClick={nextDetectiveSecret}
                className="bg-white text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs mt-4 inline-flex items-center gap-1 hover:bg-emerald-400 transition"
              >
                <span>Siguiente Número</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* History Feed */}
          {detectiveHistory.length > 0 && (
            <div className="max-w-md mx-auto w-full bg-black/10 backdrop-blur-md rounded-2xl border border-white/10 p-4">
              <h4 className="text-xs font-black text-slate-300 uppercase tracking-widest mb-3">
                Historial de Intentos
              </h4>
              <div className="max-h-40 overflow-y-auto flex flex-col gap-2 pr-1">
                {detectiveHistory.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs leading-none border ${
                      item.hint === "correcto"
                        ? "bg-emerald-500/20 border-emerald-500/30 text-emerald-300"
                        : item.hint === "alto"
                        ? "bg-rose-500/20 border-rose-500/20 text-rose-300"
                        : "bg-blue-500/20 border-blue-500/20 text-blue-300"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-bold">{item.player}:</span>
                      <span className="font-mono text-sm leading-none font-black">{item.guess}</span>
                    </div>
                    <div className="flex items-center gap-1 font-extrabold uppercase tracking-widest text-[9px]">
                      {item.hint === "correcto" ? (
                        <>
                          <span>¡Correcto!</span>
                          <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                        </>
                      ) : item.hint === "alto" ? (
                        <>
                          <span>¡Más alto!</span>
                          <ArrowUp className="w-3.5 h-3.5 text-rose-300" />
                        </>
                      ) : (
                        <>
                          <span>¡Más bajo!</span>
                          <ArrowDown className="w-3.5 h-3.5 text-blue-300" />
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
