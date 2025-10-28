import React from "react";

function GameCircle({ circleNum, className, onSelect }) {
  return (
    <div
      className={`game-circle ${className}`}
      onClick={() => onSelect(circleNum)}
    ></div>
  );
}

export default GameCircle;
