
import React, { useState } from "react";
import "../styles/global.css";

const ContactPage = () => {
  const [language, setLanguage] = useState("en");

  const content = {
    en: {
      nav: ["Home", "Services", "Projects", "About", "Contact"],
      talk: "Let's Talk ↗",
      eyebrow: "LET'S WORK TOGETHER",
      title1: "Have a project",
      title2: "in mind?",
      intro:
        "Tell us about your idea. We'd love to hear from you and explore how we can work together.",
      getInTouch: "GET IN TOUCH",
      heading: "Let's create something great.",
      contactIntro: "Have a question or a project? Contact our team.",
      email: "Email",
      location: "Location",
      worldwide: "Available worldwide",
      name: "Your name",
      namePlaceholder: "Enter your name",
      emailLabel: "Your email",
      emailPlaceholder: "Enter your email",
      subject: "Subject",
      subjectPlaceholder: "How can we help?",
      message: "Your message",
      messagePlaceholder: "Tell us about your project...",
      send: "Send Message ↗",
      note: "Demo form — message delivery will be configured later.",
      slogan: "Design. Develop. Inspire.",
      rights: "All rights reserved.",
    },

    fr: {
      nav: ["Accueil", "Services", "Projets", "À propos", "Contact"],
      talk: "Parlons ↗",
      eyebrow: "TRAVAILLONS ENSEMBLE",
      title1: "Vous avez un projet",
      title2: "en tête ?",
      intro:
        "Parlez-nous de votre idée. Nous serions ravis d'échanger avec vous et d'explorer les possibilités de collaboration.",
      getInTouch: "CONTACTEZ-NOUS",
      heading: "Créons quelque chose d'exceptionnel.",
      contactIntro: "Une question ou un projet ? Contactez notre équipe.",
      email: "E-mail",
      location: "Localisation",
      worldwide: "Disponibles dans le monde entier",
      name: "Votre nom",
      namePlaceholder: "Entrez votre nom",
      emailLabel: "Votre e-mail",
      emailPlaceholder: "Entrez votre adresse e-mail",
      subject: "Sujet",
      subjectPlaceholder: "Comment pouvons-nous vous aider ?",
      message: "Votre message",
      messagePlaceholder: "Parlez-nous de votre projet...",
      send: "Envoyer le message ↗",
      note: "Formulaire de démonstration — l'envoi des messages sera configuré ultérieurement.",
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

      <section className="contact-section">
        <div className="contact-info">
          <p className="eyebrow">{t.getInTouch}</p>
          <h2>{t.heading}</h2>
          <p>{t.contactIntro}</p>

          <div className="contact-detail">
            <span>{t.email}</span>
            <a href="mailto:hello@studio60.com">
              hello@studio60.com
            </a>
          </div>

          <div className="contact-detail">
            <span>{t.location}</span>
            <p>{t.worldwide}</p>
          </div>
        </div>

        <form
          className="contact-form"
          onSubmit={(event) => event.preventDefault()}
        >
          <label htmlFor="name">{t.name}</label>
          <input
            id="name"
            type="text"
            placeholder={t.namePlaceholder}
            required
          />

          <label htmlFor="email">{t.emailLabel}</label>
          <input
            id="email"
            type="email"
            placeholder={t.emailPlaceholder}
            required
          />

          <label htmlFor="subject">{t.subject}</label>
          <input
            id="subject"
            type="text"
            placeholder={t.subjectPlaceholder}
          />

          <label htmlFor="message">{t.message}</label>
          <textarea
            id="message"
            rows="5"
            placeholder={t.messagePlaceholder}
            required
          />

          <button type="submit" className="primary-button">
            {t.send}
          </button>

          <p className="form-note">{t.note}</p>
        </form>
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

export default ContactPage;

export const Head = () => <title>Contact | Studio60</title>;
