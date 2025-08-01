import React, { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useParams,
  useNavigate,
} from "react-router-dom";

// Auth pages
import LoginPage from "./pages/auth/Login";
import RegisterPage from "./pages/auth/Register";

// Main pages
import MainPage from "./pages/main/Main";
import PortfolioPage from "./pages/main/Portfolio";

// Games
import GamesPage from "./pages/games/GamesPage";
import MagicEightBall from "./pages/games/MagicEightBall";
import RockPaperScissors from "./pages/games/RockPaperScissors";
import TicTacToe from "./pages/games/TicTacToe";
import MemoryGame from "./pages/games/MemoryGame";
import GuessWord from "./pages/games/GuessWord";

// Upload + Webchat
import FileUpload from "./pages/imageUpload/ImageUpload";
import MainMenu from "./pages/webchat/MainMenu";
import Webchat from "./pages/webchat/Webchat";

// Blog
import ArticleList from "./pages/blog/ArticleList";
import ArticleForm from "./pages/blog/ArticleForm";
import ArticlePage from "./pages/blog/ArticlePage";
import ForgotPassword from "./pages/auth/Forgot";
import MainLayout from "./pages/ecommerce/layouts/MainLayout";
import EcommerceHomePage from "./pages/ecommerce/main/EcommerceHomePage";
import DashboardLayout from "./pages/ecommerce/layouts/DashbaordLayout";

function App() {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch all articles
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

  const handleDelete = async (id) => {
    try {
      await fetch(`/api/articles/${id}`, { method: "DELETE" });
      setArticles((prev) => prev.filter((a) => a._id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const handleUpdate = async (id, updatedData) => {
    try {
      await fetch(`/api/articles/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });
      setArticles((prev) =>
        prev.map((a) => (a._id === id ? { ...a, ...updatedData } : a))
      );
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  // Wrapper for editing form, to load article by ID
  const EditArticleWrapper = () => {
    const { id } = useParams();
    const article = articles.find((a) => a._id === id);
    const navigate = useNavigate();

    if (!article) {
      return (
        <div className="p-6 text-center text-gray-500">Loading article...</div>
      );
    }

    const handleSubmit = (formData) => {
      handleUpdate(id, formData);
      navigate("/articles");
    };

    return <ArticleForm initialData={article} onSubmit={handleSubmit} />;
  };

  // Wrapper for creating new article with feedback
  const NewArticleWrapper = () => {
    const [message, setMessage] = useState(null);
    const navigate = useNavigate();

    const handleSubmit = async (formData) => {
      try {
        const res = await fetch("/api/articles", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (!res.ok) {
          throw new Error("Failed to create article");
        }

        const newArticle = await res.json();
        setArticles((prev) => [...prev, newArticle]);
        setMessage({
          type: "success",
          text: "Article created successfully!",
        });

        setTimeout(() => {
          navigate("/articles");
        }, 1500);
      } catch (err) {
        console.error("Create failed:", err);
        setMessage({
          type: "error",
          text: "Failed to create article. Please try again.",
        });
      }
    };

    return (
      <div>
        {message && (
          <div
            className={`mb-4 px-4 py-2 rounded ${
              message.type === "success"
                ? "bg-green-100 text-green-800 border border-green-300"
                : "bg-red-100 text-red-800 border border-red-300"
            }`}
          >
            {message.text}
          </div>
        )}
        <ArticleForm onSubmit={handleSubmit} />
      </div>
    );
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Auth */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot" element={<ForgotPassword />} />
        {/* Main */}
        <Route path="/" element={<MainPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />

        {/* Games */}
        <Route path="/javascriptGames" element={<GamesPage />} />
        <Route path="/guessWord" element={<GuessWord />} />
        <Route path="/magicEightBall" element={<MagicEightBall />} />
        <Route path="/rockPaperScissors" element={<RockPaperScissors />} />
        <Route path="/ticTacToe" element={<TicTacToe />} />
        <Route path="/memoryGame" element={<MemoryGame />} />

        {/* Upload & Chat */}
        <Route path="/fileUpload" element={<FileUpload />} />
        <Route path="/webchat" element={<MainMenu />} />
        <Route path="/chat" element={<Webchat />} />

        {/* Blog */}
        <Route
          path="/articles"
          element={
            isLoading ? (
              <div className="p-6 text-center text-gray-500">
                Loading articles...
              </div>
            ) : (
              <ArticleList articles={articles} onDelete={handleDelete} />
            )
          }
        />
        <Route path="/articles/new" element={<NewArticleWrapper />} />
        <Route path="/articles/:id/edit" element={<EditArticleWrapper />} />
        <Route path="/articles/:id" element={<ArticlePage />} />

        {/* Ecommerce Routes */}
        <Route path="/ecommerce" element={<MainLayout />}>
        <Route path="/ecommerce/" element={<EcommerceHomePage />} />

        </Route>
        <Route path="/ecommerce/admin" element={<DashboardLayout />}>

        </Route>
        <Route path="/ecommerce/client" element={<DashboardLayout />}>

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
