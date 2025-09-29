import React, { useState, useEffect, useRef } from 'react';
import '../Styles/Research.css';

const Research = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeProject, setActiveProject] = useState(0);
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

  const researchAreas = [
    {
      id: 'linguistics',
      title: "Linguistics & Translation Studies",
      description: "Theoretical foundations of language structure and translation methodologies",
      icon: "📚",
      color: "#ff6b6b",
      projects: 12,
      publications: 45
    },
    {
      id: 'computational',
      title: "Computational Linguistics",
      description: "AI-driven translation and natural language processing research",
      icon: "💻",
      color: "#4ecdc4",
      projects: 8,
      publications: 32
    },
    {
      id: 'corpus',
      title: "Corpus Studies",
      description: "Large-scale linguistic data analysis and pattern recognition",
      icon: "📊",
      color: "#45b7d1",
      projects: 15,
      publications: 28
    },
    {
      id: 'lexicography',
      title: "Lexicography",
      description: "Dictionary compilation and terminology development",
      icon: "📖",
      color: "#96ceb4",
      projects: 6,
      publications: 19
    },
    {
      id: 'policy',
      title: "Language Policy",
      description: "Sociolinguistic implications of language policies worldwide",
      icon: "⚖️",
      color: "#feca57",
      projects: 10,
      publications: 37
    }
  ];

  const featuredProjects = [
    {
      title: "Global Translation Memory Initiative",
      category: "computational",
      description: "Building comprehensive multilingual translation databases using AI-powered analysis of parallel corpora across 50+ languages.",
      status: "Active",
      duration: "2024-2026",
      team: "Dr. Sarah Chen, Prof. Ahmed Hassan",
      funding: "$2.5M",
      image: "🌐",
      tags: ["AI", "Translation", "Database", "Multilingual"]
    },
    {
      title: "Indigenous Language Preservation",
      category: "linguistics",
      description: "Documenting and analyzing endangered languages through collaborative fieldwork and digital archiving methodologies.",
      status: "Active",
      duration: "2023-2025",
      team: "Dr. Maria Rodriguez, Dr. James Wilson",
      funding: "$1.8M",
      image: "🗣️",
      tags: ["Preservation", "Documentation", "Digital Archive", "Fieldwork"]
    },
    {
      title: "Cross-Cultural Communication Patterns",
      category: "corpus",
      description: "Analyzing communication strategies across cultures using large-scale corpus analysis and machine learning techniques.",
      status: "Completed",
      duration: "2022-2024",
      team: "Prof. Ahmed Hassan, Dr. Sarah Chen",
      funding: "$1.2M",
      image: "🤝",
      tags: ["Cross-cultural", "Communication", "Machine Learning", "Analysis"]
    },
    {
      title: "Digital Terminology Banking",
      category: "lexicography",
      description: "Creating standardized terminology databases for specialized domains including medical, legal, and technical fields.",
      status: "Active",
      duration: "2024-2027",
      team: "Dr. James Wilson, Dr. Maria Rodriguez",
      funding: "$3.1M",
      image: "🏛️",
      tags: ["Terminology", "Standardization", "Digital", "Specialized"]
    }
  ];

  const publications = [
    {
      title: "Machine Translation Quality Assessment: A Comprehensive Framework",
      authors: "Chen, S., Hassan, A., Rodriguez, M.",
      journal: "Journal of Computational Linguistics",
      year: "2024",
      citations: 127,
      type: "Article",
      category: "computational"
    },
    {
      title: "Endangered Languages in Digital Spaces: Preservation Strategies",
      authors: "Rodriguez, M., Wilson, J., Chen, S.",
      journal: "Language Documentation & Conservation",
      year: "2024",
      citations: 89,
      type: "Article",
      category: "linguistics"
    },
    {
      title: "Cross-Linguistic Patterns in Professional Translation",
      authors: "Hassan, A., Chen, S.",
      journal: "Translation Studies Quarterly",
      year: "2023",
      citations: 156,
      type: "Article",
      category: "linguistics"
    },
    {
      title: "Corpus-Based Analysis of Multilingual Code-Switching",
      authors: "Wilson, J., Rodriguez, M.",
      journal: "International Journal of Bilingualism",
      year: "2023",
      citations: 203,
      type: "Article",
      category: "corpus"
    },
    {
      title: "AI-Powered Terminology Extraction: Methods and Applications",
      authors: "Chen, S., Wilson, J.",
      journal: "Terminology Science & Research",
      year: "2024",
      citations: 78,
      type: "Article",
      category: "lexicography"
    },
    {
      title: "Language Policy Implementation in Multilingual Societies",
      authors: "Rodriguez, M., Hassan, A.",
      journal: "Language Policy Review",
      year: "2023",
      citations: 134,
      type: "Article",
      category: "policy"
    }
  ];

  const researchMetrics = [
    { label: "Active Projects", value: "51", icon: "🔬" },
    { label: "Publications", value: "161", icon: "📄" },
    { label: "Citations", value: "2,847", icon: "📊" },
    { label: "Collaborations", value: "34", icon: "🤝" },
    { label: "Languages Studied", value: "127", icon: "🌍" },
    { label: "Countries", value: "45", icon: "🗺️" }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? featuredProjects 
    : featuredProjects.filter(project => project.category === activeFilter);

  const filteredPublications = activeFilter === 'all' 
    ? publications 
    : publications.filter(pub => pub.category === activeFilter);

  return (
    <div className="research-page-wrapper">
      {/* Hero Section */}
      <section className="research-hero-section" ref={setRef('hero')}>
        <div className="research-hero-background">
          <div className="research-hero-orb research-orb-1"></div>
          <div className="research-hero-orb research-orb-2"></div>
          <div className="research-hero-orb research-orb-3"></div>
        </div>
        <div className={`research-hero-content ${isVisible.hero ? 'research-animate' : ''}`}>
          <div className="research-hero-badge">
            <span>🔬 Research Excellence</span>
          </div>
          <h1 className="research-hero-title">Research at TransLangue</h1>
          <p className="research-hero-subtitle">
            Advancing Linguistic Science Through Innovative Research
          </p>
          <p className="research-hero-description">
            Explore cutting-edge research in linguistics, translation studies, and computational 
            language processing that shapes the future of cross-cultural communication.
          </p>
          <div className="research-hero-metrics">
            {researchMetrics.slice(0, 3).map((metric, index) => (
              <div key={index} className="research-metric-item">
                <span className="research-metric-icon">{metric.icon}</span>
                <span className="research-metric-number">{metric.value}</span>
                <span className="research-metric-label">{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Areas Section */}
      <section className="research-areas-section" ref={setRef('areas')}>
        <div className="research-container">
          <div className={`research-section-header ${isVisible.areas ? 'research-animate' : ''}`}>
            <h2 className="research-section-title">Research Areas</h2>
            <p className="research-section-subtitle">Exploring diverse fields of linguistic inquiry</p>
          </div>
          
          <div className="research-areas-grid">
            {researchAreas.map((area, index) => (
              <div
                key={area.id}
                className={`research-area-card ${isVisible.areas ? 'research-animate' : ''} ${
                  activeFilter === area.id ? 'research-active' : ''
                }`}
                style={{ '--delay': `${index * 0.1}s`, '--color': area.color }}
                onClick={() => setActiveFilter(activeFilter === area.id ? 'all' : area.id)}
              >
                <div className="research-area-icon" style={{ background: area.color }}>
                  {area.icon}
                </div>
                <h3 className="research-area-title">{area.title}</h3>
                <p className="research-area-description">{area.description}</p>
                <div className="research-area-stats">
                  <div className="research-area-stat">
                    <span>{area.projects}</span>
                    <span>Projects</span>
                  </div>
                  <div className="research-area-stat">
                    <span>{area.publications}</span>
                    <span>Publications</span>
                  </div>
                </div>
                <div className="research-area-overlay" style={{ background: `${area.color}20` }}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="research-filter-section">
        <div className="research-container">
          <div className="research-filter-buttons">
            <button
              className={`research-filter-btn ${activeFilter === 'all' ? 'research-active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              All Research
            </button>
            {researchAreas.map((area) => (
              <button
                key={area.id}
                className={`research-filter-btn ${activeFilter === area.id ? 'research-active' : ''}`}
                onClick={() => setActiveFilter(area.id)}
              >
                <span className="research-filter-icon">{area.icon}</span>
                {area.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="research-projects-section" ref={setRef('projects')}>
        <div className="research-container">
          <div className={`research-section-header ${isVisible.projects ? 'research-animate' : ''}`}>
            <h2 className="research-section-title">Featured Projects</h2>
            <p className="research-section-subtitle">
              {activeFilter === 'all' 
                ? 'Discover our most impactful research initiatives' 
                : `${researchAreas.find(area => area.id === activeFilter)?.title} projects`
              }
            </p>
          </div>
          
          <div className="research-projects-grid">
            {filteredProjects.map((project, index) => (
              <div
                key={index}
                className={`research-project-card ${isVisible.projects ? 'research-animate' : ''}`}
                style={{ '--delay': `${index * 0.15}s` }}
              >
                <div className="research-project-header">
                  <div className="research-project-image">
                    <span>{project.image}</span>
                  </div>
                  <div className="research-project-status">
                    <span className={`research-status-badge research-status-${project.status.toLowerCase()}`}>
                      {project.status}
                    </span>
                  </div>
                </div>
                
                <div className="research-project-content">
                  <h3 className="research-project-title">{project.title}</h3>
                  <p className="research-project-description">{project.description}</p>
                  
                  <div className="research-project-details">
                    <div className="research-project-detail">
                      <span className="research-detail-label">Duration:</span>
                      <span>{project.duration}</span>
                    </div>
                    <div className="research-project-detail">
                      <span className="research-detail-label">Team:</span>
                      <span>{project.team}</span>
                    </div>
                    <div className="research-project-detail">
                      <span className="research-detail-label">Funding:</span>
                      <span>{project.funding}</span>
                    </div>
                  </div>
                  
                  <div className="research-project-tags">
                    {project.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="research-project-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section className="research-publications-section" ref={setRef('publications')}>
        <div className="research-container">
          <div className={`research-section-header ${isVisible.publications ? 'research-animate' : ''}`}>
            <h2 className="research-section-title">Recent Publications</h2>
            <p className="research-section-subtitle">Latest research contributions to the field</p>
          </div>
          
          <div className="research-publications-list">
            {filteredPublications.map((publication, index) => (
              <div
                key={index}
                className={`research-publication-card ${isVisible.publications ? 'research-animate' : ''}`}
                style={{ '--delay': `${index * 0.1}s` }}
              >
                <div className="research-publication-content">
                  <h3 className="research-publication-title">{publication.title}</h3>
                  <p className="research-publication-authors">{publication.authors}</p>
                  <div className="research-publication-details">
                    <span className="research-publication-journal">{publication.journal}</span>
                    <span className="research-publication-year">{publication.year}</span>
                    <span className="research-publication-type">{publication.type}</span>
                  </div>
                </div>
                <div className="research-publication-metrics">
                  <div className="research-citation-count">
                    <span className="research-citation-number">{publication.citations}</span>
                    <span className="research-citation-label">Citations</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Metrics Section */}
      <section className="research-metrics-section" ref={setRef('metrics')}>
        <div className="research-container">
          <div className={`research-section-header ${isVisible.metrics ? 'research-animate' : ''}`}>
            <h2 className="research-section-title">Research Impact</h2>
            <p className="research-section-subtitle">Measuring our contribution to linguistic science</p>
          </div>
          
          <div className="research-metrics-grid">
            {researchMetrics.map((metric, index) => (
              <div
                key={index}
                className={`research-metric-card ${isVisible.metrics ? 'research-animate' : ''}`}
                style={{ '--delay': `${index * 0.1}s` }}
              >
                <div className="research-metric-icon-large">
                  {metric.icon}
                </div>
                <div className="research-metric-value">
                  {metric.value}
                </div>
                <div className="research-metric-label-large">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="research-cta-section" ref={setRef('cta')}>
        <div className="research-container">
          <div className={`research-cta-content ${isVisible.cta ? 'research-animate' : ''}`}>
            <div className="research-cta-background">
              <div className="research-cta-orb research-cta-orb-1"></div>
              <div className="research-cta-orb research-cta-orb-2"></div>
            </div>
            <div className="research-cta-text">
              <h2 className="research-cta-title">Collaborate With Us</h2>
              <p className="research-cta-description">
                Join our research community and contribute to advancing the field of linguistics 
                and translation studies. Explore opportunities for collaboration and funding.
              </p>
            </div>
            <div className="research-cta-buttons">
              <button className="research-cta-button research-cta-primary">
                <span>Submit Research Proposal</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m9 18 6-6-6-6"/>
                </svg>
              </button>
              <button className="research-cta-button research-cta-secondary">
                <span>View All Publications</span>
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

export default Research;