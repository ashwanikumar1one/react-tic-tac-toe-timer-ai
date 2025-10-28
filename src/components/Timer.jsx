import React, { useEffect, useState, useRef } from "react";

const INIT_TIMER = 8;

function Timer({ onSuggestMove, updatePlayer, gameStatus }) {
  const intervalId = useRef();

  const [timeLeft, setTimeLeft] = useState(INIT_TIMER);

  useEffect(() => {
    intervalId.current = setInterval(() => {
      //   console.log(timeLeft);
      setTimeLeft((prev) => {
        if (gameStatus !== null) {
          clearInterval(intervalId.current);
          return INIT_TIMER;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId.current);
  }, [timeLeft, gameStatus]);

  useEffect(() => {
    if (timeLeft <= 0) {
      onSuggestMove();
      //   updatePlayer((prev) => (prev === "player_1" ? "player_2" : "player_1"));
      //  clearInterval(intervalId.current);
      setTimeLeft(8);
    }
  }, [timeLeft]);

  return <div className="header-text timer">{timeLeft}</div>;
}

export default Timer;
