import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const ArticleEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState({
    title: '',
    description: '',
    markdown: ''
  });

  useEffect(() => {
    fetch(`/api/articles/${id}`)
      .then((res) => res.json())
      .then((data) => setArticle(data))
      .catch((err) => {
        console.error('Error fetching article:', err);
        navigate('/');
      });
  }, [id, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch(`/api/articles/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(article),
    })
      .then(() => navigate(`/articles/${id}`)) // Redirect to the article's page after edit
      .catch((err) => console.error('Error updating article:', err));
  };

  const handleCancel = () => {
    navigate('/articles'); // Redirect to the articles list
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Edit Article</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block font-semibold">Title</label>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 rounded"
            value={article.title}
            onChange={(e) => setArticle({ ...article, title: e.target.value })}
          />
        </div>
        <div className="mb-4">
          <label className="block font-semibold">Description</label>
          <textarea
            className="w-full p-2 border border-gray-300 rounded"
            value={article.description}
            onChange={(e) => setArticle({ ...article, description: e.target.value })}
          />
        </div>
        <div className="mb-4">
          <label className="block font-semibold">Markdown</label>
          <textarea
            className="w-full p-2 border border-gray-300 rounded"
            value={article.markdown}
            onChange={(e) => setArticle({ ...article, markdown: e.target.value })}
          />
        </div>
        <div className="flex justify-between">
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Save Changes
          </button>
          <button
            type="button"
            onClick={handleCancel}
            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ArticleEdit;
