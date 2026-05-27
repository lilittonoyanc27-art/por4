import { useState } from "react";
import { Player, GameType } from "./types";
import { ScoreBoard } from "./ScoreBoard";
import { NumberGame } from "./NumberGame";
import { SentenceGame } from "./SentenceGame";
import { VocabGame } from "./VocabGame";
import { TournamentResults } from "./TournamentResults";
import { PastVerbsGame } from "./PastVerbsGame";
import { AVATARS } from "./spanishData";
import { playClick } from "./audio";
import { Gamepad2, Users, BookOpen, Star, HelpCircle } from "lucide-react";

export default function App() {
  // Game flow control
  const [activeScreen, setActiveScreen] = useState<GameType>("menu");

  // Player configurations
  const [player1Name, setPlayer1Name] = useState("Lilit");
  const [player1Avatar, setPlayer1Avatar] = useState("🦊");
  const [player2Name, setPlayer2Name] = useState("Erick");
  const [player2Avatar, setPlayer2Avatar] = useState("🐼");

  // Tournament scores & configurations
  const [players, setPlayers] = useState<Player[]>([
    {
      id: 1,
      name: "Jugador 1",
      avatar: "🦊",
      score: 0,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-550/30",
      glowColor: "shadow-blue-500/10",
    },
    {
      id: 2,
      name: "Jugador 2",
      avatar: "🐼",
      score: 0,
      color: "text-pink-400",
      bgColor: "bg-pink-500/10",
      borderColor: "border-pink-550/30",
      glowColor: "shadow-pink-500/10",
    },
  ]);

  const [activePlayerId, setActivePlayerId] = useState<1 | 2>(1);
  const [gameSetupDone, setGameSetupDone] = useState(false);

  // Help info overlay state
  const [showHowTo, setShowHowTo] = useState(false);

  const startTournament = () => {
    playClick();
    setPlayers([
      {
        id: 1,
        name: player1Name.trim() || "Jugador 1",
        avatar: player1Avatar,
        score: 0,
        color: "text-blue-400",
        bgColor: "bg-blue-500/10",
        borderColor: "border-blue-500/30",
        glowColor: "shadow-blue-500/10",
      },
      {
        id: 2,
        name: player2Name.trim() || "Jugador 2",
        avatar: player2Avatar,
        score: 0,
        color: "text-pink-400",
        bgColor: "bg-pink-500/10",
        borderColor: "border-pink-500/30",
        glowColor: "shadow-pink-500/10",
      },
    ]);
    setActivePlayerId(1);
    setGameSetupDone(true);
    setActiveScreen("menu");
  };

  const handleScoreUpdate = (playerId: 1 | 2, points: number) => {
    setPlayers((prev) =>
      prev.map((player) =>
        player.id === playerId ? { ...player, score: player.score + points } : player
      )
    );
  };

  const toggleTurn = () => {
    setActivePlayerId((curr) => (curr === 1 ? 2 : 1));
  };

  const resetAllScores = () => {
    playClick();
    setPlayers((prev) => prev.map((p) => ({ ...p, score: 0 })));
    setGameSetupDone(false);
    setActiveScreen("menu");
  };

  const startSubGame = (type: GameType) => {
    playClick();
    setActiveScreen(type);
  };

  return (
    <div className="min-h-screen bg-[#1a1c2c] text-white flex flex-col font-sans transition-all duration-300 select-none pb-12 relative overflow-hidden">
      {/* Visual background layers */}
      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/40 via-purple-900/20 to-pink-900/40 pointer-events-none" />
      <div className="absolute top-[-100px] left-[-100px] w-96 h-96 bg-blue-500/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-100px] right-[-100px] w-96 h-96 bg-purple-500/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Primary Header Bar */}
      <header className="relative w-full border-b border-white/10 bg-white/5 backdrop-blur-xl z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-3">
          
          {/* Logo Title */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20">
              <span className="text-2xl font-bold animate-pulse">🏆</span>
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight uppercase text-white leading-none font-sans">
                El Duelo Mágico
              </h1>
              <p className="text-blue-300 text-xs font-semibold uppercase tracking-wider mt-0.5">Անհատական Իսպաներեն A1</p>
            </div>
          </div>

          {/* Action Tools */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                playClick();
                setShowHowTo((prev) => !prev);
              }}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full border border-white/15 text-xs font-bold transition-all shadow-inner flex items-center gap-1.5 cursor-pointer"
            >
              <HelpCircle className="w-4 h-4 text-purple-300" />
              <span>Ինչպե՞ս խաղալ</span>
            </button>
          </div>

        </div>
      </header>

      {/* Dynamic Tutorial Overlay */}
      {showHowTo && (
        <div className="w-full bg-white/10 backdrop-blur-2xl border-b border-white/15 px-4 py-5 animate-fade-in relative z-30">
          <div className="max-w-3xl mx-auto flex flex-col gap-2 text-xs sm:text-sm">
            <h3 className="font-extrabold text-white flex items-center gap-1.5 text-sm uppercase tracking-wider">
              <BookOpen className="w-4 h-4 text-purple-400" /> Խաղի Կանոնները (A1 - Español)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-2 text-slate-100 leading-relaxed font-semibold">
              <div className="p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
                <p className="text-yellow-400 font-black mb-1">1. Carrera de Números</p>
                <p className="text-xs text-slate-300 font-medium leading-relaxed">
                  Գուշակիր 1-3000 թվերը: Գրանցիր միավորներ բառերի համընկնմամբ կամ գաղտնիքների որոնմամբ (Más alto / Más bajo):
                </p>
              </div>
              <div className="p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
                <p className="text-purple-400 font-black mb-1">2. Arquitecto de Frases</p>
                <p className="text-xs text-slate-300 font-medium leading-relaxed">
                  Կազմիր նախադասություններ խառը բառերից: Տեղադրիր բառերը ճիշտ հերթականությամբ ըստ հայերեն թարգմանության:
                </p>
              </div>
              <div className="p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
                <p className="text-pink-400 font-black mb-1">3. Vocabulario Temático</p>
                <p className="text-xs text-slate-300 font-medium leading-relaxed">
                  Ստուգեք բառապաշարը՝ Կենդանիներ, Գույներ, Ուտելիք, Դպրոց և Տուն թեմաներից՝ ընտրելով ճիշտ տարբերակը:
                </p>
              </div>
              <div className="p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
                <p className="text-emerald-400 font-black mb-1">4. Verbos del Pasado</p>
                <p className="text-xs text-slate-300 font-medium leading-relaxed">
                  Անցյալ ժամանակներ (Indefinido, Perfecto, Imperfecto) և անկանոն բայերի բացառություններ՝ բանավոր և գրավոր բացատրություններով:
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                playClick();
                setShowHowTo(false);
              }}
              className="self-end mt-2 text-xs text-purple-300 font-bold hover:underline cursor-pointer"
            >
              Փակել հրահանգները [x]
            </button>
          </div>
        </div>
      )}

      {/* Main Core Container */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-8 flex flex-col items-center justify-center relative z-10">
        
        {/* SETUP PHASE menu */}
        {!gameSetupDone && (
          <div className="w-full max-w-2xl bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[32px] p-6 sm:p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center p-3.5 bg-white/5 border border-white/10 rounded-2xl mb-4 text-purple-400">
                <Users className="w-8 h-8 animate-pulse" />
              </div>
              <h2 className="text-3xl font-black text-white tracking-tight uppercase">
                Երկու Խաղացողների Կարգավորում
              </h2>
              <p className="text-xs text-blue-350 mt-1.5 uppercase tracking-widest font-black font-mono">
                Մուտքագրեք անունները և ընտրեք կերպարներ
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Player 1 Card */}
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 shadow-inner flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-blue-400 animate-pulse" />
                  <span className="text-xs text-blue-300 font-black uppercase tracking-wider">
                    Jugador Azul 🦁
                  </span>
                </div>

                <div>
                  <label className="text-[10px] text-white/50 uppercase font-bold tracking-widest block mb-1">
                    Անուն:
                  </label>
                  <input
                    type="text"
                    maxLength={14}
                    value={player1Name}
                    onChange={(e) => setPlayer1Name(e.target.value)}
                    placeholder="Lilit"
                    className="w-full bg-black/25 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-400 font-medium font-sans"
                  />
                </div>

                {/* Avatar choices */}
                <div>
                  <label className="text-[10px] text-white/50 uppercase font-bold tracking-widest block mb-2">
                    Ընտրիր Իլյուստրացիան:
                  </label>
                  <div className="grid grid-cols-5 gap-2">
                    {AVATARS.map((av) => (
                      <button
                        key={`p1_${av.name}`}
                        onClick={() => {
                          playClick();
                          setPlayer1Avatar(av.emoji);
                        }}
                        className={`text-2xl p-2 rounded-xl transition-all duration-200 cursor-pointer ${
                          player1Avatar === av.emoji
                            ? "bg-blue-600 border border-blue-400 scale-110 shadow-lg shadow-blue-500/20"
                            : "bg-white/5 border border-white/5 hover:bg-white/10"
                        }`}
                        title={av.name}
                      >
                        {av.emoji}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Player 2 Card */}
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 shadow-inner flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-pink-400 animate-pulse" />
                  <span className="text-xs text-pink-300 font-black uppercase tracking-wider">
                    Jugador Rosa 🐼
                  </span>
                </div>

                <div>
                  <label className="text-[10px] text-white/50 uppercase font-bold tracking-widest block mb-1">
                    Անուն:
                  </label>
                  <input
                    type="text"
                    maxLength={14}
                    value={player2Name}
                    onChange={(e) => setPlayer2Name(e.target.value)}
                    placeholder="Erick"
                    className="w-full bg-black/25 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-pink-400 font-medium font-sans"
                  />
                </div>

                {/* Avatar choices */}
                <div>
                  <label className="text-[10px] text-white/50 uppercase font-bold tracking-widest block mb-2">
                    Ընտրիր Իլյուստրացիան:
                  </label>
                  <div className="grid grid-cols-5 gap-2">
                    {AVATARS.map((av) => (
                      <button
                        key={`p2_${av.name}`}
                        onClick={() => {
                          playClick();
                          setPlayer2Avatar(av.emoji);
                        }}
                        className={`text-2xl p-2 rounded-xl transition-all duration-200 cursor-pointer ${
                          player2Avatar === av.emoji
                            ? "bg-pink-600 border border-pink-400 scale-110 shadow-lg shadow-pink-500/20"
                            : "bg-white/5 border border-white/5 hover:bg-white/10"
                        }`}
                        title={av.name}
                      >
                        {av.emoji}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            <div className="mt-8 text-center">
              <button
                onClick={startTournament}
                className="px-10 py-4 bg-gradient-to-r from-purple-600 to-pink-600 font-bold uppercase text-xs tracking-widest shadow-lg shadow-pink-500/20 rounded-2xl hover:scale-105 active:scale-95 transition-all text-white flex items-center justify-center gap-2 mx-auto cursor-pointer"
              >
                <span>Սկսել Մրցաշարը</span>
                <Gamepad2 className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        )}

        {/* ACTIVE TOURNEY GAME FLOW */}
        {gameSetupDone && (
          <div className="w-full flex flex-col gap-6">
            
            {/* Show dynamic active scoreboard */}
            {activeScreen !== "scoreboard" && (
              <ScoreBoard
                players={players}
                activePlayerId={activeScreen !== "menu" ? activePlayerId : null}
              />
            )}

            {/* Game Menu List */}
            {activeScreen === "menu" ? (
              <div className="w-full flex flex-col gap-6">
                
                {/* Introduction Callout */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center flex items-center justify-center gap-3">
                  <Star className="w-6 h-6 text-yellow-400 fill-yellow-400 animate-pulse hidden xs:block" />
                  <p className="text-xs sm:text-sm font-bold text-slate-200 leading-relaxed">
                    Բարի գալուստ իսպաներենի սրահ: Ընտրեք ցանկացած խաղ՝ միավորներ վաստակելու համար
                  </p>
                </div>

                {/* Main Contest options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  
                  {/* Contest Card 1: Numbers */}
                  <div className="bg-white/10 backdrop-blur-2xl border border-white/15 p-6 rounded-3xl flex flex-col justify-between shadow-xl shadow-black/30 transition-all duration-300 hover:scale-[1.01]">
                    <div>
                      <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center text-2xl mb-4 shadow-lg shadow-orange-500/10">
                        🔢
                      </div>
                      <h3 className="text-lg font-black text-white">1. El Rey de Números</h3>
                      <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                        Հետաքրքիր խաղեր թվերի մասին: 1-ից մինչև 3000 թվերի գուշակություն (շուրջ 20 թիվ)
                      </p>
                    </div>
                    <button
                      onClick={() => startSubGame("numbers")}
                      className="mt-6 w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 font-bold uppercase text-[10px] tracking-widest shadow-lg shadow-pink-500/10 text-white transition active:scale-95 text-center cursor-pointer"
                    >
                      Խաղալ Թվերով
                    </button>
                  </div>

                  {/* Contest Card 2: Sentences */}
                  <div className="bg-white/10 backdrop-blur-2xl border border-white/15 p-6 rounded-3xl flex flex-col justify-between shadow-xl shadow-black/30 transition-all duration-300 hover:scale-[1.01]">
                    <div>
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center text-2xl mb-4 shadow-lg shadow-purple-500/10">
                        🧩
                      </div>
                      <h3 className="text-lg font-black text-white">2. Arquitecto de Frases</h3>
                      <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                        Սովորիր նախադասություններ կառուցել՝ ճիշտ դասավորելով խառնված բառերի քարտերը
                      </p>
                    </div>
                    <button
                      onClick={() => startSubGame("sentences")}
                      className="mt-6 w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 font-bold uppercase text-[10px] tracking-widest shadow-lg shadow-pink-500/10 text-white transition active:scale-95 text-center cursor-pointer"
                    >
                      Կառուցել Նախադասություններ
                    </button>
                  </div>

                  {/* Contest Card 3: Vocabulary themed */}
                  <div className="bg-white/10 backdrop-blur-2xl border border-white/15 p-6 rounded-3xl flex flex-col justify-between shadow-xl shadow-black/30 transition-all duration-300 hover:scale-[1.01]">
                    <div>
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl flex items-center justify-center text-2xl mb-4 shadow-lg shadow-blue-500/10">
                        🦁
                      </div>
                      <h3 className="text-lg font-black text-white">3. Duelo Temático</h3>
                      <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                        Բառերի մրցույթ՝ Կենդանիներ, Գույներ, Ուտելիք, Դպրոց և Տուն թեմաներից
                      </p>
                    </div>
                    <button
                      onClick={() => startSubGame("vocab")}
                      className="mt-6 w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 font-bold uppercase text-[10px] tracking-widest shadow-lg shadow-pink-500/10 text-white transition active:scale-95 text-center cursor-pointer"
                    >
                      Սկսել Բառախաղը
                    </button>
                  </div>

                  {/* Contest Card 4: Past Verbs */}
                  <div className="bg-white/10 backdrop-blur-2xl border border-white/15 p-6 rounded-3xl flex flex-col justify-between shadow-xl shadow-black/30 transition-all duration-300 hover:scale-[1.01]">
                    <div>
                      <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center text-2xl mb-4 shadow-lg shadow-teal-500/10">
                        💬
                      </div>
                      <h3 className="text-lg font-black text-white">4. Verbos del Pasado</h3>
                      <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                        Անցյալ ժամանակներ (Indefinido, Perfecto, Imperfecto) և անկանոնների բացառություններ՝ բացատրություններով
                      </p>
                    </div>
                    <button
                      onClick={() => startSubGame("past-verbs")}
                      className="mt-6 w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 font-bold uppercase text-[10px] tracking-widest shadow-lg shadow-pink-500/15 text-white transition active:scale-95 text-center cursor-pointer"
                    >
                      Սովորել Անցյալը
                    </button>
                  </div>

                </div>

                {/* Final Tournament tallies action or reset */}
                <div className="mt-8 flex flex-col sm:flex-row justify-between items-center bg-white/5 backdrop-blur-xl border border-white/10 p-5 rounded-3xl gap-4">
                  <div>
                    <span className="text-xs text-purple-300 font-bold uppercase tracking-wider">Ընդհանուր Մրցաշարի Գործողություն</span>
                    <h4 className="text-xs text-slate-300 font-medium mt-0.5">Ցանկացած պահի կարող եք ավարտել մրցաշարը և տեսնել հաղթողին</h4>
                  </div>
                  <div className="flex gap-3 flex-wrap">
                    <button
                      onClick={() => {
                        playClick();
                        setActiveScreen("scoreboard");
                      }}
                      className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-950 font-black rounded-xl text-xs hover:scale-103 transition select-none shadow-md shadow-orange-500/15 cursor-pointer"
                    >
                      Ավարտել և Տեսնել Արդյունքները 🏆
                    </button>
                    <button
                      onClick={resetAllScores}
                      className="px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-red-400 rounded-xl text-xs transition cursor-pointer"
                    >
                      Վերսկսել Ամենը
                    </button>
                  </div>
                </div>

              </div>
            ) : null}

            {/* Render subgames */}
            {activeScreen === "numbers" && (
              <NumberGame
                players={players}
                activePlayerId={activePlayerId}
                onScoreUpdate={handleScoreUpdate}
                onNextTurn={toggleTurn}
                onGameEnd={() => setActiveScreen("menu")}
              />
            )}

            {activeScreen === "sentences" && (
              <SentenceGame
                players={players}
                activePlayerId={activePlayerId}
                onScoreUpdate={handleScoreUpdate}
                onNextTurn={toggleTurn}
                onGameEnd={() => setActiveScreen("menu")}
              />
            )}

            {activeScreen === "vocab" && (
              <VocabGame
                players={players}
                activePlayerId={activePlayerId}
                onScoreUpdate={handleScoreUpdate}
                onNextTurn={toggleTurn}
                onGameEnd={() => setActiveScreen("menu")}
              />
            )}

            {activeScreen === "past-verbs" && (
              <PastVerbsGame
                players={players}
                activePlayerId={activePlayerId}
                onScoreUpdate={handleScoreUpdate}
                onNextTurn={toggleTurn}
                onGameEnd={() => setActiveScreen("menu")}
              />
            )}

            {activeScreen === "scoreboard" && (
              <TournamentResults
                players={players}
                onRestart={resetAllScores}
              />
            )}

          </div>
        )}

      </main>
      
      {/* Small informative Footer */}
      <footer className="mt-auto text-center w-full max-w-md mx-auto px-4 pointer-events-none select-none animate-pulse">
        <p className="text-[10px] text-slate-605 font-bold uppercase tracking-widest text-slate-500">
          🇪🇸 ¡Aprende Español Jugando! 🇪🇸
        </p>
      </footer>
    </div>
  );
}
