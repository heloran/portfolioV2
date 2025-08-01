import React, { useEffect, useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

// Card images
import cardBack from "../../assets/card.png";
import card1 from "../../assets/card1.png";
import card2 from "../../assets/card2.png";
import card3 from "../../assets/card3.png";
import card4 from "../../assets/card4.png";
import card5 from "../../assets/card5.png";
import card6 from "../../assets/card6.png";
import card7 from "../../assets/card7.png";
import card8 from "../../assets/card8.png";

const cardImages = [card1, card2, card3, card4, card5, card6, card7, card8];

function shuffleArray(array) {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

function MemoryGame() {
  const [cards, setCards] = useState([]);
  const [firstCard, setFirstCard] = useState(null);
  const [secondCard, setSecondCard] = useState(null);
  const [lockBoard, setLockBoard] = useState(false);
  const [matchedPairs, setMatchedPairs] = useState(0);

  useEffect(() => {
    startGame();
  }, []);

  const startGame = () => {
    const shuffled = shuffleArray([...cardImages, ...cardImages]).map(
      (img, index) => ({
        id: index,
        img,
        flipped: false,
        matched: false,
      })
    );
    setCards(shuffled);
    setFirstCard(null);
    setSecondCard(null);
    setLockBoard(false);
    setMatchedPairs(0);
  };

  const handleCardClick = (index) => {
    if (lockBoard || cards[index].flipped || cards[index].matched) return;

    const newCards = [...cards];
    newCards[index].flipped = true;
    setCards(newCards);

    if (!firstCard) {
      setFirstCard({ ...newCards[index], index });
    } else {
      setSecondCard({ ...newCards[index], index });
      setLockBoard(true);

      if (firstCard.img === newCards[index].img) {
        // Match
        setTimeout(() => {
          newCards[firstCard.index].matched = true;
          newCards[index].matched = true;
          setCards(newCards);
          setMatchedPairs((prev) => prev + 1);
          resetTurn();
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          newCards[firstCard.index].flipped = false;
          newCards[index].flipped = false;
          setCards(newCards);
          resetTurn();
        }, 1000);
      }
    }
  };

  const resetTurn = () => {
    setFirstCard(null);
    setSecondCard(null);
    setLockBoard(false);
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
        <h1 className="text-5xl font-bold text-center">Memory Game</h1>
      </div>

      {/* Game Board */}
      <div className="grid grid-cols-4 gap-4 px-4 max-w-4xl">
        {cards.map((card, index) => (
          <div
            key={card.id}
            onClick={() => handleCardClick(index)}
            className={`relative w-28 h-36 transition-transform duration-500 ${
              card.matched ? "invisible pointer-events-none" : "cursor-pointer"
            }`}
          >
            <div className="w-full h-full relative">
              <img
                src={card.flipped || card.matched ? card.img : cardBack}
                alt="Card"
                className="w-full h-full object-cover rounded-xl shadow-md transition-opacity duration-500"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Restart */}
      <button
        onClick={startGame}
        className="mt-10 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Restart Game
      </button>

      {/* Win Message */}
      {matchedPairs === 8 && (
        <div className="mt-6 text-3xl text-green-700 font-bold">
          🎉 You Win!
        </div>
      )}
    </div>
  );
}

export default MemoryGame;
