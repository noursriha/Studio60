
import React, { useState } from "react";
import "../styles/global.css";

const AboutPage = () => {
  const [language, setLanguage] = useState("en");

  const content = {
    en: {
      nav: ["Home", "Services", "Projects", "About", "Contact"],
      talk: "Let's Talk ↗",
      eyebrow: "GET TO KNOW US",
      title1: "Creative minds.",
      title2: "Bold ideas.",
      intro:
        "We are a creative digital agency driven by curiosity, collaboration and a passion for meaningful experiences.",
      who: "WHO WE ARE",
      belief: "We believe great design makes a difference.",
      paragraph1:
        "Studio60 is a creative digital agency combining design, technology and strategy to help businesses grow.",
      paragraph2:
        "From the first idea to the final experience, we work closely with our clients to create thoughtful and effective digital solutions.",
      values: "WHAT DRIVES US",
      value1: "Creativity",
      desc1: "We turn ideas into original and memorable experiences.",
      value2: "Innovation",
      desc2: "We use technology to create smarter digital solutions.",
      value3: "Collaboration",
      desc3: "We believe the best results come from working together.",
      slogan: "Design. Develop. Inspire.",
      rights: "All rights reserved.",
    },
    fr: {
      nav: ["Accueil", "Services", "Projets", "À propos", "Contact"],
      talk: "Parlons ↗",
      eyebrow: "APPRENEZ À NOUS CONNAÎTRE",
      title1: "Esprits créatifs.",
      title2: "Idées audacieuses.",
      intro:
        "Nous sommes une agence digitale créative animée par la curiosité, la collaboration et la passion de créer des expériences significatives.",
      who: "QUI SOMMES-NOUS",
      belief: "Nous croyons que le bon design fait la différence.",
      paragraph1:
        "Studio60 est une agence digitale créative qui associe design, technologie et stratégie pour accompagner la croissance des entreprises.",
      paragraph2:
        "De la première idée à l'expérience finale, nous travaillons étroitement avec nos clients pour créer des solutions numériques réfléchies et efficaces.",
      values: "NOS VALEURS",
      value1: "Créativité",
      desc1: "Nous transformons les idées en expériences originales et mémorables.",
      value2: "Innovation",
      desc2: "Nous utilisons la technologie pour créer des solutions numériques plus intelligentes.",
      value3: "Collaboration",
      desc3: "Nous croyons que les meilleurs résultats naissent du travail d'équipe.",
      slogan: "Concevoir. Développer. Inspirer.",
      rights: "Tous droits réservés.",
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

      <section className="inner-hero">
        <p className="eyebrow">{t.eyebrow}</p>
        <h1>
          {t.title1}
          <br />
          <span>{t.title2}</span>
        </h1>
        <p>{t.intro}</p>
      </section>

      <section className="about-section">
        <div className="about-intro">
          <p className="eyebrow">{t.who}</p>
          <h2>{t.belief}</h2>
        </div>

        <div className="about-content">
          <p>{t.paragraph1}</p>
          <p>{t.paragraph2}</p>
        </div>
      </section>

      <section className="about-values">
        <p className="eyebrow">{t.values}</p>

        <div className="values-grid">
          <article>
            <span>01</span>
            <h3>{t.value1}</h3>
            <p>{t.desc1}</p>
          </article>

          <article>
            <span>02</span>
            <h3>{t.value2}</h3>
            <p>{t.desc2}</p>
          </article>

          <article>
            <span>03</span>
            <h3>{t.value3}</h3>
            <p>{t.desc3}</p>
          </article>
        </div>
      </section>

      <footer className="site-footer">
        <a href="/" className="logo">
          STUDIO<span>60.</span>
        </a>
        <p>{t.slogan}</p>
        <p>© 2026 Studio60. {t.rights}</p>
      </footer>
    </main>
  );
};

export default AboutPage;

export const Head = () => <title>About | Studio60</title>;
