import { useState } from "react";
import "./App.css";

function App() {
  const size = 4;

  const [board, setBoard] = useState(
    Array(size)
      .fill(null)
      .map(() => Array(size).fill(""))
  );

  const colors = ["🔴", "🔵", "🟢", "🟡"];

function isValid(board, row, col, color) {
  // Check row
  for (let c = 0; c < 4; c++) {
    if (c !== col && board[row][c] === color) {
      return false;
    }
  }

  // Check column
  for (let r = 0; r < 4; r++) {
    if (r !== row && board[r][col] === color) {
      return false;
    }
  }

  return true;
}

function handleClick(row, col) {
  const newBoard = board.map((r) => [...r]);

  const current = newBoard[row][col];
  const currentIndex = colors.indexOf(current);
  const nextColor = colors[(currentIndex + 1) % colors.length];

  if (isValid(newBoard, row, col, nextColor)) {
    newBoard[row][col] = nextColor;
    setBoard(newBoard);
  }
}

function checkWin() {
  return board.every(row =>
    row.every(cell => cell !== "")
  );
}

  return (
    <div>
      <h1>Color Sudoku</h1>

      <div className="board">
        {board.map((row, i) =>
          row.map((cell, j) => (
            <div
              key={`${i}-${j}`}
              className="cell"
              onClick={() => handleClick(i, j)}
            >
              {cell}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

{checkWin() && <h2>You Win!</h2>}

export default App;