import React, { useState, useEffect } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

function GamesPage() {
  const [showModal, setShowModal] = useState(true);

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showModal]);

  return (
    <>
      {/* Modal */}
      {showModal && (
        <div className="fixed top-0 left-0 w-screen h-screen bg-black bg-opacity-70 z-[9999] flex items-center justify-center">
          <div className="bg-white rounded-xl shadow-lg p-6 max-w-2xl w-full mx-4 relative">
            <h2 className="text-2xl font-bold mb-4 text-center">About This Project</h2>
            <p className="text-gray-700 mb-3">
              This collection features several interactive games built using JavaScript and React. The goal was to improve my logic, state management, and UI building skills through fun and engaging mini-projects.
            </p>
            <h3 className="font-semibold text-lg mb-2">What I Learned:</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-1 mb-4">
              <li>🧠 Managing game state and logic using React hooks.</li>
              <li>🕹️ Building interactive UIs with conditional rendering.</li>
              <li>🎨 Styling dynamic components using Tailwind CSS.</li>
              <li>📦 Structuring components for reusability and clarity.</li>
              <li>🧪 Debugging and testing logic-driven features.</li>
            </ul>
            <p className="text-gray-700 mb-6">
              These games served as excellent practice for thinking in components and strengthening my foundational JavaScript logic in the context of React.
            </p>
            <div className="text-center">
              <button
                onClick={() => setShowModal(false)}
                className="bg-blue-600 text-white px-6 py-2 rounded shadow hover:bg-blue-700 transition"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Page Content */}
      <div className="bg-gray-200 min-h-screen flex flex-col items-center justify-start">
        {/* Header */}
        <div className="w-full px-6 mb-8 pt-6">
          <div className="flex items-center justify-between">
            <Link to="/portfolio" className="text-3xl text-black hover:text-gray-700">
              <FaArrowLeft />
            </Link>
            <h1 className="text-3xl font-bold text-center flex-1">JavaScript & React Games</h1>
            <div className="w-[24px]" /> {/* Spacer for symmetry */}
          </div>
          <p className="text-center text-lg text-gray-500 mt-2">
            A collection of fun games built using JavaScript and React.
          </p>
        </div>

        {/* Game Links */}
        <div className="w-[90%] max-w-md bg-white rounded-2xl shadow-md hover:shadow-xl active:scale-95 transition duration-200 p-6">
          <ul className="space-y-4 text-lg text-center text-blue-600">
            <li><a href="/guessWord" className="hover:underline">Guess the Word</a></li>
            <li><a href="/magicEightBall" className="hover:underline">Magic 8 Ball</a></li>
            <li><a href="/rockPaperScissors" className="hover:underline">Rock, Paper, Scissors</a></li>
            <li><a href="/ticTacToe" className="hover:underline">Tic Tac Toe</a></li>
            <li><a href="/memoryGame" className="hover:underline">Memory Matching Game</a></li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default GamesPage;
