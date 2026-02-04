'use client'
import Navbar from './Navbar'
import { useState } from 'react'

export default function Home() {
  const [showModal, setShowModal] = useState(false);
  const [modalImage, setModalImage] = useState('');

  const openModal = (imageSrc) => {
    setModalImage(imageSrc);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalImage('');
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
    padding: 'clamp(2rem, 5vw, 4rem) clamp(0.5rem, 2vw, 1rem)',
    textAlign: 'center',
    color: 'white',
    position: 'relative',
    zIndex: 10,
    overflow: 'hidden'
  };

  const headingStyles = {
    fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
    marginBottom: '1.5rem',
    fontWeight: '800',
    color: '#fff',
    textShadow: '0 0 30px rgba(78, 205, 196, 0.6)',
    lineHeight: '1.2'
  };

  const nameStyles = {
    color: '#ffd700',
    fontWeight: '900',
    textShadow: '0 0 20px rgba(255, 215, 0, 0.5)',
    display: 'inline-block'
  };

  const subtitleStyles = {
    fontSize: 'clamp(1.2rem, 4vw, 1.8rem)',
    marginBottom: '2rem',
    fontWeight: '400',
    color: '#4ecdc4',
    textShadow: '0 0 20px rgba(78, 205, 196, 0.8)'
  };

  const descriptionStyles = {
    fontSize: 'clamp(1rem, 3vw, 1.3rem)',
    lineHeight: '1.8',
    maxWidth: '700px',
    margin: '0 auto 5rem auto',
    opacity: '0.9',
    color: '#e0e0e0'
  };

  const skillsContainerStyles = {
    backgroundColor: '#2a2a2a',
    borderRadius: '20px',
    padding: 'clamp(1.5rem, 5vw, 3rem)',
    marginTop: '4rem',
    border: '1px solid #333',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)'
  };

  const skillsGridStyles = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: 'clamp(1rem, 3vw, 2.5rem)',
    marginTop: '3rem'
  };

  const skills = [
    {
      name: 'JavaScript',
      percentage: 50,
      color: '#f7df1e',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z" />
        </svg>
      )
    },
    {
      name: 'HTML',
      percentage: 50,
      color: '#e34f26',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z" />
        </svg>
      )
    },
    {
      name: 'CSS',
      percentage: 45,
      color: '#1572b6',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z" />
        </svg>
      )
    },
    {
      name: 'Next.js',
      percentage: 40,
      color: '#ffffff',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M11.5725 0c-.1763 0-.3098.0013-.3584.0067-.0516.0053-.2159.021-.3636.0328-3.4088.3073-6.6017 2.1463-8.624 4.9728C1.1004 6.584.3802 8.3666.1082 10.255c-.0962.659-.108.8537-.108 1.7474s.012 1.0884.108 1.7476c.652 4.506 3.8591 8.2919 8.2087 9.6945.7789.2511 1.6.4223 2.5337.5255.3636.04 1.9354.04 2.299 0 1.6117-.1783 2.9772-.577 4.3237-1.2643.2065-.1056.2464-.1337.2183-.1573-.0188-.0139-.8987-1.1938-1.9543-2.62l-1.919-2.592-2.4047-3.5583c-1.3231-1.9564-2.4117-3.556-2.4211-3.556-.0094-.0026-.0187 1.5787-.0235 3.509-.0067 3.3802-.0093 3.5162-.0516 3.596-.061.115-.108.1618-.2064.2134-.075.0374-.1408.0445-.5429.0445h-.4570l-.0803-.0516c-.0516-.0336-.0939-.0822-.1188-.1297l-.0257-.0650.0094-4.6901L7.2725 2.8139c.0067-.1041.0204-.1433.0516-.1956.0429-.0718.1296-.1199.22-.1199.0665 0 .4570.0026.8733.0064.6570.0053.7947.0067.8220.0313.0201.018.0618.0491.0939.0768.0321.0286.1296.1675.2160.3163.0745.1297.9558 1.4999 1.9611 3.0417 1.0053 1.5418 4.4317 6.7240 7.6157 11.5168l5.7829 8.7145.1080-.0728c.9721-.6474 1.9304-1.4422 2.7534-2.2803 1.6497-1.6858 2.5014-3.6001 2.9777-6.6593.0962-.659.108-.8537.108-1.7474s-.012-1.0884-.108-1.7476C22.8982 6.5498 19.6711 2.7639 15.3215 1.3613 14.5426 1.1102 13.7237.9390 12.7900.8358 12.4264.7958 11.9724.7958 11.5725 0z" />
        </svg>
      )
    },
    {
      name: 'Figma',
      percentage: 100,
      color: '#f24e1e',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.019 3.019 3.019h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49 4.49 2.014 4.49 4.49-2.014 4.49-4.392 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019 3.019-1.355 3.019-3.019-1.355-3.019-3.019-3.019z" />
        </svg>
      )
    }
  ];

  const SkillBar = ({ skill, index }) => {
    const skillItemStyles = {
      textAlign: 'left',
      animation: `skillSlideIn 0.6s ease-out ${1.5 + index * 0.1}s both`,
      background: '#333',
      padding: 'clamp(1rem, 3vw, 1.5rem)',
      borderRadius: '15px',
      border: `1px solid ${skill.color}40`,
      transition: 'all 0.4s ease',
      position: 'relative',
      overflow: 'hidden'
    };

    const skillNameStyles = {
      fontSize: 'clamp(1rem, 3vw, 1.3rem)',
      fontWeight: '700',
      marginBottom: '1rem',
      color: skill.color,
      display: 'flex',
      alignItems: 'center',
      gap: 'clamp(0.5rem, 2vw, 0.8rem)',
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
      animation: `fillBar 1.5s ease-out ${1.8 + index * 0.1}s both`,
      position: 'relative',
      boxShadow: `0 0 20px ${skill.color}60`
    };

    const percentageStyles = {
      fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)',
      color: skill.color,
      marginTop: '1rem',
      fontWeight: '600',
      textShadow: `0 0 10px ${skill.color}60`
    };

    return (
      <div
        style={skillItemStyles}
        className="skill-item"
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
          <span style={{ fontSize: '1.5rem', color: skill.color }}>
            {typeof skill.icon === 'string' ? skill.icon : skill.icon}
          </span>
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
        
        /* Responsive Design */
        @media (max-width: 768px) {
          .content-padding {
            padding: 2rem 0.75rem !important;
          }
          .skills-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          .project-grid {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
          .heading-mobile {
            font-size: clamp(2rem, 7vw, 2.8rem) !important;
            line-height: 1.1 !important;
            margin-bottom: 1rem !important;
          }
          .subtitle-mobile {
            font-size: clamp(1rem, 3.5vw, 1.4rem) !important;
            margin-bottom: 1.5rem !important;
          }
          .description-mobile {
            font-size: clamp(0.9rem, 2.5vw, 1.1rem) !important;
            margin-bottom: 3rem !important;
            padding: 0 0.5rem;
          }
          .skills-container {
            margin-top: 2rem !important;
          }
          .project-section {
            margin-top: 2rem !important;
          }
        }
        
        @media (max-width: 480px) {
          .content-padding {
            padding: 1.5rem 0.5rem !important;
          }
          .skills-container {
            padding: 1.5rem !important;
            border-radius: 15px !important;
            margin-top: 1.5rem !important;
          }
          .skill-item {
            padding: 1rem !important;
            border-radius: 12px !important;
          }
          .project-card {
            height: 220px !important;
            border-radius: 15px !important;
          }
          .project-card h3 {
            font-size: clamp(1rem, 4vw, 1.3rem) !important;
            margin-bottom: 0.5rem !important;
          }
          .project-card p {
            font-size: clamp(0.8rem, 2.5vw, 0.9rem) !important;
            line-height: 1.4 !important;
            margin-bottom: 0.8rem !important;
          }
          .project-button {
            padding: 0.4rem 1rem !important;
            font-size: 0.8rem !important;
          }
          .modal-content {
            max-width: 95% !important;
            max-height: 85% !important;
            padding: 0.5rem !important;
          }
          .heading-mobile {
            font-size: clamp(1.8rem, 6vw, 2.2rem) !important;
            margin-bottom: 0.8rem !important;
          }
          .subtitle-mobile {
            font-size: clamp(0.9rem, 3vw, 1.1rem) !important;
            margin-bottom: 1rem !important;
          }
          .description-mobile {
            font-size: clamp(0.85rem, 2.2vw, 0.95rem) !important;
            margin-bottom: 2rem !important;
            line-height: 1.6 !important;
          }
        }
        
        @media (max-width: 360px) {
          .content-padding {
            padding: 1rem 0.25rem !important;
          }
          .heading-mobile {
            font-size: 1.6rem !important;
            word-break: break-word;
          }
          .skills-container, .project-section {
            margin-left: 0.25rem !important;
            margin-right: 0.25rem !important;
          }
        }
      `}</style>
      <main style={mainStyles}>
        <div style={{ position: 'relative', zIndex: 10 }}>
          <Navbar currentPage="home" />
          <div style={contentStyles} className="content-padding">
            <h1 style={headingStyles} className="heading-mobile">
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

            <p style={subtitleStyles} className="subtitle-mobile">
              Currently Learning B.Voc in AI & ML
            </p>

            <p style={descriptionStyles} className="description-mobile">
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
              <div style={skillsGridStyles} className="skills-grid">
                {skills.map((skill, index) => (
                  <SkillBar key={skill.name} skill={skill} index={index} />
                ))}
              </div>
            </div>

            <div style={skillsContainerStyles}>
              <h2 style={{
                fontSize: 'clamp(1.8rem, 5vw, 2.5rem)',
                fontWeight: '700',
                marginBottom: '3rem',
                color: '#fff',
                textAlign: 'center',
                textShadow: '0 0 20px rgba(255, 255, 255, 0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 'clamp(0.5rem, 2vw, 1rem)',
                flexWrap: 'wrap'
              }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="rgba(255,255,255,0.1)" />
                  <path d="M5 3V7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M19 17V21" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M3 5H7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M17 19H21" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                My Projects
              </h2>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 'clamp(1rem, 3vw, 2rem)',
                marginTop: '2rem'
              }} className="project-grid">
                {/* Project Card 1 */}
                <div style={{
                  height: 'clamp(250px, 40vw, 300px)',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  position: 'relative',
                  backgroundImage: 'url(/image.png)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  border: '2px solid #333',
                  transition: 'all 0.3s ease',
                  animation: 'skillSlideIn 0.6s ease-out 2s both'
                }}
                className="project-card"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)';
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(242, 78, 30, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {/* Dark overlay */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(135deg, rgba(0,0,0,0.8), rgba(0,0,0,0.5))',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: 'clamp(1rem, 4vw, 2rem)',
                    textAlign: 'center'
                  }}>
                    <h3 style={{
                      fontSize: 'clamp(1.2rem, 4vw, 1.8rem)',
                      fontWeight: '700',
                      color: '#fff',
                      marginBottom: '1rem',
                      textShadow: '2px 2px 4px rgba(0,0,0,0.8)'
                    }}
                    className="project-card"
                    >
                      Creative Design Project
                    </h3>
                    <p style={{
                      fontSize: 'clamp(0.9rem, 2.5vw, 1rem)',
                      color: 'rgba(255,255,255,0.9)',
                      lineHeight: '1.6',
                      textShadow: '1px 1px 2px rgba(0,0,0,0.8)',
                      marginBottom: '1rem'
                    }}>
                      Professional image design showcasing creative skills and attention to detail with modern visual aesthetics
                    </p>
                    <div
                      style={{
                        padding: 'clamp(0.4rem 1rem, 2vw, 0.5rem 1.5rem)',
                        backgroundColor: 'rgba(242, 78, 30, 0.8)',
                        borderRadius: '25px',
                        fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                        fontWeight: '600',
                        color: 'white',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        border: '2px solid rgba(242, 78, 30, 0.5)'
                      }}
                      className="project-button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openModal('/image.png');
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.backgroundColor = 'rgba(242, 78, 30, 1)';
                        e.target.style.transform = 'scale(1.05)';
                        e.target.style.boxShadow = '0 5px 15px rgba(242, 78, 30, 0.4)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.backgroundColor = 'rgba(242, 78, 30, 0.8)';
                        e.target.style.transform = 'scale(1)';
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      Visual Design
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Modal for full image view */}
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
          }} className="modal-content">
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
          </div>
        </div>
      )}
    </>
  )
}