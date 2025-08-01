import React, { useState, useRef } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

const Magic8Ball = ({ onBack }) => {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [isShaking, setIsShaking] = useState(false);
  const audioRef = useRef(null);

  const responses = [
    "Yes",
    "No",
    "Maybe",
    "Ask again later",
    "Definitely",
    "Absolutely not",
    "It's certain",
    "Very doubtful",
    "Yes, in due time",
    "No way",
  ];

  const handleShake = () => {
    if (!question.trim()) {
      alert("Please ask a question!");
      return;
    }

    setResponse("");
    setIsShaking(true);
    audioRef.current?.play();

    setTimeout(() => {
      setIsShaking(false);
      const randomResponse =
        responses[Math.floor(Math.random() * responses.length)];
      setResponse(randomResponse);
    }, 750);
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
        <h1 className="text-3xl font-bold text-center">Magic Eight Ball</h1>
        <div className="w-12" /> {/* Empty div to balance layout */}
      </div>

      {/* Main content - Centered below the title */}
      <div className="flex flex-col items-center justify-center flex-grow py-8">
        {/* Audio */}
        <audio
          ref={audioRef}
          src="https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg"
          preload="auto"
        />

        {/* Ball */}
        <div
          className={`relative rounded-full w-64 h-64 bg-black flex items-center justify-center shadow-2xl transition-transform duration-300 ${
            isShaking ? "animate-shake" : ""
          }`}
        >
          {/* Triangle */}
          <div className="relative w-28 h-28 bg-blue-800 triangle overflow-hidden flex items-center justify-center">
            {/* Transparent Square */}
            <div className="absolute inset-0 flex items-end justify-center w-full h-full">
              <div className="w-24 h-24 bg-transparent flex items-end justify-center">
                {/* Text at the bottom of the square */}
                <p className="text-xs text-center text-white break-words leading-tight max-w-full pb-6 pr-2 pl-2">
                  {response}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Input */}
        <input
          type="text"
          className="mt-6 p-3 w-72 rounded-xl text-black border-2 border-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-600"
          placeholder="Ask your question here..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        {/* Button */}
        <button
          className="mt-4 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-bold transition duration-200"
          onClick={handleShake}
        >
          Shake the Ball
        </button>
      </div>

      {/* Styles */}
      <style>
        {`
          .animate-shake {
            animation: shake 0.75s ease-in-out;
          }

          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-8px); }
            50% { transform: translateX(8px); }
            75% { transform: translateX(-4px); }
          }

          .triangle {
            clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
          }
        `}
      </style>
    </div>
  );
};

export default Magic8Ball;
