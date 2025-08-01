import React, { useState } from 'react';
import { Link } from 'react-router-dom';  // Import Link for navigation
import { FaArrowLeft } from 'react-icons/fa';  // Import back arrow icon

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');

  const registerUser = async (event) => {
    event.preventDefault();

    // Check if passwords match
    if (password !== passwordConfirm) {
      alert("Passwords do not match");
      return;
    }

    const response = await fetch('/api/user/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password, passwordConfirm }), // Sending the passwordConfirm too
    });

    const result = await response.json();
    if (result.status === 'success') {
      alert(result.message);
      window.location.href = '/login';
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="bg-gray-200 min-h-screen flex flex-col items-center justify-start">
      {/* Header with Back Arrow and Title */}
      <div className="w-full px-6 mb-8 pt-6">
        <div className="flex items-center justify-between">
          <Link to="/login" className="text-3xl text-black hover:text-gray-700">
            <FaArrowLeft />
          </Link>
          <h1 className="text-3xl font-bold text-center flex-1">Register</h1>
          <div className="w-[24px]" /> {/* Placeholder for center alignment */}
        </div>
      </div>

      {/* Register Form */}
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
        <form onSubmit={registerUser}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-700">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="password" className="block text-gray-700">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="mb-6">
            <label htmlFor="confirmPassword" className="block text-gray-700">Confirm Password</label>
            <input
              type="password"
              id="passwordConfirm"
              name="passwordConfirm"
              placeholder="Confirm your password"
              value={passwordConfirm}
              onChange={(e) => setPasswordConfirm(e.target.value)}
              className="w-full p-3 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full p-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition duration-300"
          >
            Register
          </button>
        </form>

        {/* Links for Login and Forgot Password */}
        <div className="mt-4 text-center">
          <div className="text-sm">
            <Link to="/login" className="text-blue-500 hover:text-blue-700">Already have an account? Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
