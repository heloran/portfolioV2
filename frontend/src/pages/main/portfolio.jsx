import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
import ecommerce from "../../assets/ecommerce-website.png";
import upload from "../../assets/upload.png";
import chatroom from "../../assets/chatroom.png";
import login from "../../assets/account-login.png";
import blog from "../../assets/blogging.png";
import javascript from "../../assets/javascript.png";
import githubIcon from "../../assets/github.png";

const isFrench = navigator.language.startsWith("fr");

const projects = [
  {
    title: isFrench ? "Commerce Électronique" : "Ecommerce",
    image: ecommerce,
    description: isFrench
      ? "Site ecommerce complet avec une interface moderne et des fonctionnalités essentielles pour une boutique en ligne."
      : "Full ecommerce website with a modern UI and essential features for an online store.",
    link: "/ecommerce",
  },
  {
    title: isFrench ? "Téléversement d'image" : "Image Upload",
    image: upload,
    description: isFrench
      ? "Application permettant de téléverser uniquement des fichiers images avec validation en temps réel."
      : "Upload app that accepts only image files with real-time validation.",
    link: "/fileUpload",
  },
  {
    title: isFrench ? "Salle de discussion" : "Webchat Rooms",
    image: chatroom,
    description: isFrench
      ? "Application de chat en temps réel avec Socket.IO, messages instantanés et diffusion en direct."
      : "Real-time chat app using Socket.IO with live messages and broadcasting.",
    link: "/webchat",
  },
  {
    title: isFrench ? "Connexion utilisateur" : "Login",
    image: login,
    description: isFrench
      ? "Application d'authentification sécurisée avec connexion, déconnexion et récupération de mot de passe."
      : "Secure authentication app with login, logout, and password recovery.",
    link: "/login",
  },
  {
    title: isFrench ? "Blog" : "Blog",
    image: blog,
    description: isFrench
      ? "Plateforme de blog permettant aux utilisateurs de créer, éditer et supprimer des articles."
      : "Blog platform where users can create, edit, and delete posts.",
    link: "/articles",
  },
  {
    title: isFrench ? "Jeux JavaScript" : "Javascript Games",
    image: javascript,
    description: isFrench
      ? "Collection de jeux : Devine le mot, Pierre-papier-ciseaux, Tic-Tac-Toe et plus."
      : "Collection of games: Guess the Word, Rock-Paper-Scissors, Tic-Tac-Toe, and more.",
    link: "/javascriptGames",
  },
];

const PortfolioPage = () => {
  return (
    <div className="w-full bg-gray-200">
           {/* Header */}
      <div className="w-full px-6 mb-8 pt-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-3xl text-black hover:text-gray-700">
            <FaArrowLeft />
          </Link>
          <h1 className="text-3xl font-bold text-center flex-1">
            {isFrench ? "Mes Projets" : "My Work"}
          </h1>
          <div className="w-[24px]" /> {/* Placeholder for center alignment */}
        </div>
        <p className="text-center text-lg text-gray-500 mt-2">
          {isFrench
            ? "Une collection de projets pour présenter mes compétences"
            : "A collection of my work to display my abilities"}
        </p>
      </div>
    <div className="pb-6 px-6 max-w-7xl mx-auto">
      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="relative h-[40vh] bg-white rounded-[10px] shadow-md hover:shadow-xl active:scale-95 transition duration-200"
          >
            <a
              href={project.link || "#"}
              rel="noopener noreferrer"
              className="block h-full"
            >
              <div className="cardImage">
                <img
                  src={project.image}
                  alt={project.title}
                  className="mx-auto max-w-[45%] mb-4 mt-4"
                />
              </div>
              <div className="text-center px-2 pb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-600">{project.description}</p>
              </div>
            </a>

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 left-4"
              >
                <img
                  src={githubIcon}
                  width="28"
                  height="28"
                  alt="GitHub"
                  className="opacity-80 hover:opacity-100"
                />
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
    </div>
  );
};


export default PortfolioPage;
