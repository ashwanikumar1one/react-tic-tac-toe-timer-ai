import { useState } from "react";
import GameBoard from "./components/GameBoard";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { gameStatusFn, suggestion } from "./util/gameStatusFn";

import Timer from "./components/Timer";
import GameStatus from "./components/GameStatus";

const NO_PLAYER = 0;
const NUMBER_OF_CIRCLES = 16;

function App() {
  const [player, setPlayer] = useState("player_1");
  const [gameBoard, setGameBoard] = useState(
    Array(NUMBER_OF_CIRCLES).fill(NO_PLAYER)
  );

  // Calculating the Winner
  const gameStatus = gameStatusFn(gameBoard);

  // console.log(gameStatus);

  function startNewGame() {
    setGameBoard((prev) => Array(NUMBER_OF_CIRCLES).fill(NO_PLAYER));
    setPlayer("player_1");
  }

  function suggestMove() {
    if (gameStatus) return;
    const suggestedCircleIndex = suggestion(gameBoard);
    // console.log(suggestedCircleIndex);

    if (suggestedCircleIndex === null) return;

    setGameBoard((prev) => {
      const newBoard = [...prev];
      newBoard[suggestedCircleIndex] = player;
      return newBoard;
    });

    setPlayer((prev) => (prev === "player_1" ? "player_2" : "player_1"));
  }

  return (
    <div className="container">
      <Header>
        <GameStatus currPlayer={player} gameStatus={gameStatus} />
        {gameStatus === null && (
          <Timer
            key={player}
            updatePlayer={setPlayer}
            gameStatus={gameStatus}
            onSuggestMove={suggestMove}
          />
        )}
      </Header>

      <GameBoard
        gameStatus={gameStatus}
        board={gameBoard}
        updateBoard={setGameBoard}
        currPlayer={player}
        updatePlayer={setPlayer}
      />
      <Footer startNewGame={startNewGame} onSuggestMove={suggestMove} />
    </div>
  );
}

export default App;
