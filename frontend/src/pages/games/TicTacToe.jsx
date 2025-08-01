import React, { useState, useEffect } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [message, setMessage] = useState("");
  const [gameOver, setGameOver] = useState(false);
  const [scoreX, setScoreX] = useState(0);
  const [scoreO, setScoreO] = useState(0);
  const [playAgainstComputer, setPlayAgainstComputer] = useState(true); // Toggle between Human vs Human or Human vs Computer

  const winCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const checkWin = (newBoard) => {
    return winCombinations.some(([a, b, c]) => {
      return newBoard[a] && newBoard[a] === newBoard[b] && newBoard[a] === newBoard[c];
    });
  };

  const checkDraw = (newBoard) => {
    return newBoard.every((cell) => cell !== "");
  };

  const handleClick = (index) => {
    if (board[index] !== "" || gameOver) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    if (checkWin(newBoard)) {
      setMessage(`Player ${currentPlayer} Wins!`);
      setGameOver(true);

      if (currentPlayer === "X") {
        setScoreX((prev) => prev + 1);
      } else {
        setScoreO((prev) => prev + 1);
      }
    } else if (checkDraw(newBoard)) {
      setMessage("It's a Draw!");
      setGameOver(true);
    } else {
      // Switch to the next player
      setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
    }
  };

  // Trigger the computer's move after a short delay when playing against the computer
  useEffect(() => {
    if (playAgainstComputer && currentPlayer === "O" && !gameOver) {
      const timer = setTimeout(() => {
        makeComputerMove(board);
      }, 500); // AI delay

      return () => clearTimeout(timer);
    }
  }, [currentPlayer, board, playAgainstComputer, gameOver]);

  const makeComputerMove = (currentBoard) => {
    const emptyIndices = currentBoard
      .map((cell, idx) => (cell === "" ? idx : null))
      .filter((idx) => idx !== null);

    if (emptyIndices.length === 0) return;

    // AI makes a random move
    const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];

    const newBoard = [...currentBoard];
    newBoard[randomIndex] = "O";
    setBoard(newBoard);

    if (checkWin(newBoard)) {
      setMessage("Player O Wins!");
      setGameOver(true);
      setScoreO((prev) => prev + 1);
    } else if (checkDraw(newBoard)) {
      setMessage("It's a Draw!");
      setGameOver(true);
    } else {
      setCurrentPlayer("X");
    }
  };

  const restartGame = () => {
    setBoard(Array(9).fill(""));
    setCurrentPlayer("X");
    setMessage("");
    setGameOver(false);
  };

  return (
    <div className="bg-gray-200 min-h-screen flex flex-col items-center justify-start py-8">
      {/* Header */}
      <div className="w-full flex items-center justify-center relative mb-10">
        <Link
          to="/javascriptGames"
          className="absolute left-4 top-1/2 -translate-y-1/2 text-4xl text-black hover:text-gray-700"
        >
          <FaArrowLeft />
        </Link>
        <h1 className="text-5xl font-bold text-center">Tic Tac Toe</h1>
      </div>

      {/* Game Mode Toggle */}
      <div className="mb-6">
        <button
          onClick={() => setPlayAgainstComputer(!playAgainstComputer)}
          className="px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          {playAgainstComputer ? "Switch to Human vs Human" : "Switch to Human vs Computer"}
        </button>
      </div>

      {/* Scoreboard */}
      <div className="flex justify-between gap-8 text-2xl font-semibold mb-6">
        <div className="text-blue-700">Player X: {scoreX}</div>
        <div className="text-red-700">Player O: {scoreO}</div>
      </div>

      {/* Game Board */}
      <div className="grid grid-cols-3 gap-2 mb-6">
        {board.map((cell, index) => (
          <div
            key={index}
            className="w-24 h-24 bg-white border-2 border-gray-400 flex items-center justify-center text-4xl font-bold cursor-pointer hover:bg-gray-100"
            onClick={() => handleClick(index)}
          >
            {cell}
          </div>
        ))}
      </div>

      {/* Controls */}
      <button
        onClick={restartGame}
        className="mb-4 px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Restart Game
      </button>
      <p className="text-xl font-semibold">{message}</p>
    </div>
  );
}

export default TicTacToe;
