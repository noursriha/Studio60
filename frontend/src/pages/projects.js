
import React, { useEffect, useState } from "react";
import "../styles/global.css";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/projects")
      .then((response) => {
        if (!response.ok) throw new Error("Failed to load projects");
        return response.json();
      })
      .then((data) => setProjects(data))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, []);

  const content = {
    en: {
      nav: ["Home", "Services", "Projects", "About", "Contact"],
      talk: "Let's Talk ↗",
      eyebrow: "SELECTED WORK",
      heading: "Our Projects",
      intro: "Explore our latest creative work and digital experiences.",
      loading: "Loading projects...",
      empty: "No projects available.",
      slogan: "Design. Develop. Inspire.",
      rights: "All rights reserved.",
    },
    fr: {
      nav: ["Accueil", "Services", "Projets", "À propos", "Contact"],
      talk: "Parlons ↗",
      eyebrow: "NOS RÉALISATIONS",
      heading: "Nos Projets",
      intro: "Découvrez nos dernières créations et expériences numériques.",
      loading: "Chargement des projets...",
      empty: "Aucun projet disponible.",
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
        <h1>{t.heading}</h1>
        <p>{t.intro}</p>
      </section>

      <section className="projects-section">
        {loading ? (
          <p>{t.loading}</p>
        ) : projects.length === 0 ? (
          <p>{t.empty}</p>
        ) : (
          <div className="projects-grid">
            {projects.map((project) => {
              const imageUrl = project.image
                ? project.image.startsWith("http")
                  ? project.image
                  : `http://127.0.0.1:8000/assets/${project.image}`
                : null;

              return (
                <article className="project-card" key={project.id}>
                  <div className="project-image">
                    {imageUrl && (
                      <img
                        src={imageUrl}
                        alt={
                          language === "fr" && project.title_fr
                            ? project.title_fr
                            : project.title
                        }
                      />
                    )}

                    <span className="project-number">
                      {project.number}
                    </span>
                  </div>

                  <div className="project-info">
                    <div>
                      <h3>
                        {language === "fr" && project.title_fr
                          ? project.title_fr
                          : project.title}
                      </h3>

                      <p>
                        {language === "fr" && project.category_fr
                          ? project.category_fr
                          : project.category}
                      </p>
                    </div>

                    <span className="project-arrow">↗</span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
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
}

export const Head = () => <title>Projects | Studio60</title>;
