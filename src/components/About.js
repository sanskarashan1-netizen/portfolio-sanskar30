'use client'
import Navbar from './Navbar'

export default function About() {
  const mainStyles = {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
    position: 'relative'
  };

  const containerStyles = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: 'clamp(1rem, 3vw, 2rem) clamp(0.5rem, 2vw, 2rem)',
    minHeight: 'calc(100vh - 80px)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center'
  };

  const contentStyles = {
    display: 'grid',
    gridTemplateColumns: '1fr 2fr',
    gap: 'clamp(1.5rem, 4vw, 3rem)',
    alignItems: 'center',
    marginTop: '1rem'
  };

  const photoSectionStyles = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    animation: 'slideInLeft 1s ease-out'
  };

  const infoSectionStyles = {
    color: 'white',
    animation: 'slideInRight 1s ease-out 0.3s both'
  };

  return (
    <>
      <style>{`
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @media (max-width: 768px) {
          .content-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
            text-align: center;
          }
          .photo-section {
            order: -1;
          }
          .about-heading {
            font-size: clamp(1.8rem, 5vw, 2.5rem) !important;
          }
          .about-subtitle {
            font-size: clamp(0.9rem, 2.5vw, 1.1rem) !important;
          }
        }
        @media (max-width: 480px) {
          .container-mobile {
            padding: 1.5rem 0.5rem !important;
          }
          .photo-mobile {
            width: 200px !important;
            height: 250px !important;
          }
          .about-section {
            padding: 1rem !important;
            margin-bottom: 2rem !important;
          }
          .about-heading {
            font-size: 1.6rem !important;
            margin-bottom: 0.5rem !important;
          }
          .about-subtitle {
            font-size: 0.9rem !important;
          }
          .section-heading {
            font-size: 1.4rem !important;
            margin-bottom: 1rem !important;
          }
          .section-text {
            font-size: 0.9rem !important;
            line-height: 1.6 !important;
          }
        }
        @media (max-width: 360px) {
          .container-mobile {
            padding: 1rem 0.25rem !important;
          }
          .photo-mobile {
            width: 180px !important;
            height: 220px !important;
          }
        }
      `}</style>

      <main style={mainStyles}>
        <Navbar currentPage="about" />
        <div style={containerStyles} className="container-mobile">
          <div style={{
            textAlign: 'center',
            marginBottom: '3rem',
            animation: 'fadeInUp 1s ease-out'
          }}>
            <h1 style={{
              fontSize: 'clamp(2rem, 6vw, 3rem)',
              fontWeight: '800',
              color: '#64ffda',
              marginBottom: '1rem',
              textShadow: '0 0 20px rgba(100, 255, 218, 0.8)'
            }}
            className="about-heading"
            >
              About Me
            </h1>
            <p style={{
              fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
              color: '#ccd6f6',
              fontWeight: '500'
            }}
            className="about-subtitle"
            >
              Get to know more about my journey and passion
            </p>
          </div>

          <div style={contentStyles} className="content-grid">
            {/* Photo Section */}
            <div style={photoSectionStyles}>
              <div style={{
                width: '280px',
                height: '350px',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                border: '3px solid #4ecdc4',
                position: 'relative',
                animation: 'pulse 3s infinite'
              }}>
                <div style={{
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(135deg, #4ecdc4, #44a08d)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '4rem'
                }}>
                  👨‍💻
                </div>
                <div style={{
                  position: 'absolute',
                  bottom: '15px',
                  left: '15px',
                  right: '15px',
                  backgroundColor: 'rgba(0,0,0,0.8)',
                  color: 'white',
                  padding: '10px',
                  borderRadius: '10px',
                  textAlign: 'center',
                  fontSize: '0.9rem',
                  fontWeight: '600'
                }}>
                  Sanskar Ashan
                </div>
              </div>

              <div style={{
                marginTop: '2rem',
                textAlign: 'center'
              }}>
                <h3 style={{
                  color: '#64ffda',
                  fontSize: '1.3rem',
                  marginBottom: '0.5rem'
                }}>
                  Frontend Developer & UI/UX Designer
                </h3>
                <p style={{
                  color: '#8892b0',
                  fontSize: '1rem'
                }}>
                  Currently Learning B.Voc in AI & ML
                </p>
              </div>
            </div>

            {/* Information Section */}
            <div style={infoSectionStyles}>
              <div style={{ marginBottom: '2rem' }}>
                <h2 style={{
                  fontSize: '1.8rem',
                  color: '#64ffda',
                  marginBottom: '0.8rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}>
                  🎓 My Learning Journey
                </h2>
                <p style={{
                  fontSize: '1rem',
                  lineHeight: '1.6',
                  color: '#8892b0',
                  marginBottom: '1rem'
                }}>
                  I'm currently pursuing B.Voc in Artificial Intelligence & Machine Learning,
                  diving deep into the fascinating world of AI technologies.
                </p>
              </div>

              <div style={{ marginBottom: '3rem' }}>
                <h2 style={{
                  fontSize: '2rem',
                  color: '#4ecdc4',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}>
                  🚀 Technology Journey
                </h2>

                <div style={{
                  display: 'grid',
                  gap: '1.5rem'
                }}>
                  <div style={{
                    backgroundColor: '#2a2a2a',
                    padding: '1.5rem',
                    borderRadius: '15px',
                    border: '1px solid #333'
                  }}>
                    <h3 style={{ color: '#f7df1e', marginBottom: '0.5rem' }}>
                      💻 Frontend Development
                    </h3>
                    <p style={{ color: '#ccc', fontSize: '1rem', lineHeight: '1.6' }}>
                      Started with HTML, CSS, and JavaScript. Now exploring modern frameworks
                      like React and Next.js to build dynamic, responsive web applications.
                    </p>
                  </div>

                  <div style={{
                    backgroundColor: '#2a2a2a',
                    padding: '1.5rem',
                    borderRadius: '15px',
                    border: '1px solid #333'
                  }}>
                    <h3 style={{ color: '#f24e1e', marginBottom: '0.5rem' }}>
                      🎨 UI/UX Design
                    </h3>
                    <p style={{ color: '#ccc', fontSize: '1rem', lineHeight: '1.6' }}>
                      Mastering Figma to create beautiful, user-centered designs.
                      Focus on creating intuitive interfaces that provide excellent user experiences.
                    </p>
                  </div>

                  <div style={{
                    backgroundColor: '#2a2a2a',
                    padding: '1.5rem',
                    borderRadius: '15px',
                    border: '1px solid #333'
                  }}>
                    <h3 style={{ color: '#4ecdc4', marginBottom: '0.5rem' }}>
                      🤖 AI & Machine Learning
                    </h3>
                    <p style={{ color: '#ccc', fontSize: '1rem', lineHeight: '1.6' }}>
                      Currently learning the fundamentals of AI and ML through my B.Voc program.
                      Exploring algorithms, data analysis, and the potential of intelligent systems.
                    </p>
                  </div>
                </div>
              </div>

              <div style={{
                backgroundColor: '#2a2a2a',
                padding: '2rem',
                borderRadius: '20px',
                border: '2px solid #4ecdc4',
                textAlign: 'center'
              }}>
                <h3 style={{
                  color: '#ffd700',
                  fontSize: '1.5rem',
                  marginBottom: '1rem'
                }}>
                  🎯 My Goal
                </h3>
                <p style={{
                  color: '#e0e0e0',
                  fontSize: '1.1rem',
                  lineHeight: '1.7'
                }}>
                  To become a full-stack developer who can seamlessly blend
                  beautiful design with powerful AI-driven functionality,
                  creating innovative solutions that make a real impact.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}