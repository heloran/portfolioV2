import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import computerImg from "../../assets/computer.png";

function MainPage() {
    const isFrench = navigator.language.startsWith("fr");

    const content = {
        title: isFrench ? "Bienvenue" : "Welcome",
        description: isFrench
            ? "Je suis Nicholas DiRaddo, un développeur web junior titulaire d'une AEC du Cégep Lionel-Groulx. Je suis passionné par la création d'applications web intuitives et fonctionnelles offrant une expérience utilisateur fluide. Mon portfolio présente divers projets, notamment des applications web en temps réel, des jeux interactifs en JavaScript et des systèmes d'authentification sécurisés, démontrant mes compétences en développement front-end et back-end. Je suis engagé dans un apprentissage continu et je mets l'accent sur un code propre et efficace pour créer des solutions innovantes et conviviales."
            : "I’m Nicholas DiRaddo, a junior web developer with an AEC from Cégep Lionel-Groulx. I have a strong passion for building intuitive and functional web applications that provide seamless user experiences. My portfolio showcases a variety of projects, including real-time web apps, interactive JavaScript games, and secure authentication systems, demonstrating my skills in both front-end and back-end development. With a commitment to continuous learning and a focus on clean, efficient code, I strive to create solutions that are both innovative and user-friendly.",
        callToAction: isFrench ? "Découvrez mon travail" : "Take a tour of my work"
    };

    return (
        <div className="bg-[#5f9ea0] min-h-screen flex items-center justify-center">
            <div className="flex flex-wrap md:flex-nowrap w-full">
                <div className="w-full md:w-1/2 p-8 text-white">
                    <h1 className="text-4xl font-bold mb-4">{content.title}</h1>
                    <p className="mb-6">{content.description}</p>
                    <div className="flex items-center gap-2 mt-4">
                        <p className="text-lg">{content.callToAction}</p>
                        <Link
                            to="/portfolio"
                            className="text-white hover:text-gray-200 transition-transform transform hover:translate-x-1"
                        >
                            <ArrowRight size={24} />
                        </Link>
                    </div>
                </div>
                <div className="w-full md:w-1/2 flex justify-center items-center p-8">
                    <img src={computerImg} alt="Computer" className="max-w-full h-auto" />
                </div>
            </div>
        </div>
    );
}

export default MainPage;