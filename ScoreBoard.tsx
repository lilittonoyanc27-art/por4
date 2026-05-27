import React from "react";
import { Player } from "./types";
import { Trophy, Star } from "lucide-react";

interface ScoreBoardProps {
  players: Player[];
  activePlayerId: 1 | 2 | null;
  round?: number;
  maxRounds?: number;
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({
  players,
  activePlayerId,
  round,
  maxRounds,
}) => {
  const p1 = players[0];
  const p2 = players[1];

  return (
    <div className="w-full bg-white/10 backdrop-blur-xl rounded-2xl border border-white/15 p-4 shadow-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Player 1 Details */}
        <div
          className={`flex-1 flex items-center gap-4 p-3 rounded-xl transition-all duration-300 border ${
            activePlayerId === 1
              ? "bg-blue-500/15 border-blue-400/50 ring-2 ring-blue-400/50 shadow-lg scale-[1.02]"
              : "bg-white/5 border-transparent opacity-60"
          }`}
        >
          <div className="relative">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center text-3xl shadow-md ${
              activePlayerId === 1 ? "animate-bounce" : ""
            } bg-gradient-to-br from-blue-500/30 to-indigo-500/10 border border-blue-500/30`}>
              {p1.avatar}
            </div>
            {activePlayerId === 1 && (
              <span className="absolute -top-1 -right-1 bg-amber-500 text-slate-950 p-1 rounded-full text-[10px] font-bold shadow animate-pulse">
                ★
              </span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] bg-blue-550/20 text-blue-300 font-extrabold px-2 py-0.5 rounded-full uppercase tracking-widest border border-blue-500/20">
                Azul 🦁
              </span>
              {activePlayerId === 1 && (
                <span className="text-[10px] text-blue-300 font-semibold animate-pulse">
                  ¡Tu Turno!
                </span>
              )}
            </div>
            <h3 className="text-base font-bold text-white truncate mt-0.5">{p1.name}</h3>
          </div>
          <div className="text-right">
            <span className="text-[9px] text-slate-300 font-bold uppercase tracking-widest">Puntos</span>
            <p className="text-2xl font-black text-blue-400 font-mono tracking-wider">{p1.score}</p>
          </div>
        </div>

        {/* Central Tournament Banner */}
        <div className="flex flex-col items-center justify-center px-4 self-center text-center">
          <div className="flex items-center gap-1 bg-amber-500/20 border border-amber-500/30 px-3 py-1 rounded-full text-amber-300">
            <Trophy className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
            <span className="text-xs font-black tracking-wider uppercase">Gran Torneo</span>
          </div>
          {round !== undefined && maxRounds !== undefined && (
            <div className="mt-1 text-xs font-mono text-slate-300">
              Ronda: <span className="text-emerald-400 font-bold">{round}/{maxRounds}</span>
            </div>
          )}
        </div>

        {/* Player 2 Details */}
        <div
          className={`flex-1 flex items-center gap-4 p-3 rounded-xl transition-all duration-300 border ${
            activePlayerId === 2
              ? "bg-pink-500/15 border-pink-400/50 ring-2 ring-pink-400/50 shadow-lg scale-[1.02]"
              : "bg-white/5 border-transparent opacity-60"
          }`}
        >
          <div className="text-left flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] bg-pink-550/20 text-pink-300 font-extrabold px-2 py-0.5 rounded-full uppercase tracking-widest border border-pink-500/20">
                Rosa 🐼
              </span>
              {activePlayerId === 2 && (
                <span className="text-[10px] text-pink-300 font-semibold animate-pulse">
                  ¡Tu Turno!
                </span>
              )}
            </div>
            <h3 className="text-base font-bold text-white truncate mt-0.5">{p2.name}</h3>
          </div>
          <div className="text-right mr-3">
            <span className="text-[9px] text-slate-300 font-bold uppercase tracking-widest">Puntos</span>
            <p className="text-2xl font-black text-pink-400 font-mono tracking-wider">{p2.score}</p>
          </div>
          <div className="relative">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center text-3xl shadow-md ${
              activePlayerId === 2 ? "animate-bounce" : ""
            } bg-gradient-to-br from-pink-500/30 to-rose-500/10 border border-pink-500/30`}>
              {p2.avatar}
            </div>
            {activePlayerId === 2 && (
              <span className="absolute -top-1 -left-1 bg-amber-500 text-slate-950 p-1 rounded-full text-[10px] font-bold shadow animate-pulse">
                ★
              </span>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
