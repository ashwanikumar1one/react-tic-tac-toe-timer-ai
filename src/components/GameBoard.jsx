import React, { useState } from "react";
import GameCircle from "./GameCircle";

const NO_PLAYER = 0;
const NUMBER_OF_CIRCLES = 16;

function GameBoard({
  gameStatus,
  board,
  updateBoard,
  currPlayer,
  updatePlayer,
}) {
  function handleCircleClick(circleNum) {
    // If Someone won, return
    if (gameStatus) {
      return;
    }

    // if All Circle filled, return
    if (board[circleNum] !== 0) {
      return;
    }

    // Updating the board as per player move
    updateBoard((prev) => {
      const newBoardStatus = [...prev];
      newBoardStatus[circleNum] = currPlayer;
      return newBoardStatus;
    });

    // Updating the player turn
    updatePlayer((prevPlayer) =>
      prevPlayer === "player_1" ? "player_2" : "player_1"
    );
  }

  return (
    <>
      <div className="game-board">
        {board.map((circle, i) => {
          return (
            <GameCircle
              key={i}
              circleNum={i}
              className={circle}
              onSelect={handleCircleClick}
            />
          );
        })}
      </div>
    </>
  );
}

export default GameBoard;
