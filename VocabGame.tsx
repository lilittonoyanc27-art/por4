import React, { useState, useEffect } from "react";
import { Player, VocabItem } from "./types";
import { VOCAB_TOPICS } from "./spanishData";
import { playCorrect, playIncorrect, playClick } from "./audio";
import { ArrowRight, Trophy, Zap, AlertCircle, ArrowLeft } from "lucide-react";

interface VocabGameProps {
  players: Player[];
  activePlayerId: 1 | 2;
  onScoreUpdate: (playerId: 1 | 2, points: number) => void;
  onNextTurn: () => void;
  onGameEnd: () => void;
}

export const VocabGame: React.FC<VocabGameProps> = ({
  players,
  activePlayerId,
  onScoreUpdate,
  onNextTurn,
  onGameEnd,
}) => {
  const [selectedTopicKey, setSelectedTopicKey] = useState<string | null>(null);
  
  // Quiz specific items
  const [vocabIndex, setVocabIndex] = useState(0);
  const [shuffledItems, setShuffledItems] = useState<VocabItem[]>([]);
  const [options, setOptions] = useState<string[]>([]);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState(false);

  // Set up the selected topic deck
  const startTopic = (key: string) => {
    playClick();
    setSelectedTopicKey(key);
    const originItems = VOCAB_TOPICS[key].items;
    const shuffledDeck = [...originItems].sort(() => Math.random() - 0.5);
    setShuffledItems(shuffledDeck);
    setVocabIndex(0);
    generateOptionsForIndex(0, shuffledDeck, key);
  };

  const generateOptionsForIndex = (index: number, deck: VocabItem[], topicKey?: string) => {
    if (index >= deck.length) return;
    const currentItem = deck[index];
    
    // Choose other random words from same topic
    const activeKey = topicKey || selectedTopicKey;
    if (!activeKey || !VOCAB_TOPICS[activeKey]) return;
    const topicItems = VOCAB_TOPICS[activeKey].items;
    const wrongWordsSet = new Set<string>();
    wrongWordsSet.add(currentItem.word);

    while (wrongWordsSet.size < 4 && wrongWordsSet.size < topicItems.length) {
      const randomItem = topicItems[Math.floor(Math.random() * topicItems.length)];
      wrongWordsSet.add(randomItem.word);
    }

    // Shuffle options
    setOptions(Array.from(wrongWordsSet).sort(() => Math.random() - 0.5));
    setAnswered(false);
    setSelectedAnswer(null);
  };

  const handleOptionClick = (word: string) => {
    if (answered) return;
    setSelectedAnswer(word);
    setAnswered(true);

    const currentItem = shuffledItems[vocabIndex];
    const correct = word.toLowerCase() === currentItem.word.toLowerCase();
    setIsAnswerCorrect(correct);

    if (correct) {
      playCorrect();
      onScoreUpdate(activePlayerId, 100);
    } else {
      playIncorrect();
    }
  };

  const proceedNextQuestion = () => {
    const nextIdx = vocabIndex + 1;
    if (nextIdx >= shuffledItems.length || nextIdx >= 10) {
      onGameEnd();
    } else {
      setVocabIndex(nextIdx);
      onNextTurn();
      generateOptionsForIndex(nextIdx, shuffledItems);
    }
  };

  const currentItem = shuffledItems[vocabIndex];
  const activePlayerName = players.find(p => p.id === activePlayerId)?.name || "Jugador";

  // Safe translation picker
  const getClueTranslation = (item: VocabItem) => {
    return item.translation;
  };

  return (
    <div className="w-full">
      {selectedTopicKey === null ? (
        // Topic Picker
        <div className="bg-white/10 backdrop-blur-xl border border-white/15 rounded-[32px] p-6 sm:p-10 shadow-2xl relative overflow-hidden">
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
          <div className="text-center max-w-md mx-auto mb-8">
            <span className="text-xs text-purple-300 font-extrabold tracking-widest uppercase bg-purple-500/20 px-3 py-1 rounded-full border border-purple-500/20">
              Categorías A1
            </span>
            <h2 className="text-2xl font-black text-white mt-3">
              Desafío de Vocabulario
            </h2>
            <p className="text-sm text-slate-300 mt-2">
              Selecciona un tema en español para comenzar el desafío:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {Object.keys(VOCAB_TOPICS).map((key) => {
              const topic = VOCAB_TOPICS[key];
              return (
                <button
                  key={key}
                  onClick={() => startTopic(key)}
                  className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-400 hover:bg-white/10 transition-all duration-300 shadow-lg text-left flex flex-col justify-between cursor-pointer active:scale-98"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-4xl filter drop-shadow bg-black/35 p-2.5 rounded-xl border border-white/10">
                      {topic.icon}
                    </span>
                    <span className="text-[10px] text-purple-300 bg-purple-555/20 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-white/10">
                      {topic.items.length} palabras
                    </span>
                  </div>
                  <div className="mt-5">
                    <h3 className="text-lg font-black text-white group-hover:text-purple-300 transition-colors">
                      {topic.label}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Aprende las palabras del tema {topic.label}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        // Active Vocabulary Duel Arena
        <div className="bg-white/10 backdrop-blur-2xl border border-white/15 rounded-[32px] p-5 sm:p-8 flex flex-col gap-6 shadow-2xl">
          
          {/* Arena navigation header */}
          <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/10">
            <div className="flex items-center gap-2">
              <span className="text-xs bg-cyan-500/20 text-cyan-300 font-extrabold px-3 py-1 rounded-full uppercase border border-cyan-500/20">
                {VOCAB_TOPICS[selectedTopicKey].label} {VOCAB_TOPICS[selectedTopicKey].icon}
              </span>
              <span className="text-xs text-slate-300 font-bold font-mono">
                Pregunta {vocabIndex + 1} de 10
              </span>
            </div>
            <button
              onClick={() => {
                playClick();
                setSelectedTopicKey(null);
              }}
              className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white transition bg-white/5 hover:bg-white/10 border border-white/10 px-2.5 py-1.5 rounded-xl font-bold cursor-pointer hover:scale-103 active:scale-95"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Tema</span>
            </button>
          </div>

          {/* Core Question Card */}
          {currentItem && (
            <div className="flex flex-col items-center justify-center p-6 bg-black/25 rounded-2xl border border-white/10 text-center relative overflow-hidden">
              <span className="text-[11px] text-purple-300 font-black tracking-widest uppercase bg-purple-500/20 px-3 py-1 rounded-full mb-3 border border-purple-500/20">
                ¿Qué palabra es?
              </span>
              
              {/* Giant high-visibility emoji */}
              <div className="text-7xl sm:text-8xl select-none filter drop-shadow-md animate-bounce-short p-4">
                {currentItem.emoji}
              </div>

              {/* Native hint translation */}
              <p className="text-lg sm:text-2xl font-black text-slate-100 mt-2 text-glow">
                « {getClueTranslation(currentItem)} »
              </p>
              
              <p className="text-xs text-slate-400 font-mono mt-1 font-semibold uppercase tracking-wider">
                Turno de: <span className="text-cyan-300 font-extrabold uppercase tracking-wide">{activePlayerName}</span>
              </p>
            </div>
          )}

          {/* MCQ word options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-xl mx-auto w-full">
            {options.map((word, idx) => {
              const isTargetWordIdx = word.toLowerCase() === currentItem?.word.toLowerCase();
              return (
                <button
                  key={idx}
                  disabled={answered}
                  onClick={() => handleOptionClick(word)}
                  className={`p-4 rounded-xl text-base font-bold capitalize border transition-all duration-300 text-center shadow flex items-center justify-center gap-2 ${
                    answered
                      ? isTargetWordIdx
                        ? "bg-gradient-to-r from-emerald-500 to-green-500 border-green-400 text-slate-950 scale-103 font-extrabold"
                        : selectedAnswer === word
                        ? "bg-rose-500 border-rose-400 text-white opacity-85"
                        : "bg-black/30 border-white/5 text-slate-600 opacity-60"
                      : "bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500 text-white cursor-pointer hover:scale-[1.02] active:scale-95"
                  }`}
                >
                  <span>{word}</span>
                  {answered && isTargetWordIdx && <Zap className="w-4 h-4 text-amber-300 fill-amber-300 animate-pulse" />}
                </button>
              );
            })}
          </div>

          {/* Feedbacks */}
          {answered && (
            <div className={`p-5 rounded-2xl border max-w-xl mx-auto w-full text-center animate-fade-in ${
              isAnswerCorrect
                ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"
                : "bg-red-500/15 border-red-500/30 text-red-300"
            }`}>
              <div className="flex items-center justify-center gap-2">
                <span className="text-lg">{isAnswerCorrect ? "🎉" : "😢"}</span>
                <p className="font-extrabold text-sm">
                  {isAnswerCorrect ? "¡Excelente!" : "¡Incorrecto!"}
                </p>
              </div>
              <p className="text-xs mt-1">
                {isAnswerCorrect
                  ? `Has sumado +100 puntos para ${activePlayerName}`
                  : `La respuesta correcta es "${currentItem.word}"`}
              </p>
              
              <button
                onClick={proceedNextQuestion}
                className="mt-4 px-6 py-2.5 bg-white text-slate-950 font-bold rounded-full text-xs inline-flex items-center gap-1 hover:bg-emerald-400 transition cursor-pointer active:scale-95"
              >
                <span>Siguiente Pregunta</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      )}
    </div>
  );
};
