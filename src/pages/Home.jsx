import React from "react";
import "./home.css";

const features = [
  {
    key: "simplifier",
    icon: "🩺",
    title: { en: "Medical Term Simplifier", ta: "மருத்துவ சொற்கள் எளிமைப்படுத்தி" },
    desc: {
      en: "Instantly convert complex medical jargon into plain, patient-friendly language.",
      ta: "சிக்கலான மருத்துவ சொற்களை எளிய, நோயாளி புரிந்துகொள்ளும் மொழியாக மாற்றுங்கள்.",
    },
  },
  {
    key: "history",
    icon: "📜",
    title: { en: "History & PDF Download", ta: "வரலாறு மற்றும் PDF பதிவிறக்கம்" },
    desc: {
      en: "View your simplification history and download summaries as PDF for future reference.",
      ta: "உங்கள் எளிமைப்படுத்தல் வரலாற்றை காணவும், சுருக்கங்களை PDF-ஆக பதிவிறக்கவும்.",
    },
  },
  {
    key: "about",
    icon: "ℹ️",
    title: { en: "About the Tool", ta: "கருவி பற்றி" },
    desc: {
      en: "Learn more about how this tool works and its mission to empower patients.",
      ta: "இந்த கருவி எப்படி செயல்படுகிறது மற்றும் நோயாளிகளை ஆதரிக்கும் நோக்கம் பற்றி அறியுங்கள்.",
    },
  },
];

const authors = [
  {
    name: "Joshika Sri",
    img: "public/assets/author1.png",
  },
  {
    name: "Asmitha Rajkumar",
    img: "public/assets/author2.png",
  },
  {
    name: "Shruthi K",
    img: "public/assets/author3.png",
  },
];

const Home = ({ lang = "en" }) => {
  return (
    <div className="home-root">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>
            {lang === "en"
              ? "Medical Term Simplifier"
              : "மருத்துவ சொற்கள் எளிமைப்படுத்தி"}
          </h1>
          <p>
            {lang === "en"
              ? "Now patients can easily understand their medical reports. Our tool simplifies medical jargon, provides summaries, and supports instant Tamil translation."
              : "இப்போது நோயாளிகள் தங்கள் மருத்துவ அறிக்கைகளை எளிதாக புரிந்துகொள்ளலாம். எங்கள் கருவி மருத்துவ சொற்களை எளிமைப்படுத்துகிறது, சுருக்கங்களை வழங்குகிறது, மற்றும் உடனடி தமிழ் மொழிபெயர்ப்பை ஆதரிக்கிறது."}
          </p>
          <a href="/simplifier" className="hero-cta-btn">
            {lang === "en" ? "Get Started Now" : "இப்போது தொடங்குங்கள்"}
          </a>
        </div>
        <div className="hero-banner-img">
          <img src="public/assets/hero-banner.png" alt="Medical Simplifier Banner" />
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2>
          {lang === "en" ? "Features" : "சிறப்பம்சங்கள்"}
        </h2>
        <div className="features-cards">
          {features.map((f) => (
            <div key={f.key} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title[lang]}</h3>
              <p>{f.desc[lang]}</p>
              {f.key === "history" && (
                <a href="/history" className="feature-pdf-btn">
                  {lang === "en" ? "Download Summary as PDF" : "சுருக்கத்தை PDF-ஆக பதிவிறக்கவும்"}
                </a>
              )}
              {f.key === "simplifier" && (
                <a href="/simplifier" className="feature-action-btn">
                  {lang === "en" ? "Try Simplifier" : "எளிமைப்படுத்தியை முயற்சிக்கவும்"}
                </a>
              )}
              {f.key === "about" && (
                <a href="/about" className="feature-action-btn">
                  {lang === "en" ? "Learn More" : "மேலும் அறிய"}
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer-section">
        <div className="footer-authors">
          {authors.map((author) => (
            <div key={author.name} className="author-card">
              <img src={author.img} alt={author.name} className="author-img" />
              <span className="author-name">{author.name}</span>
            </div>
          ))}
        </div>
        <div className="footer-note">
          &copy; {new Date().getFullYear()} Medic Simplifier | {lang === "en" ? "Made with ❤️ for patients" : "நோயாளிகளுக்காக உருவாக்கப்பட்டது"}
        </div>
      </footer>
    </div>
  );
};

export default Home;
