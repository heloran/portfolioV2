import { io } from 'socket.io-client';
import React, { useEffect, useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const socket = io('http://localhost:5000', { autoConnect: false });

const Webchat = () => {
  const { search } = useLocation();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [room, setRoom] = useState('');
  const messagesEndRef = useRef(null);
  const hasJoinedRef = useRef(false);
  const [showModal, setShowModal] = useState(true); // Modal state

  useEffect(() => {
    const params = new URLSearchParams(search);
    const username = params.get('username');
    const room = params.get('room');
    setRoom(room);

    if (!hasJoinedRef.current) {
      socket.connect(); // Manually connect
      socket.emit('joinRoom', { username, room });
      hasJoinedRef.current = true;
    }

    // Listen for messages
    socket.on('message', (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    socket.on('roomUsers', ({ users }) => {
      setUsers(users);
    });

    return () => {
      socket.off('message');
      socket.off('roomUsers');
      // optional: do NOT disconnect unless leaving app
      // socket.disconnect();
    };
  }, [search]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (message.trim() !== '') {
      socket.emit('chatMessage', message);
      setMessage('');
    }
  };

  const handleLeaveRoom = () => {
    socket.disconnect();
    navigate('/webchat');
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <>
      {/* Main Webchat UI */}
      <div className="flex flex-col min-h-screen bg-gray-200">
        <div className="bg-blue-500 text-white p-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold">ND Chat</h2>
          <button
            onClick={handleLeaveRoom}
            className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg"
          >
            Leave Room
          </button>
        </div>

        <div className="flex flex-grow overflow-hidden">
          {/* Sidebar */}
          <div className="w-1/4 p-4 bg-white shadow-lg">
            <h3 className="font-semibold">Room: {room}</h3>
            <h3 className="mt-4 font-semibold">Users</h3>
            <ul>
              {users.map((user, index) => (
                <li key={index} className="text-gray-700">{user.username}</li>
              ))}
            </ul>
          </div>

          {/* Chat Section */}
          <div className="flex flex-col flex-grow p-4 bg-gray-50">
            <div className="flex-grow overflow-y-auto mb-2">
              {messages.map((msg, index) => (
                <div key={index} className="mb-2">
                  <p className="font-semibold">
                    {msg.username} <span className="text-sm text-gray-500">{msg.time}</span>
                  </p>
                  <p className="text-gray-800">{msg.text}</p>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSendMessage} className="flex">
              <input
                type="text"
                className="flex-grow p-2 border border-gray-300 rounded-l-md"
                placeholder="Enter message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <button
                type="submit"
                className="bg-blue-500 text-white p-2 rounded-r-md hover:bg-blue-600"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Webchat;
