import React, { useState, useEffect } from 'react';
import { FaArrowLeft } from "react-icons/fa";
import { Link } from 'react-router-dom';

function GuessWord() {
  const words = [
    'closure',
    'callback',
    'promise',
    'asynchronous',
    'eventloop',
    'prototype',
    'hoisting',
    'currying',
    'destructuring',
    'spread',
    'map',
    'filter',
    'reduce',
    'async',
    'await',
  ];

  const [selectedWord, setSelectedWord] = useState('');
  const [wrongLetters, setWrongLetters] = useState([]);
  const [correctLetters, setCorrectLetters] = useState([]);
  const [attemptsLeft, setAttemptsLeft] = useState(6);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);

  useEffect(() => {
    startGame();
  }, []);

  useEffect(() => {
    if (attemptsLeft <= 0) {
      setGameOver(true);
    } else if (
      selectedWord &&
      selectedWord.split('').every((letter) => correctLetters.includes(letter))
    ) {
      setGameWon(true);
    }
  }, [attemptsLeft, correctLetters, selectedWord]);

  const startGame = () => {
    const randomWord = words[Math.floor(Math.random() * words.length)];
    setSelectedWord(randomWord);
    setCorrectLetters([]);
    setWrongLetters([]);
    setAttemptsLeft(6);
    setGameOver(false);
    setGameWon(false);
  };

  const handleLetterSubmit = (e) => {
    e.preventDefault();
    const letter = e.target.elements.letter.value.toLowerCase();
    if (letter && !correctLetters.includes(letter) && !wrongLetters.includes(letter)) {
      if (selectedWord.includes(letter)) {
        setCorrectLetters([...correctLetters, letter]);
      } else {
        setWrongLetters([...wrongLetters, letter]);
        setAttemptsLeft(attemptsLeft - 1);
      }
    }
    e.target.reset();
  };

  const updateDisplay = () => {
    return selectedWord
      .split('')
      .map((letter) => (correctLetters.includes(letter) ? letter : '_'))
      .join(' ');
  };

  const handleRestart = () => {
    startGame();
  };

  return (
    <div className="bg-gray-200 min-h-screen flex flex-col">
      {/* Back Button and Title */}
      <div className="w-full flex items-center justify-between p-6">
        <Link
          to="/javascriptGames"
          className="text-4xl text-black hover:text-gray-700"
        >
          <FaArrowLeft />
        </Link>
        <h1 className="text-3xl font-bold text-center">Guess the word</h1>
        <div className="w-12" /> {/* Empty div to balance layout */}
      </div>

      {/* Centered Game Content */}
      <div className="flex-grow flex items-center justify-center">
        <div className="flex flex-col items-center justify-center gap-6">
          {/* Word Display */}
          <div id="word" className="text-3xl font-mono">
            {selectedWord && updateDisplay()}
          </div>

          {/* Wrong Letters */}
          <div id="wrong-letters" className="text-lg text-red-600">
            <span className="font-bold">Wrong letters: </span>{wrongLetters.join(', ')}
          </div>

          {/* Attempts Left */}
          <div id="hangman" className="text-lg">
            Attempts left: {attemptsLeft}
          </div>

          {/* Letter Input and Submit */}
          <form onSubmit={handleLetterSubmit} className="flex justify-center items-center gap-4">
            <input
              type="text"
              id="letter-input"
              name="letter"
              maxLength="1"
              className="px-4 py-2 border border-gray-400 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Submit
            </button>
          </form>

          {/* Result */}
          <div id="result" className="text-xl font-semibold">
            {gameOver && <p className="text-red-600">Game Over! The word was: {selectedWord}</p>}
            {gameWon && <p className="text-green-600">Congratulations! You guessed the word: {selectedWord}</p>}
          </div>

          {/* Restart Button */}
          {(gameOver || gameWon) && (
            <button
              id="restart"
              onClick={handleRestart}
              className="px-8 py-3 bg-green-500 text-white rounded-lg hover:bg-green-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              Restart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default GuessWord;
