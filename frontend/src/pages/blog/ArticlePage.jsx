import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';  // Import the back arrow icon from react-icons
import { marked } from 'marked';  // Import marked

const ArticlePage = () => {
  const { id } = useParams(); // Get the article ID from the URL
  const [article, setArticle] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null); // State to store any errors

  useEffect(() => {
    // Fetch the article based on the ID
    fetch(`/api/articles/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error('Article not found');
        }
        return res.json();
      })
      .then((data) => {
        setArticle(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching article:', err);
        setError(err.message);  // Set the error message
        setIsLoading(false);
      });
  }, [id]); // Fetch when the ID changes

  if (isLoading) {
    return <div>Loading article...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>; // Display error if any
  }

  if (!article) {
    return <div>Article not found</div>;
  }

  // Convert markdown content to HTML
  const markdownToHtml = marked(article.markdown);

  return (
    <div className="w-full min-h-screen p-6 bg-white">
      {/* Back Arrow Header */}
      <div className="w-full px-2 mb-6 pt-4">
        <div className="flex items-center">
          <Link to="/articles" className="text-2xl text-black hover:text-gray-700">
            <FaArrowLeft />
          </Link>
          <h1 className="text-3xl font-bold text-center flex-1">{article.title}</h1>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-4xl mx-auto">
        <p className="text-sm text-gray-500 mb-4">
          Published on {new Date(article.createdAt).toLocaleDateString()}
        </p>
        <div className="prose" dangerouslySetInnerHTML={{ __html: markdownToHtml }} />
      </div>
    </div>
  );
};

export default ArticlePage;
