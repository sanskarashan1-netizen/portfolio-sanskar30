'use client'
import Navbar from './Navbar'
import { useState } from 'react'

export default function Home() {
  const [showModal, setShowModal] = useState(false);
  const [modalImage, setModalImage] = useState('');
  const [counter, setCounter] = useState(0);

  const openModal = (imageSrc) => {
    setModalImage(imageSrc);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalImage('');
  };

  const incrementCounter = () => {
    setCounter(prev => prev + 1);
  };

  const decrementCounter = () => {
    setCounter(prev => prev - 1);
  };

  const resetCounter = () => {
    setCounter(0);
  };
  const mainStyles = {
    minHeight: '100vh',
    backgroundColor: '#1a1a1a',
    position: 'relative',
    overflow: 'hidden'
  };

  const contentStyles = {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '4rem 2rem',
    textAlign: 'center',
    color: 'white',
    position: 'relative',
    zIndex: 10
  };

  const headingStyles = {
    fontSize: '4.5rem', 
    marginBottom: '1.5rem',
    fontWeight: '800',
    color: '#fff',
    animation: 'smoothSlideIn 2s ease-out',
    textShadow: '0 0 30px rgba(78, 205, 196, 0.6)'
  };

  const nameStyles = {
    color: '#ffd700',
    fontWeight: '900',
    textShadow: '0 0 20px rgba(255, 215, 0, 0.5)',
    animation: 'nameGlow 3s ease-in-out infinite',
    display: 'inline-block'
  };

  const subtitleStyles = {
    fontSize: '1.8rem', 
    marginBottom: '2rem',
    fontWeight: '400',
    color: '#4ecdc4',
    animation: 'fadeInUp 1.5s ease-out 1s both',
    textShadow: '0 0 20px rgba(78, 205, 196, 0.8)'
  };

  const descriptionStyles = {
    fontSize: '1.3rem', 
    lineHeight: '1.8',
    maxWidth: '700px',
    margin: '0 auto 5rem auto',
    opacity: '0.9',
    color: '#e0e0e0',
    animation: 'fadeInUp 1.5s ease-out 1.5s both'
  };

  const skillsContainerStyles = {
    backgroundColor: '#2a2a2a',
    borderRadius: '20px',
    padding: '3rem',
    marginTop: '4rem',
    border: '1px solid #333',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
    animation: 'slideInUp 1.5s ease-out 2s both'
  };

  const skillsGridStyles = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2.5rem',
    marginTop: '3rem'
  };

  const projectsContainerStyles = {
    backgroundColor: '#2a2a2a',
    borderRadius: '20px',
    padding: '3rem',
    marginTop: '4rem',
    border: '1px solid #333',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
    animation: 'slideInUp 1.5s ease-out 3.5s both'
  };

  const projectsGridStyles = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '2rem',
    marginTop: '2rem'
  };

  const projects = [
    {
      title: 'Shoe E-commerce Website',
      description: 'Complete e-commerce website design for shoe brand featuring modern UI, product galleries, and responsive layout. Designed with focus on user experience and conversion optimization.',
      tech: ['Figma', 'UI/UX', 'E-commerce Design'],
      color: '#f24e1e',
      image: '/shoe-ecommerce-design.jpg'
    },
    {
      title: 'Interactive Counter App',
      description: 'Dynamic counter application built with JavaScript featuring smooth animations, increment/decrement functionality, and modern UI design with responsive layout.',
      tech: ['JavaScript', 'HTML', 'CSS'],
      color: '#4ecdc4',
      isCounter: true
    }
  ];

  const skills = [
    { name: 'JavaScript', percentage: 50, color: '#f7df1e', icon: '⚡' },
    { name: 'HTML', percentage: 50, color: '#e34f26', icon: '🌐' },
    { name: 'Tailwind CSS', percentage: 50, color: '#06b6d4', icon: '🎨' },
    { name: 'Next.js', percentage: 50, color: '#ffffff', icon: '⚛️' },
    { name: 'Figma', percentage: 100, color: '#f24e1e', icon: '🎯' }
  ];

  const ProjectCard = ({ project, index }) => {
    const projectCardStyles = {
      background: '#333',
      padding: '1.5rem',
      borderRadius: '15px',
      border: `1px solid ${project.color}40`,
      transition: 'all 0.3s ease',
      cursor: 'pointer',
      animation: `skillSlideIn 1s ease-out ${4 + index * 0.2}s both`
    };

    const projectTitleStyles = {
      fontSize: '1.5rem',
      fontWeight: '700',
      marginBottom: '1rem',
      color: project.color,
      textShadow: `0 0 10px ${project.color}60`
    };

    const projectDescStyles = {
      fontSize: '1rem',
      color: '#e0e0e0',
      marginBottom: '1.5rem',
      lineHeight: '1.6'
    };

    const techStackStyles = {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.5rem'
    };

    const techTagStyles = {
      background: `${project.color}20`,
      color: project.color,
      padding: '0.3rem 0.8rem',
      borderRadius: '15px',
      fontSize: '0.8rem',
      fontWeight: '600',
      border: `1px solid ${project.color}40`
    };

    return (
      <div 
        style={projectCardStyles}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)';
          e.currentTarget.style.boxShadow = `0 20px 40px ${project.color}30`;
          e.currentTarget.style.border = `1px solid ${project.color}80`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0) scale(1)';
          e.currentTarget.style.boxShadow = 'none';
          e.currentTarget.style.border = `1px solid ${project.color}40`;
        }}
      >
        {project.image && (
          <div 
            style={{
              width: '100%',
              height: '200px',
              borderRadius: '10px',
              marginBottom: '1.5rem',
              overflow: 'hidden',
              cursor: 'pointer',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
              position: 'relative',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
            }}
            onClick={() => openModal(project.image)}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05) translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 15px 35px rgba(242, 78, 30, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1) translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
            }}
          >
            <img 
              src={project.image}
              alt={project.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '10px',
                transition: 'transform 0.4s ease'
              }}
            />
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(45deg, rgba(242, 78, 30, 0.1), rgba(255, 107, 107, 0.1))',
              borderRadius: '10px',
              opacity: 0,
              transition: 'opacity 0.3s ease'
            }} />
            <div style={{
              position: 'absolute',
              bottom: '15px',
              right: '15px',
              backgroundColor: 'rgba(0,0,0,0.8)',
              color: 'white',
              padding: '8px 15px',
              borderRadius: '20px',
              fontSize: '0.9rem',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.2)'
            }}>
              🔍 Click to view
            </div>
          </div>
        )}
        
        {project.isCounter && (
          <div style={{
            width: '100%',
            height: '200px',
            borderRadius: '10px',
            marginBottom: '1.5rem',
            background: 'linear-gradient(135deg, #4ecdc4, #44a08d)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 4px 15px rgba(78, 205, 196, 0.3)'
          }}>
            <div style={{
              fontSize: '3rem',
              fontWeight: 'bold',
              marginBottom: '1rem',
              textShadow: '0 2px 10px rgba(0,0,0,0.3)',
              transition: 'all 0.3s ease',
              transform: counter !== 0 ? 'scale(1.1)' : 'scale(1)'
            }}>
              {counter}
            </div>
            
            <div style={{
              display: 'flex',
              gap: '1rem',
              alignItems: 'center'
            }}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  decrementCounter();
                }}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  border: 'none',
                  color: 'white',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  fontSize: '1.5rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = 'rgba(255,255,255,0.3)';
                  e.target.style.transform = 'scale(1.1)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'rgba(255,255,255,0.2)';
                  e.target.style.transform = 'scale(1)';
                }}
              >
                −
              </button>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  resetCounter();
                }}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  border: 'none',
                  color: 'white',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  fontWeight: '600'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = 'rgba(255,255,255,0.3)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'rgba(255,255,255,0.2)';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                Reset
              </button>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  incrementCounter();
                }}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  border: 'none',
                  color: 'white',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  fontSize: '1.5rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = 'rgba(255,255,255,0.3)';
                  e.target.style.transform = 'scale(1.1)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'rgba(255,255,255,0.2)';
                  e.target.style.transform = 'scale(1)';
                }}
              >
                +
              </button>
            </div>
            
            <div style={{
              position: 'absolute',
              top: '15px',
              right: '15px',
              backgroundColor: 'rgba(0,0,0,0.3)',
              color: 'white',
              padding: '5px 10px',
              borderRadius: '15px',
              fontSize: '0.8rem',
              fontWeight: '600'
            }}>
              Live Demo
            </div>
          </div>
        )}
        <h3 style={projectTitleStyles}>{project.title}</h3>
        <p style={projectDescStyles}>{project.description}</p>
        <div style={techStackStyles}>
          {project.tech.map((tech, techIndex) => (
            <span key={techIndex} style={techTagStyles}>{tech}</span>
          ))}
        </div>
      </div>
    );
  };

  const SkillBar = ({ skill, index }) => {
    const skillItemStyles = {
      textAlign: 'left',
      animation: `skillSlideIn 1s ease-out ${3 + index * 0.2}s both`,
      background: '#333',
      padding: '1.5rem',
      borderRadius: '15px',
      border: `1px solid ${skill.color}40`,
      transition: 'all 0.4s ease',
      position: 'relative',
      overflow: 'hidden'
    };

    const skillNameStyles = {
      fontSize: '1.3rem',
      fontWeight: '700',
      marginBottom: '1rem',
      color: skill.color,
      display: 'flex',
      alignItems: 'center',
      gap: '0.8rem',
      textShadow: `0 0 10px ${skill.color}80`
    };

    const progressBarBgStyles = {
      width: '100%',
      height: '12px',
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      borderRadius: '15px',
      overflow: 'hidden',
      position: 'relative',
      boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.3)'
    };

    const progressBarFillStyles = {
      height: '100%',
      background: `linear-gradient(90deg, ${skill.color}, ${skill.color}dd, ${skill.color})`,
      borderRadius: '15px',
      width: `${skill.percentage}%`,
      animation: `fillBar 2.5s ease-out ${3.5 + index * 0.2}s both`,
      position: 'relative',
      boxShadow: `0 0 20px ${skill.color}60`
    };

    const percentageStyles = {
      fontSize: '1.1rem',
      color: skill.color,
      marginTop: '1rem',
      fontWeight: '600',
      textShadow: `0 0 10px ${skill.color}60`
    };

    return (
      <div 
        style={skillItemStyles}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)';
          e.currentTarget.style.boxShadow = `0 20px 40px ${skill.color}30`;
          e.currentTarget.style.border = `1px solid ${skill.color}80`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0) scale(1)';
          e.currentTarget.style.boxShadow = 'none';
          e.currentTarget.style.border = `1px{skill.color}40`;
        }}
      >
        <div style={skillNameStyles}>
          <span style={{ fontSize: '1.5rem' }}>{skill.icon}</span>
          {skill.name}
        </div>
        <div style={progressBarBgStyles}>
          <div style={progressBarFillStyles}></div>
        </div>
        <div style={percentageStyles}>{skill.percentage}%</div>
      </div>
    );
  };

  return (
    <>
      <style>{`
        @keyframes smoothSlideIn {
          0% { opacity: 0; transform: translateY(-30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes nameGlow {
          0%, 100% { 
            text-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
            transform: scale(1);
          }
          50% { 
            text-shadow: 0 0 30px rgba(255, 215, 0, 0.8);
            transform: scale(1.02);
          }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes skillSlideIn {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fillBar {
          from { width: 0%; }
          to { width: var(--target-width); }
        }
      `}</style>
      <main style={mainStyles}>
        <div style={{ position: 'relative', zIndex: 10 }}>
          <Navbar currentPage="home" />
          <div style={contentStyles}>
            <h1 style={headingStyles}>
              Hey 👋, I'm <span style={nameStyles}>Sanskar Ashan</span>
            </h1>
            
            <div style={{
              fontSize: '1.4rem',
              fontWeight: '500',
              marginBottom: '1rem',
              color: '#4ecdc4',
              animation: 'fadeInUp 1.5s ease-out 0.8s both'
            }}>
              Frontend Developer & UI/UX Designer
            </div>
            
            <p style={subtitleStyles}>
              Currently Learning B.Voc in AI & ML
            </p>
            
            <p style={descriptionStyles}>
              Passionate about creating beautiful user interfaces and seamless user experiences. 
              Combining design thinking with modern development technologies to build innovative digital solutions.
            </p>

            <div style={skillsContainerStyles}>
              <h2 style={{
                fontSize: '2.5rem',
                fontWeight: '700',
                marginBottom: '2rem',
                color: '#4ecdc4',
                textShadow: '0 0 30px rgba(78, 205, 196, 0.5)'
              }}>
                🚀 My Skills
              </h2>
              <div style={skillsGridStyles}>
                {skills.map((skill, index) => (
                  <SkillBar key={skill.name} skill={skill} index={index} />
                ))}
              </div>
            </div>

            <div style={projectsContainerStyles}>
              <h2 style={{
                fontSize: '2.5rem',
                fontWeight: '700',
                marginBottom: '3rem',
                color: '#fff',
                textAlign: 'center',
                textShadow: '0 0 20px rgba(255, 255, 255, 0.5)'
              }}>
                💼 My Projects
              </h2>
              <div style={projectsGridStyles}>
                {projects.map((project, index) => (
                  <ProjectCard key={project.title} project={project} index={index} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      
      {/* Modal for full image view with amazing animations */}
      {showModal && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.95)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            cursor: 'pointer',
            animation: 'modalFadeIn 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            backdropFilter: 'blur(10px)'
          }}
          onClick={closeModal}
        >
          <div style={{
            position: 'relative',
            maxWidth: '95%',
            maxHeight: '95%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'modalSlideIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)'
          }}>
            <img 
              src={modalImage}
              alt="Project Preview"
              style={{
                maxWidth: '100%',
                maxHeight: '100%',
                objectFit: 'contain',
                borderRadius: '15px',
                boxShadow: '0 25px 80px rgba(0, 0, 0, 0.8)',
                border: '2px solid rgba(255, 255, 255, 0.1)',
                animation: 'imageZoom 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)'
              }}
              onClick={(e) => e.stopPropagation()}
            />
            <button
              style={{
                position: 'absolute',
                top: '-50px',
                right: '0',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                border: '2px solid rgba(255, 255, 255, 0.2)',
                color: 'white',
                fontSize: '1.5rem',
                cursor: 'pointer',
                padding: '12px',
                borderRadius: '50%',
                width: '50px',
                height: '50px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)',
                animation: 'buttonBounce 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) 0.2s both'
              }}
              onClick={closeModal}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
                e.target.style.transform = 'scale(1.1) rotate(90deg)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                e.target.style.transform = 'scale(1) rotate(0deg)';
              }}
            >
              ✕
            </button>
            
            {/* Decorative elements */}
            <div style={{
              position: 'absolute',
              top: '-20px',
              left: '-20px',
              width: '40px',
              height: '40px',
              border: '2px solid #f24e1e',
              borderRadius: '50%',
              animation: 'pulse 2s infinite'
            }} />
            <div style={{
              position: 'absolute',
              bottom: '-15px',
              right: '-15px',
              width: '30px',
              height: '30px',
              border: '2px solid #ff6b6b',
              borderRadius: '50%',
              animation: 'pulse 2s infinite 0.5s'
            }} />
          </div>
        </div>
      )}
      
      <style jsx>{`
        @keyframes modalFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes modalSlideIn {
          from { 
            opacity: 0; 
            transform: scale(0.8) translateY(50px); 
          }
          to { 
            opacity: 1; 
            transform: scale(1) translateY(0); 
          }
        }
        @keyframes imageZoom {
          from { 
            transform: scale(0.5) rotate(-5deg); 
            opacity: 0;
          }
          to { 
            transform: scale(1) rotate(0deg); 
            opacity: 1;
          }
        }
        @keyframes buttonBounce {
          from { 
            opacity: 0; 
            transform: scale(0) rotate(180deg); 
          }
          to { 
            opacity: 1; 
            transform: scale(1) rotate(0deg); 
          }
        }
        @keyframes pulse {
          0%, 100% { 
            transform: scale(1); 
            opacity: 0.7; 
          }
          50% { 
            transform: scale(1.2); 
            opacity: 1; 
          }
        }
      `}</style>
    </>
  )
}