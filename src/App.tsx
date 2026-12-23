import { useState } from "react";
import { GamesHub, type GameId } from "@/components/GamesHub";
import { GameFrame } from "@/components/GameFrame";
import MythOrFactGame from "@/components/myth-or-fact/MythOrFactGame";
import { WhatWouldYouDoGame } from "@/components/what-would-you-do/WhatWouldYouDoGame";
import { Dass21Game } from "@/components/dass21/Dass21Game";

function App() {
  const [selectedGame, setSelectedGame] = useState<GameId | null>(null);

  if (selectedGame === "game2") {
    return <MythOrFactGame onExitToHub={() => setSelectedGame(null)} />;
  }

  if (selectedGame === "game4") {
    return <WhatWouldYouDoGame onExitToHub={() => setSelectedGame(null)} />;
  }

  if (selectedGame === "dass21") {
    return <Dass21Game onExitToHub={() => setSelectedGame(null)} />;
  }

  if (selectedGame === "game3") {
    return <GameFrame gameId={selectedGame} onBack={() => setSelectedGame(null)} />;
  }

  return <GamesHub onSelectGame={setSelectedGame} />;
}

export default App;
