import React, { useState, useEffect } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
import rockImg from "../../assets/rock.png";
import paperImg from "../../assets/paper.png";
import scissorsImg from "../../assets/scissors.png";

const choices = {
  rock: { name: "Rock", img: rockImg },
  paper: { name: "Paper", img: paperImg },
  scissors: { name: "Scissors", img: scissorsImg },
};

function RockPaperScissors() {
  const [userScore, setUserScore] = useState(0);
  const [compScore, setCompScore] = useState(0);
  const [round, setRound] = useState(0);
  const [resultMessage, setResultMessage] = useState("");
  const [userChoice, setUserChoice] = useState(null);
  const [compChoice, setCompChoice] = useState(null);
  const [gameStarted, setGameStarted] = useState(false);

  const getComputerChoice = () => {
    const options = Object.keys(choices);
    const random = Math.floor(Math.random() * 3);
    return options[random];
  };

  const determineWinner = (user, comp) => {
    if (user === comp) {
      setResultMessage("It's a tie!");
    } else if (
      (user === "rock" && comp === "scissors") ||
      (user === "paper" && comp === "rock") ||
      (user === "scissors" && comp === "paper")
    ) {
      setUserScore(prev => prev + 1);
      setResultMessage(`${choices[user].name} beats ${choices[comp].name}. You win!`);
    } else {
      setCompScore(prev => prev + 1);
      setResultMessage(`${choices[comp].name} beats ${choices[user].name}. Computer wins!`);
    }
  };

  const handleUserChoice = (choice) => {
    const comp = getComputerChoice();
    setUserChoice(choice);
    setCompChoice(comp);
    determineWinner(choice, comp);
    setRound(prev => prev + 1);
    setGameStarted(true);

    // Auto reset after 2 seconds
    setTimeout(() => {
      setUserChoice(null);
      setCompChoice(null);
      setResultMessage("Make your choice.");
      setGameStarted(false);
    }, 2000);
  };

  const reset = () => {
    setUserScore(0);
    setCompScore(0);
    setRound(0);
    setResultMessage("");
    setUserChoice(null);
    setCompChoice(null);
    setGameStarted(false);
  };

  return (
    <div className="bg-gray-200 min-h-screen flex flex-col items-center py-10">
      {/* Header */}
      <div className="w-full flex items-center justify-center relative mb-12">
        <Link
          to="/javascriptGames"
          className="absolute left-4 top-1/2 -translate-y-1/2 text-4xl text-black hover:text-gray-700"
        >
          <FaArrowLeft />
        </Link>
        <h1 className="text-6xl font-extrabold text-center">Rock Paper Scissors</h1>
      </div>

      {/* Scoreboard */}
      <div className="bg-white rounded-xl shadow-md px-10 py-6 flex items-center justify-between w-[28rem] mb-6 text-2xl font-semibold text-gray-800">
        <div>User: {userScore}</div>
        <div>Round: {round}</div>
        <div>Comp: {compScore}</div>
      </div>

      {/* Result */}
      <div className="text-2xl text-center font-medium mb-6 min-h-[2.5rem]">
        {resultMessage}
      </div>

      {/* Choices */}
      <div className="flex gap-8 mb-8">
        {Object.entries(choices).map(([key, { name, img }]) => (
          <button
            key={key}
            onClick={() => handleUserChoice(key)}
            className={`transition-all duration-300 ${
              gameStarted && userChoice !== key && compChoice !== key ? "opacity-20" : ""
            }`}
          >
            <img
              src={img}
              alt={name}
              className="w-32 h-32 rounded-full border-4 border-transparent cursor-pointer"
            />
          </button>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex gap-4 mb-4">
        <button
          onClick={reset}
          className="bg-red-500 text-white px-6 py-3 rounded-lg text-lg hover:bg-red-600"
        >
          Reset score
        </button>
      </div>
    </div>
  );
}

export default RockPaperScissors;
