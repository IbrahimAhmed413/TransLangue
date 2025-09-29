import React, { useEffect, useRef, useState } from "react";
import "../Styles/Home.css";

const Home = () => {
  const [isVisible, setIsVisible] = useState({});
  const sectionRefs = useRef({});

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observers = {};
    Object.keys(sectionRefs.current).forEach((key) => {
      if (sectionRefs.current[key]) {
        observers[key] = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setIsVisible((prev) => ({ ...prev, [key]: true }));
            }
          },
          { threshold: 0.2 }
        );
        observers[key].observe(sectionRefs.current[key]);
      }
    });

    return () => {
      Object.values(observers).forEach((obs) => obs.disconnect());
    };
  }, []);

  const setRef = (key) => (el) => {
    sectionRefs.current[key] = el;
  };

  // Dummy data
  const highlights = [
    { number: "500+", label: "Members" },
    { number: "50+", label: "Languages" },
    { number: "25+", label: "Countries" },
  ];

  const features = [
    {
      title: "Knowledge Sharing",
      desc: "Access diverse resources like encyclopedias, glossaries, and terminology banks.",
      icon: "📚",
    },
    {
      title: "Global Networking",
      desc: "Collaborate with linguists and translation scholars from across the world.",
      icon: "🌍",
    },
    {
      title: "Conferences & Seminars",
      desc: "Participate in academic events, workshops, and training opportunities.",
      icon: "🎤",
    },
  ];

  const collaborations = [
    "TERMcat",
    "EAFT-AET",
    "IGOAI",
    "I2AI",
    "IAAIC",
    "IAIS",
    "AAAL",
  ];

  return (
    <div className="home-wrapper">
      {/* Hero Section */}
      <section className="home-hero" ref={setRef("hero")}>
        <div className="home-hero-bg">
          <div className="home-orb orb1"></div>
          <div className="home-orb orb2"></div>
        </div>
        <div className={`home-hero-content ${isVisible.hero ? "show" : ""}`}>
          <h1>Welcome to TransLangue</h1>
          <p>
            A Global Forum for Linguists and Translation Scholars bridging
            languages, cultures, and knowledge.
          </p>
          <div className="home-stats">
            {highlights.map((item, i) => (
              <div key={i} className="home-stat">
                <span className="home-stat-number">{item.number}</span>
                <span className="home-stat-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="home-features" ref={setRef("features")}>
        <div className="container">
          <div
            className={`section-header ${isVisible.features ? "show" : ""}`}
          >
            <h2>Why Join TransLangue?</h2>
            <p>Explore the opportunities our forum provides</p>
          </div>
          <div className="features-grid">
            {features.map((f, i) => (
              <div
                key={i}
                className={`feature-card ${isVisible.features ? "show" : ""}`}
                style={{ "--delay": `${i * 0.15}s` }}
              >
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collaborations Section */}
      <section className="home-collab" ref={setRef("collab")}>
        <div className="container">
          <div
            className={`section-header ${isVisible.collab ? "show" : ""}`}
          >
            <h2>Our Collaborations</h2>
            <p>Partnering with global organizations</p>
          </div>
          <ul className={`collab-list ${isVisible.collab ? "show" : ""}`}>
            {collaborations.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="home-newsletter" ref={setRef("newsletter")}>
        <div
          className={`newsletter-box ${isVisible.newsletter ? "show" : ""}`}
        >
          <h2>Subscribe to Our Newsletter</h2>
          <p>
            Stay updated with the latest research, events, and opportunities in
            linguistics and translation.
          </p>
          <form className="newsletter-form">
            <input type="email" placeholder="Enter your email" />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
