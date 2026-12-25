
import React, { useState } from "react";
import "../styles/global.css";

const IndexPage = () => {
  const [language, setLanguage] = useState("en");

  const content = {
    en: {
      nav: ["Home", "Services", "Projects", "About", "Contact"],
      talk: "Let's Talk ↗",
      eyebrow: "CREATIVE DIGITAL AGENCY · EST. 2026",
      title1: "We Create",
      title2: "Digital",
      title3: "Experiences.",
      description:
        "We combine creativity, technology and strategy to build meaningful digital experiences for modern brands.",
      button: "Explore Our Work ↗",
      bottom1: "DESIGN. DEVELOP. INSPIRE.",
      bottom2: "SCROLL TO EXPLORE ↓",
    },
    fr: {
      nav: ["Accueil", "Services", "Projets", "À propos", "Contact"],
      talk: "Parlons ↗",
      eyebrow: "AGENCE DIGITALE CRÉATIVE · DEPUIS 2026",
      title1: "Nous créons",
      title2: "des expériences",
      title3: "numériques.",
      description:
        "Nous combinons créativité, technologie et stratégie pour créer des expériences numériques uniques pour les marques modernes.",
      button: "Découvrir nos projets ↗",
      bottom1: "CONCEVOIR. DÉVELOPPER. INSPIRER.",
      bottom2: "DÉFILER POUR EXPLORER ↓",
    },
  };

  const t = content[language];

  return (
    <main>
      <header className="navbar">
        <a href="/" className="logo">
          STUDIO<span>60.</span>
        </a>

        <nav>
          <a href="/">{t.nav[0]}</a>
          <a href="/services">{t.nav[1]}</a>
          <a href="/projects">{t.nav[2]}</a>
          <a href="/about">{t.nav[3]}</a>
          <a href="/contact">{t.nav[4]}</a>
        </nav>

        <div className="language-switch">
          <button
            onClick={() => setLanguage("en")}
            className={language === "en" ? "active" : ""}
          >
            EN
          </button>

          <button
            onClick={() => setLanguage("fr")}
            className={language === "fr" ? "active" : ""}
          >
            FR
          </button>
        </div>

        <a href="/contact" className="nav-button">
          {t.talk}
        </a>
      </header>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">{t.eyebrow}</p>

          <h1>
            {t.title1}
            <br />
            <span>{t.title2}</span> {t.title3}
          </h1>

          <p className="hero-description">
            {t.description}
          </p>

          <a href="/projects" className="primary-button">
            {t.button}
          </a>
        </div>

        <div className="hero-bottom">
          <span>{t.bottom1}</span>
          <span>{t.bottom2}</span>
        </div>
      </section>
    </main>
  );
};

export default IndexPage;

export const Head = () => <title>Studio60 | Creative Digital Agency</title>;
