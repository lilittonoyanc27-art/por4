import React, { useEffect } from "react";
import { Player } from "./types";
import { playVictory } from "./audio";
import { Trophy, Award, RefreshCw, Star } from "lucide-react";

interface TournamentResultsProps {
  players: Player[];
  onRestart: () => void;
}

export const TournamentResults: React.FC<TournamentResultsProps> = ({
  players,
  onRestart,
}) => {
  const p1 = players[0];
  const p2 = players[1];

  useEffect(() => {
    // Play the glorious victory synth cascade
    playVictory();
  }, []);

  const getWinner = () => {
    if (p1.score > p2.score) return p1;
    if (p2.score > p1.score) return p2;
    return null; // Tie
  };

  const winner = getWinner();

  const getCongratulationsText = () => {
    if (winner === null) {
      return "Ոչ-ոքի: Դուք երկուսդ էլ հրաշալի խաղացիք:";
    } else {
      return `« ${winner.name} »-ը դարձավ իսպաներենի չեմպիոն: ¡Felicidades!`;
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white/10 border border-white/10 rounded-[32px] p-6 sm:p-10 text-center shadow-2xl relative overflow-hidden backdrop-blur-2xl">
      
      {/* Decorative background glows */}
      <div className="absolute -top-12 -left-12 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-pink-500/10 rounded-full blur-2xl pointer-events-none" />
      
      {/* Trophy Section */}
      <div className="relative inline-block my-4">
        <div className="w-24 h-24 bg-gradient-to-tr from-amber-300 via-amber-400 to-amber-600 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-amber-500/20 ring-4 ring-amber-500/30">
          <Trophy className="w-12 h-12 text-slate-950 animate-bounce" />
        </div>
        <div className="absolute top-0 right-0 bg-emerald-500 p-1.5 rounded-full shadow-lg">
          <Star className="w-4 h-4 text-white fill-white animate-pulse" />
        </div>
      </div>

      <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight mt-4">
        {winner === null ? "¡Empate de Gigantes!" : "¡Tenemos Campeón!"}
      </h1>
      
      <p className="text-base sm:text-lg font-bold text-amber-300 mt-2 max-w-md mx-auto px-4 leading-relaxed">
        {getCongratulationsText()}
      </p>

      {/* Comparison Grid */}
      <div className="grid grid-cols-2 gap-4 mt-8 max-w-md mx-auto">
        {/* Player 1 Card (Blue) */}
        <div className={`p-5 rounded-2xl border flex flex-col items-center gap-2 bg-gradient-to-br ${
          winner === p1 
            ? "from-blue-500/15 to-white/5 border-blue-500/50 shadow-xl shadow-blue-500/5 scale-103" 
            : "from-white/5 to-white/0 border-white/5 opacity-75"
        }`}>
          {winner === p1 && (
            <span className="text-[10px] bg-blue-500 text-white font-black px-3 py-0.5 rounded-full uppercase tracking-wider mb-1 flex items-center gap-1">
              <Award className="w-3 h-3" /> Ganador
            </span>
          )}
          <span className="text-4xl">{p1.avatar}</span>
          <h4 className="font-extrabold text-sm text-slate-100 truncate w-full">{p1.name}</h4>
          <span className="text-xs text-slate-400">Puntaje final:</span>
          <p className="text-3xl font-black text-blue-400 font-mono">{p1.score}</p>
        </div>

        {/* Player 2 Card (Pink) */}
        <div className={`p-5 rounded-2xl border flex flex-col items-center gap-2 bg-gradient-to-br ${
          winner === p2 
            ? "from-pink-500/15 to-white/5 border-pink-500/50 shadow-xl shadow-pink-500/5 scale-103" 
            : "from-white/5 to-white/0 border-white/5 opacity-75"
        }`}>
          {winner === p2 && (
            <span className="text-[10px] bg-pink-500 text-white font-black px-3 py-0.5 rounded-full uppercase tracking-wider mb-1 flex items-center gap-1">
              <Award className="w-3 h-3" /> Ganador
            </span>
          )}
          <span className="text-4xl">{p2.avatar}</span>
          <h4 className="font-extrabold text-sm text-slate-100 truncate w-full">{p2.name}</h4>
          <span className="text-xs text-slate-400">Puntaje final:</span>
          <p className="text-3xl font-black text-pink-400 font-mono">{p2.score}</p>
        </div>
      </div>

      {/* Play Game again action */}
      <div className="mt-10">
        <button
          onClick={onRestart}
          className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:brightness-110 text-white font-black rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2 mx-auto cursor-pointer"
        >
          <RefreshCw className="w-4.5 h-4.5 animate-spin-slow text-white" />
          <span className="text-sm uppercase tracking-wide">Jugar de Nuevo</span>
        </button>
      </div>

    </div>
  );
};
