import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const ArticleDetail = () => {
  const { id } = useParams();  // Get article id from the URL
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    fetch(`/api/articles/${id}`)
      .then((res) => res.json())
      .then((data) => setArticle(data))
      .catch((err) => {
        console.error('Error fetching article:', err);
        navigate('/');  // Redirect to home if the article is not found
      });
  }, [id, navigate]);

  if (!article) return <div>Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">{article.title}</h1>
      <p className="text-sm text-gray-500">{new Date(article.createdAt).toLocaleDateString()}</p>
      <p className="mt-4">{article.description}</p>
      <div className="mt-6">
        <a href={`/articles/${article._id}/edit`} className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded">
          Edit
        </a>
      </div>
    </div>
  );
};

export default ArticleDetail;
