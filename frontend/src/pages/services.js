
import React, { useEffect, useState } from "react";
import "../styles/global.css";

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/services")
      .then((response) => {
        if (!response.ok) throw new Error("Failed to load services");
        return response.json();
      })
      .then((data) => setServices(data))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, []);

  const content = {
    en: {
      nav: ["Home", "Services", "Projects", "About", "Contact"],
      talk: "Let's Talk ↗",
      eyebrow: "WHAT WE DO",
      heading: "Our Services",
      intro: "We create digital experiences that make a difference.",
      loading: "Loading services...",
      empty: "No services available.",
      slogan: "Design. Develop. Inspire.",
      rights: "All rights reserved.",
    },
    fr: {
      nav: ["Accueil", "Services", "Projets", "À propos", "Contact"],
      talk: "Parlons ↗",
      eyebrow: "NOS EXPERTISES",
      heading: "Nos Services",
      intro: "Nous créons des expériences numériques qui font la différence.",
      loading: "Chargement des services...",
      empty: "Aucun service disponible.",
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

      <section className="services-section">
        {loading ? (
          <p>{t.loading}</p>
        ) : services.length === 0 ? (
          <p>{t.empty}</p>
        ) : (
          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.id}>
                <div className="service-card-top">
                  <span>{service.number}</span>
                  <span className="service-icon">
                    {service.icon || "↗"}
                  </span>
                </div>

                <h3>
                  {language === "fr" && service.title_fr
                    ? service.title_fr
                    : service.title}
                </h3>

                <p>
                  {language === "fr" && service.description_fr
                    ? service.description_fr
                    : service.description || service.Description}
                </p>

                <span className="service-arrow">↗</span>
              </article>
            ))}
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

export const Head = () => <title>Services | Studio60</title>;
