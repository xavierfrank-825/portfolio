import React, { useState, useEffect } from 'react';
import frankImage from "../images/frank.jpg";

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    // Simulate loading
    setTimeout(() => setIsLoading(false), 1000);
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  const downloadCV = () => {
    // Create a simple PDF download
    const link = document.createElement('a');
    link.href = '/franklin-xavier-cv.pdf';
    link.download = 'Franklin-Xavier-CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (isLoading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.loadingSpinner}></div>
        <h2 style={styles.loadingText}>Franklin Xavier</h2>
        <p style={styles.loadingSubtext}>Loading Portfolio...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Inter', sans-serif;
          overflow-x: hidden;
          background: #0f172a;
        }

        html {
          scroll-behavior: smooth;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }

        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .float-animation {
          animation: float 3s ease-in-out infinite;
        }

        .pulse-animation {
          animation: pulse 2s ease-in-out infinite;
        }

        .skill-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(59, 130, 246, 0.2);
          border-color: #3b82f6;
        }

        .project-card:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: 0 15px 30px rgba(139, 92, 246, 0.2);
        }

        .nav-link {
          position: relative;
          transition: all 0.3s ease;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #3b82f6, #8b5cf6);
          transition: width 0.3s ease;
        }

        .nav-link:hover::after,
        .nav-link.active::after {
          width: 100%;
        }

        .gradient-text {
          background: linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: gradient 3s ease infinite;
        }

        .hero-bg-pattern {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(236, 72, 153, 0.1) 0%, transparent 50%);
          z-index: 0;
        }

        .typewriter {
          overflow: hidden;
          border-right: 2px solid #3b82f6;
          white-space: nowrap;
          margin: 0 auto;
          animation: typing 3.5s steps(40, end), blink-caret 0.75s step-end infinite;
        }

        @keyframes typing {
          from { width: 0 }
          to { width: 100% }
        }

        @keyframes blink-caret {
          from, to { border-color: transparent }
          50% { border-color: #3b82f6 }
        }
      `}</style>

      {/* Navigation */}
      <nav style={{
        ...styles.nav,
        background: isScrolled ? 'rgba(15, 23, 42, 0.95)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(10px)' : 'none',
        boxShadow: isScrolled ? '0 4px 20px rgba(0,0,0,0.3)' : 'none'
      }}>
        <div style={styles.navContainer}>
          <h2 style={styles.logo}>FX</h2>
          <div style={styles.navLinks}>
            {['home', 'about', 'skills', 'experience', 'projects', 'contact'].map((section) => (
              <button
                key={section}
                className={`nav-link ${activeSection === section ? 'active' : ''}`}
                onClick={() => scrollToSection(section)}
                style={{
                  ...styles.navLink,
                  color: activeSection === section ? '#3b82f6' : '#94a3b8'
                }}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" style={styles.hero}>
        <div className="hero-bg-pattern"></div>
        <div style={styles.heroContent}>
          <div style={styles.heroText} className="fade-in-up">
            <p style={styles.greeting}>Hi, I'm</p>
            
            {/* Profile Image and Name */}
            <div style={styles.profileContainer}>
              <div style={styles.imageWrapper} className="float-animation">
                <img 
                  src={frankImage} 
                  alt="Franklin Xavier" 
                  style={styles.profileImage}
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div style={styles.imageFallback}>
                  <span>FX</span>
                </div>
              </div>
              
              <h1 style={styles.heroName} className="gradient-text">Franklin Xavier</h1>
            </div>

            <h2 style={styles.heroTitle} className="typewriter">
              Full Stack Developer
            </h2>
            <p style={styles.heroDescription}>
            Full-stack Software Developer with expertise in .NET, ASP.NET Core, C#, React.js, Node.js, SQL, and cloud-based application development. Experienced in designing and building scalable, high-performance web applications with secure API architectures, clean code practices, and efficient database integrations using Entity Framework Core, MySQL, and Oracle SQL. Skilled in developing interactive front-end interfaces with React.js, TypeScript, Ant Design, Tailwind CSS, and integrating them seamlessly with robust backend services.
            Hands-on experience deploying and maintaining applications on AWS EC2, implementing CI/CD pipelines using GitHub Actions and AWS CodePipeline, and working with modern DevOps practices. Strong analytical capabilities with experience in Power BI, ETL pipelines, and data-driven dashboards, transforming raw data into meaningful insights for business decision-making.
            Adept at solving complex problems, optimizing performance, enhancing user experience, and collaborating within Agile teams. Passionate about leveraging .NET technologies,clouds.
            </p>
            <div style={styles.heroButtons}>
              <button onClick={() => scrollToSection('contact')} style={styles.primaryBtn}>
                Get In Touch
              </button>
            </div>
            <div style={styles.socialLinks}>
              {[
                { 
                  name: 'LinkedIn', 
                  url: 'https://linkedin.com/in/franklin-xavier-44a474269',
                  icon: <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                },
                { 
                  name: 'GitHub', 
                  url: 'https://github.com/xavierfrank-825',
                  icon: <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                },
                { 
                  name: 'Email', 
                  url: 'mailto:xfrank715@gmail.com',
                  icon: <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                }
              ].map((social, index) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.socialIcon}
                  title={social.name}
                >
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                    {social.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div style={styles.scrollIndicator} className="pulse-animation">
          <span>Scroll Down</span>
          <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
            <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={styles.section}>
        <div style={styles.sectionContent}>
          <h2 style={styles.sectionTitle}>About Me</h2>
          <div style={styles.aboutGrid}>
            <div style={styles.aboutText}>
              <p style={styles.paragraph}>
                I'm a motivated Software Engineer with 1 year of hands-on experience in full-stack web development with AI integration and data analytics. 
                I specialize in building robust web applications using modern technologies and frameworks.
              </p>
              <p style={styles.paragraph}>
                My expertise spans across frontend development with React.js and Angular, backend services with Node.js and PHP, 
                and cloud deployment on AWS. I'm passionate about creating efficient, scalable solutions and leveraging data visualization 
                to drive business insights.
              </p>
              <div style={styles.stats}>
                {[
                  { number: '1+', label: 'Years Experience' },
                  { number: '10+', label: 'Projects Completed' },
                  { number: '15+', label: 'Technologies' },
                ].map((stat, index) => (
                  <div key={index} style={styles.statCard} className="fade-in-up">
                    <h3 style={styles.statNumber}>{stat.number}</h3>
                    <p style={styles.statLabel}>{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" style={{...styles.section, background: '#0f172a'}}>
        <div style={styles.sectionContent}>
          <h2 style={styles.sectionTitle}>Technical Skills</h2>
          <div style={styles.skillsGrid}>
            {[
              { 
                title: 'Frameworks', 
                icon: '💻',
                skills: [ 'Html5','Css','React.js', 'Angular', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux'] 
              },
              { 
                title: 'Backend', 
                icon: '⚙️',
                skills: ['Node.js', 'Express.js', 'PHP', 'Python', '.NET', 'RESTful APIs'] 
              },
              { 
                title: 'Database', 
                icon: '🗄️',
                skills: ['MySQL', 'MongoDB', 'SQL', 'RDS', 'TiDB Cloud'] 
              },
              { 
                title: 'Data Analytics', 
                icon: '📊',
                skills: ['Power BI', 'Tableau', 'ETL', 'DAX', 'Data Visualization','SQL'] 
              },
              { 
                title: 'Cloud & DevOps', 
                icon: '☁️',
                skills: ['AWS', 'EC2', 'CI/CD', 'GitHub Actions', 'Git',] 
              },
              { 
                title: 'Tools', 
                icon: '🛠️',
                skills: ['Jira', 'ServiceNow', 'ChatGPT', 'Claude', 'WordPress'] 
              }
            ].map((category, idx) => (
              <div key={idx} className="skill-card" style={styles.skillCard}>
                <div style={styles.skillHeader}>
                  <span style={styles.skillIcon}>{category.icon}</span>
                  <h3 style={styles.skillTitle}>{category.title}</h3>
                </div>
                <div style={styles.skillTags}>
                  {category.skills.map((skill, i) => (
                    <span key={i} style={styles.skillTag}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" style={styles.section}>
        <div style={styles.sectionContent}>
          <h2 style={styles.sectionTitle}>Professional Experience</h2>
          <div style={styles.timeline}>
            {[
              {
                role: 'Software Engineer',
                company: 'AloftLabsAI Technologies Pvt Ltd',
                period: 'Jan 2025 - July 2025',
                project: 'Chron AI',
                description: 'Built RESTful APIs in PHP for seamless front-end integration and deployed applications on AWS EC2 with RDS and TiDB Cloud. Implemented CI/CD pipelines using GitHub Actions and enhanced performance with caching strategies and API optimization.'
              },
              {
                role: 'Software Developer',
                company: 'Manuscript TechnoMedia LLP',
                period: 'Aug 2025 - Present',
                project: 'OJS Open Journal System',
                description: 'Developed full-stack applications in Open Journal System (OJS), enhancing submission, review, and publishing workflows. Built responsive UI with React.js, Ant Design, and Tailwind CSS. Implemented session-based authentication and auto logout features, and developed ETL pipelines for data aggregation and analytics.'
              },
              {
                role: 'Data Analyst Intern',
                company: 'Besant Technologies',
                period: 'Jul 2024 - Jan 2025',
                project: 'E-commerce Sales Dashboard',
                description: 'Designed interactive sales dashboard using Power BI Desktop and analyzed key metrics including ₹438K sales, 5,615 units sold, and ₹37K profit. Conducted trend analysis and geographical insights while integrating data from multiple sources for comprehensive reporting.'
              }
            ].map((job, idx) => (
              <div key={idx} style={styles.timelineItem} className="fade-in-up">
                <div style={styles.timelineDot}></div>
                <div style={styles.timelineContent}>
                  <div style={styles.timelineHeader}>
                    <div>
                      <h3 style={styles.jobRole}>{job.role}</h3>
                      <p style={styles.jobCompany}>{job.company}</p>
                      {job.project && <p style={styles.jobProject}>Project: {job.project}</p>}
                    </div>
                    <span style={styles.jobPeriod}>{job.period}</span>
                  </div>
                  <p style={styles.jobDescription}>
                    {job.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" style={{...styles.section, background: '#0f172a'}}>
        <div style={styles.sectionContent}>
          <h2 style={styles.sectionTitle}>Featured Projects</h2>
          <div style={styles.projectsGrid}>
            {[
              {
                title: 'Chron AI',
                tech: 'React.js, PHP, AWS, MySQL',
                description: 'Enterprise-level AI-integrated application with RESTful APIs and cloud deployment',
                link: '#',
                icon: '🤖'
              },
              {
                title: 'Productivity Management System',
                tech: 'React.js, Node.js, Ant Design, AWS EC2',
                description: 'Full-stack system for monitoring employee productivity with ETL pipelines',
                link: '#',
                icon: '⚡'
              },
              {
                title: 'E-commerce Sales Dashboard',
                tech: 'Power BI, DAX, ETL',
                description: 'Interactive dashboard analyzing ₹438K in sales with geographical insights',
                link: '#',
                icon: '📈'
              }
            ].map((project, idx) => (
              <div key={idx} className="project-card" style={styles.projectCard}>
                <div style={styles.projectIcon}>
                  <span style={styles.projectEmoji}>{project.icon}</span>
                </div>
                <h3 style={styles.projectTitle}>{project.title}</h3>
                <p style={styles.projectTech}>{project.tech}</p>
                <p style={styles.projectDescription}>{project.description}</p>
                <a href={project.link} style={styles.projectLink}>
                  View Project 
                  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" style={{marginLeft: '8px'}}>
                    <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
{/* Contact Section */}
<section id="contact" style={styles.section}>
  <div style={styles.sectionContent}>
    <h2 style={styles.sectionTitle}>Let's Build Something Amazing</h2>
    <div style={styles.contactGrid}>
      <div style={styles.contactInfo}>
        <h3 style={styles.contactSubtitle}>Ready to Transform Your Ideas into Reality?</h3>
        <p style={styles.contactText}>
          I'm actively seeking new challenges and opportunities to create impactful digital solutions. 
          Whether you're looking to build a cutting-edge web application, optimize your data analytics, 
          or transform your business with innovative technology—I'm here to make it happen.
        </p>
        <p style={styles.contactText}>
          Let's collaborate to turn your vision into a powerful, scalable, and user-focused reality. 
          I'm committed to delivering excellence and driving results that exceed expectations.
        </p>
        <div style={styles.contactCta}>
          <p style={styles.ctaText}>
            <strong>Let's start the conversation and create something extraordinary together!</strong>
          </p>
        </div>
        <div style={styles.contactDetails}>
          {[
            {
              icon: <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>,
              text: '+91-9003476551',    
              label: '       Direct Line'
            },
            {
              icon: <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>,
              text: 'xfrank715@gmail.com',
              label:           '   Email Response within 24hrs'
            },
            {
              icon: <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>,
              text: 'Bangalore, Karnataka',
              label: '  Available for Remote & Hybrid'
            }
          ].map((contact, index) => (
            <div key={index} style={styles.contactItem}>
              <div style={styles.contactIconWrapper}>
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24" style={styles.contactIcon}>
                  {contact.icon}
                </svg>
              </div>
              <div style={styles.contactTextWrapper}>
                <span style={styles.contactMainText}>{contact.text}</span>
                <span style={styles.contactLabel}>{contact.label}</span>
              </div>
            </div>
          ))}
        </div>
        <div style={styles.availability}>
          <div style={styles.availabilityBadge}>
            <span style={styles.availabilityDot}></span>
            Currently available for new projects
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Footer */}
      <footer style={styles.footer}>
        <p style={styles.footerText}>
          © 2025 Franklin Xavier.• 
          <a href="mailto:xfrank715@gmail.com" style={styles.footerLink}> xfrank715@gmail.com</a>
        </p>
      </footer>
    </div>
  );
}

const styles = {
  loadingContainer: {
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
    color: '#e2e8f0',
  },
  loadingSpinner: {
    width: '60px',
    height: '60px',
    border: '4px solid rgba(59, 130, 246, 0.3)',
    borderTop: '4px solid #3b82f6',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    marginBottom: '2rem',
  },
  loadingText: {
    fontSize: '2rem',
    fontWeight: '700',
    marginBottom: '1rem',
    background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  loadingSubtext: {
    color: '#94a3b8',
    fontSize: '1.1rem',
  },
  container: {
    minHeight: '100vh',
    background: '#1e293b',
    color: '#e2e8f0',
  },
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    padding: '1rem 0',
    transition: 'all 0.3s ease',
  },
  navContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontSize: '1.75rem',
    fontWeight: '700',
    background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  navLinks: {
    display: 'flex',
    gap: '2rem',
    alignItems: 'center',
  },
  navLink: {
    background: 'none',
    border: 'none',
    color: '#94a3b8',
    fontSize: '0.95rem',
    fontWeight: '500',
    cursor: 'pointer',
    padding: '0.5rem 0',
    transition: 'color 0.3s ease',
    textTransform: 'capitalize',
  },
  hero: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
    position: 'relative',
    overflow: 'hidden',
    padding: '0 2rem',
  },
  heroContent: {
    maxWidth: '1200px',
    width: '100%',
    position: 'relative',
    zIndex: 2,
  },
  heroText: {
    maxWidth: '800px',
    textAlign: 'center',
    margin: '0 auto',
    paddingTop: '4rem',
  },
  profileContainer: {
    margin: '2rem 0',
  },
  imageWrapper: {
    width: '200px',
    height: '200px',
    margin: '0 auto 2rem',
    borderRadius: '50%',
    overflow: 'hidden',
    border: '4px solid rgba(59, 130, 246, 0.3)',
    position: 'relative',
  },
  profileImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  imageFallback: {
    width: '100%',
    height: '100%',
    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
    display: 'none',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '3rem',
    fontWeight: 'bold',
    color: 'white',
  },
  greeting: {
    fontSize: '1.25rem',
    color: '#3b82f6',
    marginBottom: '0.5rem',
    fontWeight: '500',
  },
  heroName: {
    fontSize: '3.5rem',
    fontWeight: '700',
    marginBottom: '0.5rem',
  },
  heroTitle: {
    fontSize: '2rem',
    color: '#94a3b8',
    marginBottom: '1.5rem',
    fontWeight: '500',
  },
  heroDescription: {
    fontSize: '1.125rem',
    color: '#cbd5e1',
    marginBottom: '2rem',
    lineHeight: '1.8',
    maxWidth: '600px',
    margin: '0 auto 2rem',
  },
  heroButtons: {
    display: 'flex',
    gap: '1rem',
    marginBottom: '2rem',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  primaryBtn: {
    padding: '1rem 2rem',
    background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
    color: '#fff',
    border: 'none',
    borderRadius: '0.5rem',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  secondaryBtn: {
    padding: '1rem 2rem',
    background: 'transparent',
    color: '#3b82f6',
    border: '2px solid #3b82f6',
    borderRadius: '0.5rem',
    fontSize: '1rem',
    fontWeight: '600',
    textDecoration: 'none',
    display: 'inline-block',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  socialLinks: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
  },
  socialIcon: {
    width: '48px',
    height: '48px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(59, 130, 246, 0.1)',
    borderRadius: '50%',
    color: '#3b82f6',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  },
  scrollIndicator: {
    position: 'absolute',
    bottom: '2rem',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.5rem',
    color: '#94a3b8',
    fontSize: '0.9rem',
  },
  section: {
    padding: '5rem 2rem',
    background: '#1e293b',
  },
  sectionContent: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  sectionTitle: {
    fontSize: '2.5rem',
    fontWeight: '700',
    marginBottom: '3rem',
    textAlign: 'center',
    background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  aboutGrid: {
    display: 'grid',
    gap: '3rem',
  },
  aboutText: {
    fontSize: '1.125rem',
    lineHeight: '1.8',
    color: '#cbd5e1',
  },
  paragraph: {
    marginBottom: '1.5rem',
  },
  stats: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '2rem',
    marginTop: '3rem',
  },
  statCard: {
    textAlign: 'center',
    padding: '2rem',
    background: 'rgba(59, 130, 246, 0.1)',
    borderRadius: '1rem',
    border: '1px solid rgba(59, 130, 246, 0.2)',
    transition: 'all 0.3s ease',
  },
  statNumber: {
    fontSize: '2.5rem',
    fontWeight: '700',
    color: '#3b82f6',
    marginBottom: '0.5rem',
  },
  statLabel: {
    fontSize: '1rem',
    color: '#94a3b8',
    fontWeight: '500',
  },
  skillsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
  },
  skillCard: {
    padding: '2rem',
    background: 'rgba(30, 41, 59, 0.5)',
    borderRadius: '1rem',
    border: '1px solid rgba(59, 130, 246, 0.2)',
    transition: 'all 0.3s ease',
  },
  skillHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    marginBottom: '1.5rem',
  },
  skillIcon: {
    fontSize: '2rem',
  },
  skillTitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: '#e2e8f0',
  },
  skillTags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.75rem',
  },
  skillTag: {
    padding: '0.5rem 1rem',
    background: 'rgba(59, 130, 246, 0.1)',
    borderRadius: '0.5rem',
    fontSize: '0.875rem',
    color: '#cbd5e1',
    border: '1px solid rgba(59, 130, 246, 0.3)',
    transition: 'all 0.3s ease',
  },
  timeline: {
    position: 'relative',
    maxWidth: '800px',
    margin: '0 auto',
  },
  timelineItem: {
    position: 'relative',
    paddingBottom: '3rem',
    paddingLeft: '2rem',
  },
  timelineDot: {
    position: 'absolute',
    left: '0',
    top: '0.5rem',
    width: '1rem',
    height: '1rem',
    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
    borderRadius: '50%',
    border: '3px solid #1e293b',
  },
  timelineContent: {
    background: 'rgba(30, 41, 59, 0.5)',
    padding: '2rem',
    borderRadius: '1rem',
    border: '1px solid rgba(59, 130, 246, 0.2)',
  },
  timelineHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '1.5rem',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  jobRole: {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: '#e2e8f0',
    marginBottom: '0.5rem',
  },
  jobCompany: {
    fontSize: '1.125rem',
    color: '#3b82f6',
    marginBottom: '0.25rem',
    fontWeight: '500',
  },
  jobProject: {
    fontSize: '0.95rem',
    color: '#94a3b8',
    fontStyle: 'italic',
    marginBottom: '1rem',
  },
  jobPeriod: {
    fontSize: '0.95rem',
    color: '#94a3b8',
    fontWeight: '500',
    background: 'rgba(59, 130, 246, 0.1)',
    padding: '0.25rem 0.75rem',
    borderRadius: '1rem',
    border: '1px solid rgba(59, 130, 246, 0.3)',
  },
  jobDescription: {
    fontSize: '1rem',
    color: '#cbd5e1',
    lineHeight: '1.6',
    textAlign: 'left',
  },
  projectsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '2rem',
  },
  projectCard: {
    padding: '2rem',
    background: 'rgba(30, 41, 59, 0.5)',
    borderRadius: '1rem',
    border: '1px solid rgba(59, 130, 246, 0.2)',
    transition: 'all 0.3s ease',
    display: 'flex',
    flexDirection: 'column',
  },
  projectIcon: {
    width: '60px',
    height: '60px',
    background: 'rgba(59, 130, 246, 0.1)',
    borderRadius: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1.5rem',
  },
  projectEmoji: {
    fontSize: '2rem',
  },
  projectTitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: '#e2e8f0',
    marginBottom: '0.75rem',
  },
  projectTech: {
    fontSize: '0.875rem',
    color: '#3b82f6',
    marginBottom: '1rem',
    fontWeight: '500',
  },
  projectDescription: {
    fontSize: '1rem',
    color: '#cbd5e1',
    lineHeight: '1.6',
    marginBottom: '1.5rem',
    flex: 1,
  },
  projectLink: {
    color: '#3b82f6',
    textDecoration: 'none',
    fontWeight: '600',
    transition: 'color 0.3s ease',
    display: 'flex',
    alignItems: 'center',
  },
  contactGrid: {
    maxWidth: '600px',
    margin: '0 auto',
  },
  contactInfo: {
    textAlign: 'center',
  },
  contactSubtitle: {
    fontSize: '2rem',
    fontWeight: '600',
    marginBottom: '1rem',
    color: '#e2e8f0',
  },
  contactText: {
    fontSize: '1.125rem',
    color: '#cbd5e1',
    marginBottom: '2rem',
    lineHeight: '1.8',
  },
  contactDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  contactItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '1rem',
    background: 'rgba(59, 130, 246, 0.1)',
    borderRadius: '0.75rem',
    border: '1px solid rgba(59, 130, 246, 0.2)',
    fontSize: '1.125rem',
    color: '#cbd5e1',
    transition: 'all 0.3s ease',
  },
  contactIcon: {
    color: '#3b82f6',
    flexShrink: 0,
  },
  footer: {
    padding: '2rem',
    textAlign: 'center',
    background: '#0f172a',
    borderTop: '1px solid rgba(59, 130, 246, 0.2)',
  },
  footerText: {
    color: '#94a3b8',
    fontSize: '0.95rem',
  },
  footerLink: {
    color: '#3b82f6',
    textDecoration: 'none',
    marginLeft: '0.5rem',
  },
};