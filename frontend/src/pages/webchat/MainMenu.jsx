import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

const MainMenu = () => {
  const [username, setUsername] = useState('');
  const [room, setRoom] = useState('JavaScript');
  const [showModal, setShowModal] = useState(true); // Manage modal visibility
  const navigate = useNavigate(); // Use useNavigate instead of useHistory

  const handleJoin = (e) => {
    e.preventDefault();
    // Navigate to /chat with query parameters
    navigate(`/chat?username=${username}&room=${room}`);
  };

  // Handle closing the modal
  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <>
      {/* Modal */}
      {showModal && (
        <div className="fixed top-0 left-0 w-screen h-screen bg-black bg-opacity-70 z-[9999] flex items-center justify-center">
          <div className="bg-white rounded-xl shadow-lg p-6 max-w-2xl w-full mx-4 relative">
            <h2 className="text-2xl font-bold mb-4 text-center">About This Project</h2>
            <p className="text-gray-700 mb-3">
              This is a real-time chat application built using React, JavaScript, Node.js, and Socket.IO. Users can join different rooms and chat with others in real time.
            </p>
            <h3 className="font-semibold text-lg mb-2">What I Learned:</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-1 mb-4">
              <li>💬 Implementing real-time communication with Socket.IO.</li>
              <li>🖥️ Handling user input, room management, and message broadcasting in React and Node.js.</li>
              <li>⚙️ Managing state and effects with React hooks to handle messages and users dynamically.</li>
              <li>🎨 Creating a responsive chat interface using Tailwind CSS.</li>
              <li>🔐 Applying real-time security measures for user input and socket connections.</li>
            </ul>
            <p className="text-gray-700 mb-6">
              This project enhanced my skills in real-time web applications and helped me understand WebSocket communication more effectively.
            </p>
            <div className="text-center">
              <button
                onClick={handleCloseModal}
                className="bg-blue-600 text-white px-6 py-2 rounded shadow hover:bg-blue-700 transition"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Menu */}
      <div className="flex flex-col items-center justify-between min-h-screen bg-gray-200">
        {/* Header section */}
        <div className="w-full px-6 pt-6">
          <div className="flex items-center justify-between">
            <Link to="/portfolio" className="text-3xl text-black hover:text-gray-700">
              <FaArrowLeft />
            </Link>
            <h1 className="text-3xl font-bold text-center flex-1">Welcome to ND Chat</h1>
            <div className="w-[24px]" /> {/* Placeholder for center alignment */}
          </div>
        </div>

        {/* Main Form (Card) */}
        <div className="flex flex-grow justify-center items-center">
          <form onSubmit={handleJoin} className="w-full max-w-lg bg-white p-8 rounded-lg shadow-lg">
            <div className="mb-4">
              <label htmlFor="username" className="block text-sm font-medium text-gray-700">User Name</label>
              <input
                type="text"
                id="username"
                name="username"
                placeholder="Enter username"
                className="mt-2 block w-full px-4 py-2 border border-gray-300 rounded-md"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="mb-4">
              <label htmlFor="room" className="block text-sm font-medium text-gray-700">Room</label>
              <select
                name="room"
                id="room"
                className="mt-2 block w-full px-4 py-2 border border-gray-300 rounded-md"
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                required
              >
                <option value="JavaScript">JavaScript</option>
                <option value="Java">Java</option>
                <option value="PHP">PHP</option>
                <option value="Python">Python</option>
                <option value="Ruby">Ruby</option>
                <option value="C#">C#</option>
              </select>
            </div>
            <button type="submit" className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600">Join Chat</button>
          </form>
        </div>
      </div>
    </>
  );
};

export default MainMenu;
