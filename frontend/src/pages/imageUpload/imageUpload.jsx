import { useState, useRef, useEffect } from 'react';
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from 'axios';

function FileUpload() {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState('');
  const [preview, setPreview] = useState('');
  const [showModal, setShowModal] = useState(true);
  const fileInputRef = useRef(null);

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

  const onFileChange = (e) => {
    const uploaded = e.target.files[0];
    if (!uploaded) return;
    setFile(uploaded);
    setPreview(URL.createObjectURL(uploaded));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setMsg('Please select a file');
      return;
    }

    const formData = new FormData();
    formData.append('myImage', file);

    try {
      const res = await axios.post('/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setMsg(res.data.msg || 'Upload successful');
      setFile(null);
      setPreview('');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (err) {
      setMsg(err.response?.data?.msg || 'Upload failed');
    }
  };

  return (
    <>
      {/* Modal Overlay (Always render it first so it's on top of everything else) */}
      {showModal && (
        <div className="fixed top-0 left-0 w-screen h-screen bg-black bg-opacity-70 z-[9999] flex items-center justify-center">
          <div className="bg-white rounded-xl shadow-lg p-6 max-w-2xl w-full mx-4 relative">
            <h2 className="text-2xl font-bold mb-4 text-center">About This Project</h2>
            <p className="text-gray-700 mb-3">
              This file upload module is part of my full-stack portfolio project. It allows users to securely upload image files to a backend server.
            </p>
            <h3 className="font-semibold text-lg mb-2">What I Learned:</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-1 mb-4">
              <li>📁 React file handling and image preview using state and refs.</li>
              <li>📡 Sending multipart form data to Node.js with Axios.</li>
              <li>🎯 Managing upload feedback and clearing state after success.</li>
              <li>🎨 UI layout and responsiveness with Tailwind CSS.</li>
              <li>🔐 Basic file upload security (type/size validation concepts).</li>
            </ul>
            <p className="text-gray-700 mb-6">
              This project helped me bridge front-end and back-end development, reinforce REST concepts, and build real-world user experience workflows.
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
      <div className="w-full bg-gray-200 min-h-screen">
        {/* Header */}
        <div className="w-full px-6 mb-8 pt-6">
          <div className="flex items-center justify-between">
            <Link to="/portfolio" className="text-3xl text-black hover:text-gray-700">
              <FaArrowLeft />
            </Link>
            <h1 className="text-3xl font-bold text-center flex-1">
              File Upload
            </h1>
            <div className="w-[24px]" /> {/* Spacer */}
          </div>
          <p className="text-center text-lg text-gray-500 mt-2">
            A page to upload images securely.
          </p>
        </div>

        {/* Form Section */}
        <div className="w-full max-w-xl mx-auto mt-4 p-4 shadow-md rounded-md bg-white">
          {msg && <p className="mb-4 text-blue-600 font-medium">{msg}</p>}

          <form onSubmit={onSubmit} className="space-y-4">
            <div className="flex items-center space-x-4">
              <label className="relative cursor-pointer bg-gray-600 text-white px-4 py-2 rounded shadow hover:bg-gray-700 transition duration-200">
                <span>Choose File</span>
                <input
                  type="file"
                  name="myImage"
                  onChange={onFileChange}
                  ref={fileInputRef}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </label>
              <input
                type="text"
                value={file?.name || ''}
                placeholder="No file selected"
                className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm text-gray-700"
                readOnly
              />
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded shadow hover:bg-blue-700 transition duration-200"
            >
              Submit
            </button>
          </form>

          {preview && (
            <div className="mt-6">
              <img src={preview} alt="Preview" className="rounded shadow-md max-w-full h-auto" />
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default FileUpload;
