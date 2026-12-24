import { useEffect, useState } from "react";
import { GamesHub, type GameId } from "@/components/GamesHub";
import { GameFrame } from "@/components/GameFrame";
import { PlayerRegistration } from "@/components/PlayerRegistration";
import { clearPlayer, currentPlayer } from "@/lib/booth";
import { resultSaveState, retryResults } from "@/lib/analytics";
import MythOrFactGame from "@/components/myth-or-fact/MythOrFactGame";
import { WhatWouldYouDoGame } from "@/components/what-would-you-do/WhatWouldYouDoGame";
import { Dass21Game } from "@/components/dass21/Dass21Game";

function App() {
  const [selectedGame, setSelectedGame] = useState<GameId | null>(null);
  const [registered, setRegistered] = useState(() => !!currentPlayer());
  const [save, setSave] = useState(resultSaveState);
  useEffect(() => {
    const update = () => setSave(resultSaveState());
    window.addEventListener("shy:result-save", update);
    return () => window.removeEventListener("shy:result-save", update);
  }, []);
  if (!registered) return <PlayerRegistration onReady={() => setRegistered(true)} />;
  const back = () => setSelectedGame(null);
  const newPlayer = () => {
    if (save.pending || !window.confirm("Finish this player’s session and start a new player?")) return;
    clearPlayer();
    setSelectedGame(null);
    setRegistered(false);
  };

  if (selectedGame === "game2") {
    return <MythOrFactGame onExitToHub={back} />;
  }

  if (selectedGame === "game4") {
    return <WhatWouldYouDoGame onExitToHub={back} />;
  }

  if (selectedGame === "dass21") {
    return <Dass21Game onExitToHub={back} />;
  }

  if (selectedGame === "game3") {
    return <GameFrame gameId={selectedGame} onBack={back} />;
  }

  return <>
    {save.pending > 0 && <div role="status" className="sticky top-0 z-50 border-b-2 border-ink bg-yellow-100 p-3 text-center font-bold">
      {save.saving ? "Saving completed game…" : save.error}
      {!save.saving && <button type="button" className="ml-3 underline" onClick={() => void retryResults()}>Retry saving</button>}
    </div>}
    <GamesHub onSelectGame={setSelectedGame} onNewPlayer={newPlayer} switchingDisabled={save.pending > 0} />
  </>;
}

export default App;
