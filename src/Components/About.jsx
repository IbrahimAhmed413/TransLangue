import React, { useState, useEffect, useRef } from 'react';
import '../Styles/About.css';

const About = () => {
  const [activeTab, setActiveTab] = useState('mission');
  const [isVisible, setIsVisible] = useState({});
  const sectionRefs = useRef({});

  // Intersection Observer for animations
  useEffect(() => {
    const observers = {};
    
    Object.keys(sectionRefs.current).forEach(key => {
      if (sectionRefs.current[key]) {
        observers[key] = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setIsVisible(prev => ({ ...prev, [key]: true }));
            }
          },
          { threshold: 0.1 }
        );
        observers[key].observe(sectionRefs.current[key]);
      }
    });

    return () => {
      Object.values(observers).forEach(observer => observer.disconnect());
    };
  }, []);

  const setRef = (key) => (el) => {
    sectionRefs.current[key] = el;
  };

  const missionData = {
    mission: {
      title: "Our Mission",
      content: "TransLangue aims at providing an intellectual platform for creating discourses on social cohesion, cultural diversity and mental compatibility through languages. We believe in sharing knowledge among people of different linguistic, cultural and racial backgrounds for better understanding of the world we live in.",
      icon: "🎯"
    },
    vision: {
      title: "Our Vision", 
      content: "To become a leading global forum that bridges linguistic divides and fosters cross-cultural understanding. We envision a world where language diversity is celebrated as a cornerstone of human heritage and intellectual advancement.",
      icon: "🔮"
    },
    values: {
      title: "Our Values",
      content: "We are committed to listening to different voices and points of view for creating diversity in societies and cultures having divergences. Our core values include inclusivity, academic excellence, cultural respect, and collaborative research.",
      icon: "💎"
    }
  };

  const researchAreas = [
    {
      title: "Linguistics and Translation Studies",
      description: "Exploring the theoretical foundations of language structure, translation methodologies, and cross-linguistic communication strategies.",
      icon: "📚",
      color: "#ff6b6b"
    },
    {
      title: "Computational Linguistics",
      description: "Applying computer science to analyze and process human language, including AI-driven translation and language modeling.",
      icon: "💻",
      color: "#4ecdc4"
    },
    {
      title: "Corpus Studies",
      description: "Large-scale analysis of language patterns using digital text collections to understand linguistic phenomena and usage trends.",
      icon: "📊",
      color: "#45b7d1"
    },
    {
      title: "Lexicography",
      description: "The art and science of dictionary making, terminology development, and systematic documentation of vocabulary.",
      icon: "📖",
      color: "#96ceb4"
    },
    {
      title: "Language Policy",
      description: "Examining governmental and institutional language policies, their implementation, and sociolinguistic implications.",
      icon: "⚖️",
      color: "#feca57"
    }
  ];

  const activities = [
    {
      title: "Conferences",
      description: "Annual international conferences bringing together scholars, researchers, and practitioners from around the world.",
      items: ["Annual Global Conference", "Regional Symposiums", "Specialized Workshops", "Student Conferences"]
    },
    {
      title: "Seminars",
      description: "Regular academic seminars featuring cutting-edge research presentations and scholarly discussions.",
      items: ["Monthly Research Seminars", "Guest Speaker Series", "Methodology Workshops", "Theory Discussions"]
    },
    {
      title: "Training Workshops",
      description: "Hands-on training programs designed to enhance research skills and professional development.",
      items: ["Research Methodology", "Digital Tools Training", "Publication Writing", "Grant Application Support"]
    }
  ];

  const team = [
    {
      name: "Dr. Sarah Chen",
      role: "Executive Director",
      specialty: "Computational Linguistics",
      image: "👩‍🎓",
      description: "Leading expert in machine translation and cross-lingual information retrieval with 15+ years experience."
    },
    {
      name: "Prof. Ahmed Hassan",
      role: "Research Director",
      specialty: "Translation Studies",
      image: "👨‍🏫",
      description: "Renowned scholar in literary translation and cultural adaptation with numerous published works."
    },
    {
      name: "Dr. Maria Rodriguez",
      role: "Communications Head",
      specialty: "Sociolinguistics",
      image: "👩‍💼",
      description: "Expert in language policy and multilingual education with extensive fieldwork experience."
    },
    {
      name: "Dr. James Wilson",
      role: "Technology Director",
      specialty: "Corpus Linguistics",
      image: "👨‍💻",
      description: "Pioneer in digital humanities and large-scale corpus analysis methodologies."
    }
  ];

  return (
    <div className="about-page-wrapper">
      {/* Hero Section */}
      <section className="about-hero-section" ref={setRef('hero')}>
        <div className="about-hero-background">
          <div className="about-hero-orb about-orb-1"></div>
          <div className="about-hero-orb about-orb-2"></div>
          <div className="about-hero-orb about-orb-3"></div>
        </div>
        <div className={`about-hero-content ${isVisible.hero ? 'about-animate' : ''}`}>
          <div className="about-hero-badge">
            <span>🌐 Global Forum</span>
          </div>
          <h1 className="about-hero-title">About TransLangue</h1>
          <p className="about-hero-subtitle">
            A Forum for Linguists and Translation Scholars
          </p>
          <p className="about-hero-description">
            Bridging languages, cultures, and minds through academic excellence 
            and collaborative research initiatives worldwide.
          </p>
          <div className="about-hero-stats">
            <div className="about-stat-item">
              <span className="about-stat-number">500+</span>
              <span className="about-stat-label">Active Members</span>
            </div>
            <div className="about-stat-item">
              <span className="about-stat-number">50+</span>
              <span className="about-stat-label">Languages</span>
            </div>
            <div className="about-stat-item">
              <span className="about-stat-number">25+</span>
              <span className="about-stat-label">Countries</span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values Section */}
      <section className="about-mission-section" ref={setRef('mission')}>
        <div className="about-container">
          <div className={`about-section-header ${isVisible.mission ? 'about-animate' : ''}`}>
            <h2 className="about-section-title">Our Foundation</h2>
            <p className="about-section-subtitle">The principles that guide our work</p>
          </div>
          
          <div className="about-mission-tabs">
            <div className="about-tab-buttons">
              {Object.keys(missionData).map((key) => (
                <button
                  key={key}
                  className={`about-tab-button ${activeTab === key ? 'about-active' : ''}`}
                  onClick={() => setActiveTab(key)}
                >
                  <span className="about-tab-icon">{missionData[key].icon}</span>
                  {missionData[key].title}
                </button>
              ))}
            </div>
            
            <div className="about-tab-content">
              <div className={`about-tab-panel ${isVisible.mission ? 'about-animate' : ''}`}>
                <div className="about-mission-card">
                  <div className="about-mission-icon">
                    {missionData[activeTab].icon}
                  </div>
                  <h3>{missionData[activeTab].title}</h3>
                  <p>{missionData[activeTab].content}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Areas Section */}
      <section className="about-research-section" ref={setRef('research')}>
        <div className="about-container">
          <div className={`about-section-header ${isVisible.research ? 'about-animate' : ''}`}>
            <h2 className="about-section-title">Research Scope</h2>
            <p className="about-section-subtitle">Areas of academic focus and investigation</p>
          </div>
          
          <div className="about-research-grid">
            {researchAreas.map((area, index) => (
              <div
                key={index}
                className={`about-research-card ${isVisible.research ? 'about-animate' : ''}`}
                style={{ '--delay': `${index * 0.1}s`, '--color': area.color }}
              >
                <div className="about-research-icon" style={{ background: area.color }}>
                  {area.icon}
                </div>
                <h3 className="about-research-title">{area.title}</h3>
                <p className="about-research-description">{area.description}</p>
                <div className="about-research-overlay" style={{ background: `${area.color}20` }}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section className="about-activities-section" ref={setRef('activities')}>
        <div className="about-container">
          <div className={`about-section-header ${isVisible.activities ? 'about-animate' : ''}`}>
            <h2 className="about-section-title">Our Activities</h2>
            <p className="about-section-subtitle">Fostering knowledge exchange and collaboration</p>
          </div>
          
          <div className="about-activities-grid">
            {activities.map((activity, index) => (
              <div
                key={index}
                className={`about-activity-card ${isVisible.activities ? 'about-animate' : ''}`}
                style={{ '--delay': `${index * 0.2}s` }}
              >
                <div className="about-activity-header">
                  <h3 className="about-activity-title">{activity.title}</h3>
                  <p className="about-activity-description">{activity.description}</p>
                </div>
                <div className="about-activity-items">
                  {activity.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="about-activity-item">
                      <div className="about-item-bullet"></div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="about-team-section" ref={setRef('team')}>
        <div className="about-container">
          <div className={`about-section-header ${isVisible.team ? 'about-animate' : ''}`}>
            <h2 className="about-section-title">Leadership Team</h2>
            <p className="about-section-subtitle">Meet the experts driving our mission forward</p>
          </div>
          
          <div className="about-team-grid">
            {team.map((member, index) => (
              <div
                key={index}
                className={`about-team-card ${isVisible.team ? 'about-animate' : ''}`}
                style={{ '--delay': `${index * 0.1}s` }}
              >
                <div className="about-team-avatar">
                  <span className="about-avatar-emoji">{member.image}</span>
                  <div className="about-avatar-ring"></div>
                </div>
                <div className="about-team-info">
                  <h3 className="about-team-name">{member.name}</h3>
                  <p className="about-team-role">{member.role}</p>
                  <p className="about-team-specialty">{member.specialty}</p>
                  <p className="about-team-description">{member.description}</p>
                </div>
                <div className="about-team-overlay"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="about-cta-section" ref={setRef('cta')}>
        <div className="about-container">
          <div className={`about-cta-content ${isVisible.cta ? 'about-animate' : ''}`}>
            <div className="about-cta-background">
              <div className="about-cta-orb about-cta-orb-1"></div>
              <div className="about-cta-orb about-cta-orb-2"></div>
            </div>
            <div className="about-cta-text">
              <h2 className="about-cta-title">Join Our Community</h2>
              <p className="about-cta-description">
                Be part of a global network of linguists, translators, and language enthusiasts. 
                Contribute to groundbreaking research and cross-cultural understanding.
              </p>
            </div>
            <div className="about-cta-buttons">
              <button className="about-cta-button about-cta-primary">
                <span>Become a Member</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m9 18 6-6-6-6"/>
                </svg>
              </button>
              <button className="about-cta-button about-cta-secondary">
                <span>Explore Resources</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 3h6v6"/>
                  <path d="M10 14 21 3"/>
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;