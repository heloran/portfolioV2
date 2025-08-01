import React, { useState } from 'react';
import { Link } from 'react-router-dom';  // Import Link for navigation
import { FaArrowLeft } from 'react-icons/fa';  // Import back arrow icon

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const loginUser = async (event) => {
    event.preventDefault();

    const response = await fetch('/api/user/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    const result = await response.json();
    if (result.status === 'success') {
      alert(result.message);
      window.location.href = '/';
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="bg-gray-200 min-h-screen flex flex-col items-center justify-start">
      {/* Header with Back Arrow and Title */}
      <div className="w-full px-6 mb-8 pt-6">
        <div className="flex items-center justify-between">
          <Link to="/portfolio" className="text-3xl text-black hover:text-gray-700">
            <FaArrowLeft />
          </Link>
          <h1 className="text-3xl font-bold text-center flex-1">Login</h1>
          <div className="w-[24px]" /> {/* Placeholder for center alignment */}
        </div>
      </div>

      {/* Login Form */}
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
        <form onSubmit={loginUser}>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700">Username</label>
            <input
              type="text"
              id="email"
              name="email"
              placeholder="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="mb-6">
            <label htmlFor="password" className="block text-gray-700">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full p-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition duration-300"
          >
            Login
          </button>
        </form>

        {/* Links for Register and Forgot Password */}
        <div className="mt-4 text-center">
          <div className="text-sm">
            <a href="/register" className="text-blue-500 hover:text-blue-700">Register</a>
          </div>
          <div className="text-sm mt-2">
            <a href="/forgot" className="text-blue-500 hover:text-blue-700">Forgot Password</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
