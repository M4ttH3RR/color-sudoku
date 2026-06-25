import { useState } from "react";
import "./App.css";

const regions = [
  ["blue", "blue", "blue", "cyan", "cyan", "cyan"],
  ["blue", "blue", "green", "purple", "purple", "cyan"],
  ["blue", "blue", "blue", "purple", "purple", "cyan"],
  ["yellow", "blue", "pink", "pink", "pink", "pink"],
  ["yellow", "yellow", "yellow", "pink", "pink", "pink"],
  ["yellow", "yellow", "yellow", "pink", "pink", "pink"],
];

const regionNames = [
  "blue",
  "cyan",
  "green",
  "purple",
  "yellow",
  "pink",
];

function App() {
  const createBoard = () =>
    Array(6)
      .fill(null)
      .map(() => Array(6).fill("empty"));

  const [board, setBoard] = useState(createBoard());
  const [lives, setLives] = useState(3);

  function countCats() {
    return board.flat().filter((c) => c === "cat").length;
  }

  function hasCatInRow(row) {
    return board[row].includes("cat");
  }

  function hasCatInColumn(col) {
    return board.some((row) => row[col] === "cat");
  }

  function hasCatInRegion(region) {
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 6; c++) {
        if (
          regions[r][c] === region &&
          board[r][c] === "cat"
        ) {
          return true;
        }
      }
    }
    return false;
  }

  function touchesAnotherCat(row, col) {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;

        const nr = row + dr;
        const nc = col + dc;

        if (
          nr >= 0 &&
          nr < 6 &&
          nc >= 0 &&
          nc < 6 &&
          board[nr][nc] === "cat"
        ) {
          return true;
        }
      }
    }

    return false;
  }

  function canPlaceCat(row, col) {
    const region = regions[row][col];

    if (hasCatInRow(row)) return false;
    if (hasCatInColumn(col)) return false;
    if (hasCatInRegion(region)) return false;
    if (touchesAnotherCat(row, col)) return false;

    return true;
  }

  function handleClick(row, col) {
    const newBoard = board.map((r) => [...r]);
    const current = newBoard[row][col];

    if (current === "empty") {
      newBoard[row][col] = "x";
      setBoard(newBoard);
      return;
    }

    if (current === "x") {
      if (canPlaceCat(row, col)) {
        newBoard[row][col] = "cat";
        setBoard(newBoard);
      } else {
        if (lives > 0) {
          setLives((prev) => prev - 1);
        }
      }
      return;
    }

    if (current === "cat") {
      newBoard[row][col] = "empty";
      setBoard(newBoard);
    }
  }

  function checkWin() {
    if (countCats() !== 6) return false;

    for (let r = 0; r < 6; r++) {
      let cats = 0;

      for (let c = 0; c < 6; c++) {
        if (board[r][c] === "cat") cats++;
      }

      if (cats !== 1) return false;
    }

    for (let c = 0; c < 6; c++) {
      let cats = 0;

      for (let r = 0; r < 6; r++) {
        if (board[r][c] === "cat") cats++;
      }

      if (cats !== 1) return false;
    }

    for (const region of regionNames) {
      let cats = 0;

      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 6; c++) {
          if (
            regions[r][c] === region &&
            board[r][c] === "cat"
          ) {
            cats++;
          }
        }
      }

      if (cats !== 1) return false;
    }

    return true;
  }

  function resetPuzzle() {
    setBoard(createBoard());
    setLives(3);
  }

  return (
    <div className="container">
      <h1>COLOR CAT PUZZLE</h1>

      <div className="rules">
        <div>1 Cat per Row</div>
        <div>1 Cat per Column</div>
        <div>Cats can't touch</div>
      </div>

      <div className="status">
        <div>🐱 {countCats()} / 6</div>
        <div>
          {"❤️".repeat(lives)}
        </div>
      </div>

      <div className="board">
        {board.map((row, r) =>
          row.map((cell, c) => (
            <div
              key={`${r}-${c}`}
              className={`cell ${regions[r][c]}`}
              onClick={() => handleClick(r, c)}
            >
              {cell === "cat" && "🐱"}
              {cell === "x" && "✕"}
            </div>
          ))
        )}
      </div>

      <div className="legend">
        <div>Tap 1x = ✕</div>
        <div>Tap 2x = 🐱</div>
      </div>

      <button onClick={resetPuzzle}>
        Reset Puzzle
      </button>

      {checkWin() && (
        <div className="win">
          🎉 Puzzle Solved!
        </div>
      )}

      {lives === 0 && (
        <div className="lose">
          💀 Out of Lives
        </div>
      )}
    </div>
  );
}

export default App;