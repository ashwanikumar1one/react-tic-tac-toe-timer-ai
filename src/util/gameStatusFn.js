export function gameStatusFn(board) {
  if (!board.includes(0)) return;

  const winnerLines = [
    [0, 1, 2, 3],
    [4, 5, 6, 7],
    [8, 9, 10, 11],
    [12, 13, 14, 15],
    [0, 4, 8, 12],
    [1, 5, 9, 13],
    [2, 6, 10, 14],
    [3, 7, 11, 15],
    [0, 5, 10, 15],
    [3, 6, 9, 12],
  ];

  if (!board.some((circle) => circle === 0)) {
    return "Game is Draw!";
  }

  for (const line of winnerLines) {
    const c1 = line[0];
    const c2 = line[1];
    const c3 = line[2];
    const c4 = line[3];

    if (
      board[c1] !== 0 &&
      board[c1] === board[c2] &&
      board[c2] === board[c3] &&
      board[c3] === board[c4]
    ) {
      return `${board[c1] === "player_1" ? "Player 1" : "Player 2"} is Winner!`;
    }
  }

  return null;
}

export function suggestion(board) {
  if (!board.includes(0)) return;

  const blankCirclesIndex = board
    .map((circle, i) => {
      return circle === 0 ? i : null;
    })
    .filter((i) => i != null);

  const selectedBlankCircle =
    blankCirclesIndex[Math.floor(Math.random() * blankCirclesIndex.length)];

  // const suggestedCircle = Math.floor(Math.random() * blankCircles.length);

  return selectedBlankCircle;
}
