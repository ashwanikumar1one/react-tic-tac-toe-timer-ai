import React from "react";

function Footer({ startNewGame, onSuggestMove }) {
  return (
    <div className="footer">
      <button onClick={startNewGame}>New Game</button>
      <button onClick={onSuggestMove}>Suggest</button>
    </div>
  );
}

export default Footer;
