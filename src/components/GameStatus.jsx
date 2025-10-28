import React from "react";

function GameStatus({ gameStatus, currPlayer }) {
  return (
    <div>
      {!gameStatus && (
        <p className="header-text player-number">
          Player {currPlayer === "player_1" ? 1 : 2} turn
        </p>
      )}
      {gameStatus && <p className="header-text winner">{gameStatus}</p>}
    </div>
  );
}

export default GameStatus;
