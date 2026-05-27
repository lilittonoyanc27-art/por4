import React, { useState, useEffect } from "react";
import { Player, SentenceItem } from "./types";
import { SENTENCES } from "./spanishData";
import { playCorrect, playIncorrect, playClick } from "./audio";
import { RotateCcw, HelpCircle, CheckCircle, Sparkles, ArrowRight, ArrowLeft } from "lucide-react";

interface SentenceGameProps {
  players: Player[];
  activePlayerId: 1 | 2;
  onScoreUpdate: (playerId: 1 | 2, points: number) => void;
  onNextTurn: () => void;
  onGameEnd: () => void;
}

export const SentenceGame: React.FC<SentenceGameProps> = ({
  players,
  activePlayerId,
  onScoreUpdate,
  onNextTurn,
  onGameEnd,
}) => {
  const [round, setRound] = useState(1);
  const [currentSentenceItem, setCurrentSentenceItem] = useState<SentenceItem>(SENTENCES[0]);
  
  // Custom scrambled words list
  const [scrambledWords, setScrambledWords] = useState<{ id: string; text: string; idx: number }[]>([]);
  // Words selected by the user to build the phrase
  const [selectedWords, setSelectedWords] = useState<{ id: string; text: string; originalIndex: number }[]>([]);
  
  // Feedback results
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [shuffledSentences, setShuffledSentences] = useState<SentenceItem[]>([]);

  // Configure scrambled sequence on sentence change
  const loadSentence = (item: SentenceItem) => {
    setCurrentSentenceItem(item);
    setChecked(false);
    setIsCorrect(false);
    setSelectedWords([]);

    // Split sentence into words, sanitize spaces
    const words = item.spanish
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "") // remove punctuation for kids
      .split(/\s+/)
      .filter((w) => w.length > 0);

    // Map to objects with unique IDs to support same-word duplicates
    const wordObjs = words.map((w, idx) => ({
      id: `${w}_${idx}`,
      text: w,
      idx,
    }));

    // Shuffle words randomly
    const shuffled = [...wordObjs].sort(() => Math.random() - 0.5);
    setScrambledWords(shuffled);
  };

  // Initialize and shuffle full sentences deck
  useEffect(() => {
    const shuffledDeck = [...SENTENCES].sort(() => Math.random() - 0.5);
    setShuffledSentences(shuffledDeck);
    if (shuffledDeck.length > 0) {
      loadSentence(shuffledDeck[0]);
    }
  }, []);

  // Handle click on scrambled word (add to built container)
  const handleSelectWord = (wordObj: { id: string; text: string; idx: number }) => {
    if (checked) return;
    playClick();
    setSelectedWords((prev) => [
      ...prev,
      { id: wordObj.id, text: wordObj.text, originalIndex: wordObj.idx },
    ]);
    setScrambledWords((prev) => prev.filter((item) => item.id !== wordObj.id));
  };

  // Handle click on built word (remove and return to scrambled container)
  const handleRemoveWord = (wordObj: { id: string; text: string; originalIndex: number }) => {
    if (checked) return;
    playClick();
    setSelectedWords((prev) => prev.filter((item) => item.id !== wordObj.id));
    setScrambledWords((prev) => {
      const restored = { id: wordObj.id, text: wordObj.text, idx: wordObj.originalIndex };
      // Insert in a random position to keep it scrambled
      const copy = [...prev];
      copy.splice(Math.floor(Math.random() * (copy.length + 1)), 0, restored);
      return copy;
    });
  };

  // Reset words state
  const handleReset = () => {
    playClick();
    loadSentence(currentSentenceItem);
  };

  // Validate the built phrase
  const handleCheck = () => {
    const builtText = selectedWords.map((w) => w.text).join(" ").toLowerCase();
    
    // Clean target sentence for simple comparison
    const sanitizedTarget = currentSentenceItem.spanish
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "")
      .split(/\s+/)
      .filter((w) => w.length > 0)
      .join(" ")
      .toLowerCase();

    const correct = builtText === sanitizedTarget;
    setChecked(true);
    setIsCorrect(correct);

    if (correct) {
      playCorrect();
      onScoreUpdate(activePlayerId, 150); // High reward for sentences
    } else {
      playIncorrect();
    }
  };

  // Proceed to next round
  const proceedNextRound = () => {
    if (round >= 10 || round >= shuffledSentences.length) {
      onGameEnd();
    } else {
      const nextIdx = round;
      setRound((prev) => prev + 1);
      onNextTurn();
      loadSentence(shuffledSentences[nextIdx]);
    }
  };

  // Safe fetch sentence translation helper
  const getPromptTranslation = () => {
    return currentSentenceItem.translation;
  };

  const currentActiveName = players.find((p) => p.id === activePlayerId)?.name || "Jugador";

  return (
    <div className="w-full bg-white/10 backdrop-blur-2xl border border-white/15 rounded-[32px] p-5 sm:p-8 flex flex-col gap-6 shadow-2xl">
      
      {/* Header Info */}
      <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/10 flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              playClick();
              onGameEnd();
            }}
            className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition bg-white/5 hover:bg-white/10 border border-white/10 px-2.5 py-1.5 rounded-xl font-bold cursor-pointer hover:scale-103 active:scale-95"
            title="Menú Principal"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">Menú</span>
          </button>
          <span className="text-xs bg-purple-500/20 text-purple-300 font-extrabold px-3 py-1 rounded-full border border-purple-500/20">
            Arquitecto de Frases 🏛️
          </span>
          <span className="text-xs text-slate-300 font-bold font-mono">
            Ronda {round} de 10
          </span>
        </div>
        <div className="text-xs text-slate-300 font-bold">
          Turno de: <span className="text-cyan-300 font-extrabold uppercase tracking-wide">{currentActiveName}</span>
        </div>
      </div>

      {/* Primary Target prompt card */}
      <div className="text-center bg-black/25 p-6 rounded-2xl border border-white/10 relative overflow-hidden my-2">
        <div className="absolute -top-6 -right-6 w-16 h-16 bg-purple-500/10 rounded-full blur-xl" />
        <span className="text-xs text-purple-300 font-black tracking-widest uppercase block mb-1">
          Traduce la frase al español:
        </span>
        <h3 className="text-lg sm:text-2xl font-black text-white px-2 mb-1.5 selection:bg-slate-800">
          « {getPromptTranslation()} »
        </h3>
        <span className="text-[10px] text-slate-400 font-mono uppercase tracking-widest font-bold">
          (Acomoda las burbujas en el orden correcto)
        </span>
      </div>

      {/* Constructed Area */}
      <div className="flex flex-col gap-2">
        <span className="text-[11px] font-black text-slate-300 tracking-widest uppercase ml-1">
          Frase Construida:
        </span>
        <div className="min-h-16 w-full rounded-2xl bg-black/30 p-4 border border-white/10 flex flex-wrap gap-2 items-center justify-center relative shadow-inner">
          {selectedWords.length === 0 ? (
            <span className="text-xs text-slate-400 font-medium italic select-none">
              Haz clic sobre las palabras de abajo...
            </span>
          ) : (
            selectedWords.map((wordObj) => (
              <button
                key={wordObj.id}
                onClick={() => handleRemoveWord(wordObj)}
                disabled={checked}
                className="px-3.5 py-2 bg-gradient-to-r from-emerald-500/10 to-emerald-600/20 hover:from-red-500/10 hover:to-red-600/20 border border-emerald-500/40 hover:border-red-500/40 rounded-xl text-emerald-300 hover:text-red-300 font-bold text-sm transition-all duration-200 transform hover:scale-[0.97] active:scale-95 cursor-pointer shadow-sm select-none"
              >
                {wordObj.text}
              </button>
            ))
          )}
        </div>
      </div>

      {/* Scrambled Bubble list */}
      <div className="flex flex-col gap-2 mt-2">
        <div className="flex justify-between items-center ml-1">
          <span className="text-[11px] font-black text-slate-300 tracking-widest uppercase">
            Palabras Mezcladas:
          </span>
          {selectedWords.length > 0 && !checked && (
            <button
              onClick={handleReset}
              className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 transition-colors font-bold"
            >
              <RotateCcw className="w-3 h-3 text-purple-400" />
              <span>Reiniciar</span>
            </button>
          )}
        </div>
        <div className="min-h-16 w-full rounded-2xl bg-white/5 p-5 border border-white/10 flex flex-wrap gap-2.5 items-center justify-center shadow-inner">
          {scrambledWords.length === 0 && selectedWords.length > 0 ? (
            <div className="text-[10px] text-cyan-300 font-black tracking-widest uppercase animate-pulse">
              ✨ ¡Listo! Haz clic en comprobar abajo ✨
            </div>
          ) : (
            scrambledWords.map((wordObj) => (
              <button
                key={wordObj.id}
                onClick={() => handleSelectWord(wordObj)}
                className="px-4 py-2.5 bg-black/40 hover:bg-black/60 border border-white/10 hover:border-purple-400 rounded-xl text-slate-100 hover:text-purple-300 font-bold text-sm transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer shadow-md select-none"
              >
                {wordObj.text}
              </button>
            ))
          )}
        </div>
      </div>

      {/* Control Actions / Validation feedback */}
      <div className="mt-4 flex flex-col items-center justify-center">
        {!checked ? (
          <button
            onClick={handleCheck}
            disabled={selectedWords.length === 0}
            className={`px-8 py-3.5 rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center gap-2 shadow-lg transition-all duration-200 ${
              selectedWords.length === 0
                ? "bg-white/5 text-slate-500 border border-white/5 cursor-not-allowed"
                : "bg-gradient-to-r from-purple-600 to-pink-600 hover:brightness-110 text-white cursor-pointer active:scale-95 shadow-pink-500/10"
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            <span>Comprobar Frase</span>
          </button>
        ) : (
          <div className="w-full flex flex-col items-center gap-3">
            {isCorrect ? (
              <div className="bg-emerald-500/15 border border-emerald-500/30 p-4 rounded-xl text-center text-emerald-300 max-w-md w-full animate-bounce-short">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <span className="text-xl">🏆</span>
                  <p className="font-extrabold text-sm">¡Excelente Trabajo!</p>
                </div>
                <p className="text-xs mb-1">Has ordenado la frase de manera perfecta.</p>
                <p className="text-[11px] font-bold text-emerald-400 font-mono">+{150} puntos para {currentActiveName}</p>
              </div>
            ) : (
              <div className="bg-rose-500/15 border border-rose-500/30 p-4 rounded-xl text-center text-rose-300 max-w-md w-full animate-shake">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <span className="text-xl">😢</span>
                  <p className="font-extrabold text-sm">Casi correcto...</p>
                </div>
                <p className="text-xs mb-1.5">Intenta leerlo despacio la próxima vez.</p>
                <div className="p-2 sm:p-3 bg-black/40 rounded-xl text-[11px] text-slate-300 border border-white/10 text-left">
                  <span className="font-black text-rose-400 uppercase text-[9px] block tracking-wider">Respuesta correcta:</span>
                  {currentSentenceItem.spanish}
                </div>
              </div>
            )}

            <button
              onClick={proceedNextRound}
              className="px-6 py-2.5 bg-white hover:bg-emerald-400 text-slate-950 font-bold rounded-full text-xs flex items-center gap-1 shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <span>Siguiente Turno</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

    </div>
  );
};
