import React, { useState, useEffect } from "react";
import { Player } from "./types";
import { PastQuestion, PAST_QUESTIONS } from "./pastVerbsData";
import { playCorrect, playIncorrect, playClick } from "./audio";
import { ArrowLeft, ArrowRight, CheckCircle, XCircle, BookOpen, Info, HelpCircle } from "lucide-react";

interface PastVerbsGameProps {
  players: Player[];
  activePlayerId: 1 | 2;
  onScoreUpdate: (playerId: 1 | 2, points: number) => void;
  onNextTurn: () => void;
  onGameEnd: () => void;
}

export const PastVerbsGame: React.FC<PastVerbsGameProps> = ({
  players,
  activePlayerId,
  onScoreUpdate,
  onNextTurn,
  onGameEnd,
}) => {
  // Game state mode
  // null = Selector, "all" = Practice regular/irregular, "exceptions" = Core exceptions with explanations
  const [subType, setSubType] = useState<"all" | "exceptions" | null>(null);

  const [round, setRound] = useState(1);
  const [questionsDeck, setQuestionsDeck] = useState<PastQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAns, setSelectedAns] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showExplanation, setShowExplanation] = useState(true); // Auto-show explanation after check

  // Start the specified sub-game mode
  const startMode = (mode: "all" | "exceptions") => {
    playClick();
    let deck = [...PAST_QUESTIONS];
    if (mode === "exceptions") {
      deck = deck.filter((q) => q.isException);
    }
    // Shuffle the items
    deck.sort(() => Math.random() - 0.5);
    
    setQuestionsDeck(deck);
    setRound(1);
    setCurrentIdx(0);
    setSelectedAns(null);
    setChecked(false);
    setSubType(mode);
  };

  const currentQuestion = questionsDeck[currentIdx];

  // Handle choice selection
  const handleSelectOption = (opt: string) => {
    if (checked) return;
    playClick();
    setSelectedAns(opt);
  };

  // Validate the answered choice
  const handleAnswerCheck = () => {
    if (!currentQuestion || selectedAns === null || checked) return;

    const correct = selectedAns === currentQuestion.correctAnswer;
    setChecked(true);
    setIsCorrect(correct);

    if (correct) {
      playCorrect();
      // Exceptions mode awards slightly higher points
      const points = currentQuestion.isException ? 180 : 120;
      onScoreUpdate(activePlayerId, points);
    } else {
      playIncorrect();
    }
  };

  // Proceed to the next player's turn or finish
  const proceedNext = () => {
    const totalRounds = subType === "exceptions" ? Math.min(8, questionsDeck.length) : Math.min(10, questionsDeck.length);
    if (round >= totalRounds) {
      playClick();
      onGameEnd();
    } else {
      playClick();
      setRound((prev) => prev + 1);
      setCurrentIdx((prev) => (prev + 1) % questionsDeck.length);
      setSelectedAns(null);
      setChecked(false);
      onNextTurn();
    }
  };

  const currentActiveName = players.find((p) => p.id === activePlayerId)?.name || "Jugador";

  // Render sub-mode selector
  if (subType === null) {
    return (
      <div className="w-full bg-white/10 backdrop-blur-xl border border-white/15 rounded-[32px] p-6 sm:p-10 text-center shadow-2xl relative overflow-hidden">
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

        <div className="w-16 h-16 bg-gradient-to-tr from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto text-4xl mb-4 shadow-lg shadow-pink-500/25">
          💬
        </div>

        <h2 className="text-2.5xl font-black text-white tracking-tight uppercase">
          Verbos del Pasado 🇪🇸
        </h2>
        
        <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto mt-2 leading-relaxed">
          Սովորեք անցյալ ժամանակների կազմությունը (Pretérito Indefinido, Perfecto, Imperfecto) և անկանոն բայերի բացառությունները:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto mt-8">
          
          {/* Mode 1 */}
          <button
            onClick={() => startMode("all")}
            className="p-5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-left transition-all hover:scale-102 active:scale-98 group cursor-pointer"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">🎓</span>
              <span className="text-white group-hover:text-purple-300 font-bold transition text-sm">1. Práctica del Pasado</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-normal">
              Կանոնավոր և անկանոն բայերի համակցված վարժություններ անցյալ ժամանակաձևերով:
            </p>
          </button>

          {/* Mode 2 */}
          <button
            onClick={() => startMode("exceptions")}
            className="p-5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-left transition-all hover:scale-102 active:scale-98 group cursor-pointer"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">⚠️</span>
              <span className="text-yellow-400 group-hover:text-yellow-300 font-bold transition text-sm">2. Duelo de Excepciones</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-normal">
              Մրցույթ հատուկ անկանոնների համար (fui, hice, escrito, era, roto)՝ մանրամասն բացատրություններով:
            </p>
          </button>

        </div>
      </div>
    );
  }

  // Active game view
  if (!currentQuestion) return null;

  const totalRounds = subType === "exceptions" ? Math.min(8, questionsDeck.length) : Math.min(10, questionsDeck.length);

  return (
    <div className="w-full bg-white/10 backdrop-blur-2xl border border-white/15 rounded-[32px] p-5 sm:p-8 flex flex-col gap-6 shadow-2xl relative overflow-hidden">
      
      {/* Absolute background visual details */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Game Header Row */}
      <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/10 flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              playClick();
              setSubType(null);
            }}
            className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white transition bg-white/5 hover:bg-white/10 border border-white/10 px-2.5 py-1.5 rounded-xl font-bold cursor-pointer hover:scale-103 active:scale-95"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Atrás</span>
          </button>
          <span className="text-xs bg-purple-500/20 text-purple-300 font-extrabold px-3 py-1 rounded-full border border-purple-500/20">
            {subType === "exceptions" ? "Excepciones del Pasado 📚" : "Práctica del Pasado ⏳"}
          </span>
        </div>
        <div className="text-xs text-slate-300 font-bold font-mono bg-black/20 px-3 py-1.5 rounded-full border border-white/5">
          Pregunta {round} / {totalRounds}
        </div>
      </div>

      {/* Question Card Box */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center shadow-inner relative">
        <span className="text-[10px] bg-yellow-500/25 text-yellow-300 font-black px-2.5 py-1 rounded-full uppercase tracking-widest absolute top-4 right-4 text-xs">
          {currentQuestion.tense.toUpperCase()} {currentQuestion.isException ? "★ Irregular" : ""}
        </span>
        
        {/* Infinitive Tag */}
        <div className="text-[11px] text-slate-400 font-mono mt-2 mb-1">
          Infinitivo: <span className="text-purple-300 font-bold">{currentQuestion.verb}</span>
        </div>

        {/* Primary Spanish sentence with missing verb */}
        <h3 className="text-lg sm:text-2xl font-black text-white px-2 mt-4 select-text leading-snug">
          {currentQuestion.question}
        </h3>

        {/* Translation Boxes */}
        <div className="mt-4 flex flex-col items-center gap-1">
          {/* Armenian translation */}
          <div className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 justify-center">
            <span className="text-[10px] bg-sky-500/25 text-sky-300 font-bold px-1.5 py-0.5 rounded uppercase font-mono">ARM</span>
            <span>{currentQuestion.translation}</span>
          </div>
          {/* Russian translation */}
          <div className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 justify-center">
            <span className="text-[10px] bg-pink-500/25 text-pink-300 font-bold px-1.5 py-0.5 rounded uppercase font-mono">RU</span>
            <span>{currentQuestion.translationRu}</span>
          </div>
        </div>

        {/* Current Turn Badge */}
        <div className="mt-5 inline-flex items-center gap-1.5 bg-indigo-500/10 text-indigo-300 text-xs font-semibold uppercase px-4 py-1.5 rounded-full border border-indigo-500/20">
          <span>Turno de:</span>
          <span className="font-extrabold">{currentActiveName}</span>
        </div>
      </div>

      {/* Answers Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
        {currentQuestion.options.map((opt) => {
          // Dynamic classes based on game status
          let btnClass = "bg-white/5 hover:bg-white/10 border-white/10 text-white";
          
          if (checked) {
            if (opt === currentQuestion.correctAnswer) {
              btnClass = "bg-emerald-500/20 border-emerald-500/60 text-emerald-300 font-bold shadow-lg shadow-emerald-500/5";
            } else if (opt === selectedAns) {
              btnClass = "bg-rose-500/20 border-rose-500/60 text-rose-300 line-through opacity-70";
            } else {
              btnClass = "bg-white/0 border-white/5 text-slate-500 opacity-40 pointer-events-none";
            }
          } else if (opt === selectedAns) {
            btnClass = "bg-purple-600/30 border-purple-400 scale-[1.01] text-purple-300 font-bold ring-2 ring-purple-500/20 shadow-lg";
          }

          return (
            <button
              key={`pas_opt_${opt}`}
              onClick={() => handleSelectOption(opt)}
              disabled={checked}
              className={`p-4 text-left rounded-xl border text-sm transition-all duration-250 flex items-center justify-between ${btnClass} ${!checked ? "hover:scale-[1.01] active:scale-[0.99] cursor-pointer" : ""}`}
            >
              <span className="font-medium font-mono">{opt}</span>
              {checked && opt === currentQuestion.correctAnswer && (
                <CheckCircle className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
              )}
              {checked && opt === selectedAns && opt !== currentQuestion.correctAnswer && (
                <XCircle className="w-4.5 h-4.5 text-rose-400 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Submit / Action Container */}
      <div className="mt-4 flex flex-col gap-4">
        {!checked ? (
          <button
            onClick={handleAnswerCheck}
            disabled={selectedAns === null}
            className={`w-full py-4 rounded-xl font-bold uppercase text-xs tracking-widest transition-all duration-300 select-none ${
              selectedAns !== null
                ? "bg-gradient-to-r from-purple-600 to-pink-600 shadow-md hover:scale-102 active:scale-98 text-white cursor-pointer"
                : "bg-white/5 border border-white/10 text-slate-500 opacity-50 cursor-not-allowed"
            }`}
          >
            Comprobar Respuesta
          </button>
        ) : (
          <div className="flex flex-col gap-4 animate-fade-in">
            {/* Feedback alert banner */}
            <div className={`p-4 rounded-xl border flex items-center gap-3 ${
              isCorrect ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300" : "bg-rose-500/10 border-rose-500/20 text-rose-300"
            }`}>
              {isCorrect ? (
                <>
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <p className="text-xs sm:text-sm font-bold">
                    ¡Correcto! <span className="font-semibold">+{currentQuestion.isException ? "180" : "120"} puntos para {currentActiveName}.</span>
                  </p>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-rose-400" />
                  <p className="text-xs sm:text-sm font-bold">
                    ¡Incorrecto! <span className="font-semibold">La respuesta correcta era « {currentQuestion.correctAnswer} ».</span>
                  </p>
                </>
              )}
            </div>

            {/* Explanation box */}
            {showExplanation && (
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-left flex flex-col gap-3 shadow-inner relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-purple-500 to-pink-500" />
                
                <h4 className="text-xs font-black text-purple-300 uppercase tracking-widest flex items-center gap-1.5 ml-2">
                  <BookOpen className="w-4 h-4 text-purple-400" /> Explicación / Բացատրություն
                </h4>

                <div className="ml-2 flex flex-col gap-2.5">
                  {/* Russian explanation */}
                  <div className="text-xs leading-relaxed text-slate-200">
                    <span className="text-[10px] bg-pink-500/25 text-pink-300 font-bold px-1.5 py-0.5 rounded uppercase font-mono mr-1">RU</span>
                    <span>{currentQuestion.explanation}</span>
                  </div>

                  {/* Armenian explanation */}
                  <div className="text-xs leading-relaxed text-slate-200">
                    <span className="text-[10px] bg-sky-500/25 text-sky-300 font-bold px-1.5 py-0.5 rounded uppercase font-mono mr-1">ARM</span>
                    <span>{currentQuestion.explanationArm}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Next Round Button */}
            <button
              onClick={proceedNext}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:brightness-110 shadow-lg text-white font-bold rounded-xl text-xs uppercase tracking-widest hover:scale-102 active:scale-98 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{round >= totalRounds ? "Terminar Juego" : "Siguiente Turno"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

    </div>
  );
};
