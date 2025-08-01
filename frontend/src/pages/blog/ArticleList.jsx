import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

const ArticleList = () => {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(true); // Adding a state for the modal visibility

  useEffect(() => {
    fetch("/api/articles")
      .then((res) => res.json())
      .then((data) => {
        setArticles(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch articles:", err);
        setIsLoading(false);
      });
  }, []);

  const handleDelete = (id) => {
    fetch(`/api/articles/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        setArticles((prevArticles) =>
          prevArticles.filter((article) => article._id !== id)
        );
      })
      .catch((err) => console.error("Error deleting article:", err));
  };

  if (isLoading) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gray-200">
      {/* Modal */}
      {showModal && (
        <div className="fixed top-0 left-0 w-screen h-screen bg-black bg-opacity-70 z-[9999] flex items-center justify-center">
          <div className="bg-white rounded-xl shadow-lg p-6 max-w-2xl w-full mx-4 relative">
            <h2 className="text-2xl font-bold mb-4 text-center">About This Blog</h2>
            <p className="text-gray-700 mb-3">
              Welcome to my blog site, where I share my thoughts and experiences related to web development, programming, and technology. This blog is part of my portfolio, built using React, to showcase my skills in building dynamic and responsive web applications.
            </p>
            <h3 className="font-semibold text-lg mb-2">What I Learned:</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-1 mb-4">
              <li>💻 Building and managing a blog with React and React Router.</li>
              <li>🧩 Implementing CRUD operations for articles with an API.</li>
              <li>🎨 Styling components using Tailwind CSS for a modern design.</li>
              <li>🔧 Handling states, side-effects, and user interactions with React hooks.</li>
              <li>🛠️ Integrating API calls for fetching and deleting articles.</li>
            </ul>
            <p className="text-gray-700 mb-6">
              This project helped me improve my React skills and my understanding of how to create fully functional web applications that allow users to interact with dynamic content.
            </p>
            <div className="text-center">
              <button
                onClick={() => setShowModal(false)}
                className="bg-blue-600 text-white px-6 py-2 rounded shadow hover:bg-blue-700 transition"
              >
                Continue to Articles
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Header */}
      <div className="w-full px-6 mb-6 pt-6">
        <div className="flex items-center justify-between">
          <Link to="/portfolio" className="text-3xl text-black hover:text-gray-700">
            <FaArrowLeft />
          </Link>
          <h1 className="text-3xl font-bold text-center flex-1">Blog Articles</h1>
          <div className="w-[24px]" /> {/* Spacer for center alignment */}
        </div>
        <p className="text-center text-lg text-gray-500 mt-2">
          A collection of blog articles and posts
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="mb-6 text-right">
          <Link to="/articles/new">
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
              New Article
            </button>
          </Link>
        </div>

        {articles.map((article) => (
          <div
            key={article._id}
            className="border rounded-lg p-4 mb-6 shadow hover:shadow-md transition bg-white"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">{article.title}</h2>
              <p className="text-sm text-gray-500">
                {new Date(article.createdAt).toLocaleDateString()}
              </p>
            </div>
            <p className="text-gray-700 mt-2">{article.description}</p>
            <div className="mt-4 flex gap-2">
              <Link to={`/articles/${article._id}`}>
                <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1 rounded">
                  Read More
                </button>
              </Link>
              <Link to={`/articles/${article._id}/edit`}>
                <button className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded">
                  Edit
                </button>
              </Link>
              <button
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                onClick={() =>
                  window.confirm("Are you sure you want to delete this article?") && handleDelete(article._id)
                }
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ArticleList;
