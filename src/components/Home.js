'use client'
import { useState, useEffect } from 'react'

export default function Home() {
  const [showModal, setShowModal] = useState(false);
  const [modalImage, setModalImage] = useState('');
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateCursorPosition = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    document.addEventListener('mousemove', updateCursorPosition);
    
    // Add hover listeners to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, [role="button"], .skill-item, .project-card');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      document.removeEventListener('mousemove', updateCursorPosition);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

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
    background: '#1a1a2e',
    position: 'relative',
    overflow: 'hidden',
    width: '100%',
    maxWidth: '100vw'
  };

  const backgroundAnimationStyles = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: `
      radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.15) 0%, transparent 50%),
      radial-gradient(circle at 40% 40%, rgba(120, 219, 226, 0.1) 0%, transparent 50%)
    `,
    animation: 'backgroundFloat 20s ease-in-out infinite',
    zIndex: 1
  };

  const contentStyles = {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: 'clamp(7rem, 10vw, 9rem) clamp(0.5rem, 2vw, 1rem) clamp(2rem, 5vw, 4rem)',
    textAlign: 'center',
    color: 'white',
    position: 'relative',
    zIndex: 10,
    overflow: 'hidden',
    width: '100%',
    boxSizing: 'border-box'
  };

  const headingStyles = {
    fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
    marginBottom: '1.5rem',
    fontWeight: '800',
    color: '#fff',
    textShadow: '0 0 30px rgba(100, 255, 218, 0.6)',
    lineHeight: '1.2'
  };

  const nameStyles = {
    color: '#4ecdc4',
    fontWeight: '900',
    display: 'inline-block'
  };

  const subtitleStyles = {
    fontSize: 'clamp(1.2rem, 4vw, 1.8rem)',
    marginBottom: '2rem',
    fontWeight: '400',
    color: '#e2e8f0',
    textShadow: '0 0 20px rgba(226, 232, 240, 0.3)'
  };

  const descriptionStyles = {
    fontSize: 'clamp(1rem, 3vw, 1.3rem)',
    lineHeight: '1.8',
    maxWidth: '700px',
    margin: '0 auto 5rem auto',
    opacity: '0.9',
    color: '#94a3b8'
  };

  const skillsContainerStyles = {
    background: 'rgba(30, 41, 59, 0.8)',
    borderRadius: '20px',
    padding: 'clamp(1.5rem, 5vw, 3rem)',
    marginTop: '4rem',
    border: '1px solid rgba(100, 255, 218, 0.3)',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
    backdropFilter: 'blur(10px)',
    position: 'relative'
  };

  const skillsBackgroundAnimationStyles = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: `
      radial-gradient(circle at 10% 20%, rgba(100, 255, 218, 0.05) 0%, transparent 50%),
      radial-gradient(circle at 90% 80%, rgba(255, 107, 107, 0.03) 0%, transparent 50%)
    `,
    animation: 'skillsFloat 15s ease-in-out infinite',
    zIndex: 1,
    borderRadius: '25px'
  };

  const skillsGridStyles = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: 'clamp(1.5rem, 3vw, 2rem)',
    marginTop: '3rem',
    alignItems: 'stretch'
  };

  const skills = [
    {
      name: 'JavaScript',
      percentage: 65,
      color: '#f7df1e',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="#f7df1e" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z" />
        </svg>
      )
    },
    {
      name: 'HTML',
      percentage: 70,
      color: '#e34f26',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="#e34f26" xmlns="http://www.w3.org/2000/svg">
          <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z" />
        </svg>
      )
    },
    {
      name: 'CSS',
      percentage: 60,
      color: '#1572b6',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="#1572b6" xmlns="http://www.w3.org/2000/svg">
          <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z" />
        </svg>
      )
    },
    {
      name: 'Next.js',
      percentage: 30,
      color: '#ffffff',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="#ffffff" xmlns="http://www.w3.org/2000/svg">
          <path d="M11.5725 0c-.1763 0-.3098.0013-.3584.0067-.0516.0053-.2159.021-.3636.0328-3.4088.3073-6.6017 2.1463-8.624 4.9728C1.1004 6.584.3802 8.3666.1082 10.255c-.0962.659-.108.8537-.108 1.7474s.012 1.0884.108 1.7476c.652 4.506 3.8591 8.2919 8.2087 9.6945.7789.2511 1.6.4223 2.5337.5255.3636.04 1.9354.04 2.299 0 1.6117-.1783 2.9772-.577 4.3237-1.2643.2065-.1056.2464-.1337.2183-.1573-.0188-.0139-.8987-1.1938-1.9543-2.62l-1.919-2.592-2.4047-3.5583c-1.3231-1.9564-2.4117-3.556-2.4211-3.556-.0094-.0026-.0187 1.5787-.0235 3.509-.0067 3.3802-.0093 3.5162-.0516 3.596-.061.115-.108.1618-.2064.2134-.075.0374-.1408.0445-.5429.0445h-.4570l-.0803-.0516c-.0516-.0336-.0939-.0822-.1188-.1297l-.0257-.0650.0094-4.6901L7.2725 2.8139c.0067-.1041.0204-.1433.0516-.1956.0429-.0718.1296-.1199.22-.1199.0665 0 .4570.0026.8733.0064.6570.0053.7947.0067.8220.0313.0201.018.0618.0491.0939.0768.0321.0286.1296.1675.2160.3163.0745.1297.9558 1.4999 1.9611 3.0417 1.0053 1.5418 4.4317 6.7240 7.6157 11.5168l5.7829 8.7145.1080-.0728c.9721-.6474 1.9304-1.4422 2.7534-2.2803 1.6497-1.6858 2.5014-3.6001 2.9777-6.6593.0962-.659.108-.8537.108-1.7474s-.012-1.0884-.108-1.7476C22.8982 6.5498 19.6711 2.7639 15.3215 1.3613 14.5426 1.1102 13.7237.9390 12.7900.8358 12.4264.7958 11.9724.7958 11.5725 0z" />
        </svg>
      )
    },
    {
      name: 'WordPress',
      percentage: 80,
      color: '#21759b',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="#21759b" xmlns="http://www.w3.org/2000/svg">
          <path d="M21.469 6.825c.84 1.537 1.318 3.3 1.318 5.175 0 3.979-2.156 7.456-5.363 9.325l3.295-9.527c.615-1.54.82-2.771.82-3.864 0-.405-.026-.78-.07-1.11m-7.981.105c.647-.03 1.232-.105 1.232-.105.582-.075.514-.93-.067-.899 0 0-1.755.135-2.88.135-1.064 0-2.85-.135-2.85-.135-.584-.03-.661.854-.075.899 0 0 .584.075 1.195.105l1.777 4.877-2.496 7.51-4.156-12.387c.649-.03 1.234-.105 1.234-.105.583-.075.516-.93-.065-.899 0 0-1.746.135-2.88.135-.2 0-.438-.008-.69-.015C4.911 2.015 8.235 0 12.015 0c2.809 0 5.365 1.072 7.286 2.833-.046-.003-.091-.009-.141-.009-1.06 0-1.812.923-1.812 1.914 0 .89.513 1.643 1.06 2.531.411.72.89 1.643.89 2.977 0 .915-.354 1.994-.821 3.479l-1.075 3.585-3.9-11.61.001.014zM12.015 24C5.8 24 .749 18.665.749 12.015c0-2.49.758-4.8 2.05-6.711L9.071 20.83c.9.26 1.888.415 2.944.415.732 0 1.433-.087 2.103-.252.02-.013.033-.034.052-.047L12.015 24zm7.09-6.224c1.328-2.204 2.083-4.806 2.083-7.761 0-1.025-.105-2.021-.302-2.971l-1.215 3.5c-.33.825-.825 2.175-1.566 4.232z"/>
        </svg>
      )
    },
    {
      name: 'Figma',
      percentage: 90,
      color: '#f24e1e',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491z" fill="#f24e1e"/>
          <path d="M12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51z" fill="#ff7262"/>
          <path d="M12.735 8.981H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981z" fill="#1abcfe"/>
          <path d="M8.148 1.471c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.019 3.019 3.019h3.117V1.471H8.148z" fill="#0acf83"/>
          <path d="M12.735 16.49H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98z" fill="#0acf83"/>
          <path d="M8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148z" fill="#a259ff"/>
          <path d="M8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539z" fill="#0acf83"/>
          <path d="M8.148 16.49a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148z" fill="#a259ff"/>
          <path d="M15.754 8.981h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49 4.49 2.014 4.49 4.49-2.014 4.49-4.392 4.49z" fill="#f24e1e"/>
          <path d="M15.657 1.472c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019 3.019-1.355 3.019-3.019-1.355-3.019-3.019-3.019z" fill="#ff7262"/>
        </svg>
      )
    }
  ];

  const SkillBar = ({ skill, index }) => {
    const skillItemStyles = {
      textAlign: 'left',
      background: 'rgba(30, 41, 59, 0.6)',
      padding: '1.5rem',
      borderRadius: '15px',
      border: `1px solid ${skill.color}`,
      transition: 'all 0.3s ease',
      position: 'relative',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      minHeight: '160px'
    };

    const skillNameStyles = {
      fontSize: 'clamp(1.1rem, 3vw, 1.4rem)',
      fontWeight: '700',
      marginBottom: '0.5rem',
      color: skill.color,
      display: 'flex',
      alignItems: 'center',
      gap: 'clamp(0.6rem, 2vw, 0.8rem)',
      textShadow: `0 0 10px ${skill.color}80`,
      minHeight: '2rem'
    };

    const progressBarBgStyles = {
      width: '100%',
      height: '14px',
      backgroundColor: 'transparent',
      borderRadius: '20px',
      overflow: 'hidden',
      position: 'relative',
      marginBottom: '0.5rem'
    };

    const progressBarFillStyles = {
      height: '100%',
      background: skill.color,
      borderRadius: '20px',
      width: `${skill.percentage}%`,
      transition: 'all 0.3s ease',
      border: `1px solid ${skill.color}`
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
          e.currentTarget.style.transform = 'translateY(-5px)';
          e.currentTarget.style.boxShadow = `0 10px 25px rgba(0, 0, 0, 0.3)`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
        }}
      >
        <div style={{
          fontSize: 'clamp(1.1rem, 3vw, 1.4rem)',
          fontWeight: '700',
          marginBottom: '1.2rem',
          color: skill.color,
          display: 'flex',
          alignItems: 'center',
          gap: '0.8rem',
          height: '2.5rem'
        }}>
          <span style={{ 
            fontSize: '1.5rem', 
            color: skill.color,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '32px',
            height: '32px'
          }}>
            {skill.icon}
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
      {/* Custom Cursor */}
      <div 
        className={`custom-cursor ${isHovering ? 'hover' : ''}`}
        style={{
          left: cursorPosition.x - 10,
          top: cursorPosition.y - 10,
          position: 'fixed',
          width: '20px',
          height: '20px',
          background: isHovering 
            ? 'linear-gradient(45deg, #ff6b6b, #4ecdc4)' 
            : 'linear-gradient(45deg, #4ecdc4, #45b7d1)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          transform: isHovering ? 'scale(1.5)' : 'scale(1)',
          transition: 'transform 0.2s ease',
          mixBlendMode: 'difference'
        }}
      />
      
      <style>{`
        * {
          cursor: none !important;
        }
        
  return (
    <>
      {/* Custom Cursor */}
      <div 
        style={{
          left: cursorPosition.x - 10,
          top: cursorPosition.y - 10,
          position: 'fixed',
          width: '20px',
          height: '20px',
          background: isHovering 
            ? 'linear-gradient(45deg, #ff6b6b, #4ecdc4)' 
            : 'linear-gradient(45deg, #4ecdc4, #45b7d1)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          transform: isHovering ? 'scale(1.5)' : 'scale(1)',
          transition: 'transform 0.2s ease',
          mixBlendMode: 'difference',
          display: typeof window !== 'undefined' && window.innerWidth > 480 ? 'block' : 'none'
        }}
      />
      `}</style>
      <style>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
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
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes skillSlideIn {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes fillBar {
          from { width: 0%; }
          to { width: var(--target-width); }
        }
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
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
        @keyframes pulse {
          0%, 100% { 
            box-shadow: 0 0 20px rgba(100, 255, 218, 0.3);
          }
          50% { 
            box-shadow: 0 0 40px rgba(100, 255, 218, 0.6);
          }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes backgroundFloat {
          0%, 100% { 
            transform: translateX(0px) translateY(0px) scale(1);
            opacity: 1;
          }
          33% { 
            transform: translateX(30px) translateY(-30px) scale(1.1);
            opacity: 0.8;
          }
          66% { 
            transform: translateX(-20px) translateY(20px) scale(0.9);
            opacity: 0.6;
          }
        }
        @keyframes skillsFloat {
          0%, 100% { 
            transform: translateX(0px) translateY(0px);
            opacity: 0.7;
          }
          50% { 
            transform: translateX(20px) translateY(-20px);
            opacity: 1;
          }
        }
        @keyframes progressGlow {
          0%, 100% { 
            box-shadow: 0 0 20px var(--skill-color, #64ffda);
          }
          50% { 
            box-shadow: 0 0 30px var(--skill-color, #64ffda), 0 0 40px var(--skill-color, #64ffda);
          }
        }
        
        /* Enhanced Responsive Design */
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
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
            text-align: center;
          }
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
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
          .about-grid {
            gap: 1.5rem !important;
          }
          .contact-grid {
            gap: 1rem !important;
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
          .nav-links {
            gap: 0.5rem !important;
          }
          .nav-links a {
            font-size: 0.8rem !important;
            padding: 0.3rem 0.6rem !important;
          }
        }
        
        @media (max-width: 768px) {
          .nav-links {
            display: none !important;
          }
          .mobile-menu-button {
            display: flex !important;
          }
          .mobile-menu {
            display: block !important;
          }
        }
      `}</style>
      
      {/* Navigation Bar */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        background: 'rgba(15, 15, 35, 0.95)',
        backdropFilter: 'blur(10px)',
        zIndex: 1000,
        padding: 'clamp(0.8rem, 2vw, 1.2rem) clamp(1rem, 3vw, 2rem)',
        borderBottom: '1px solid rgba(100, 255, 218, 0.3)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          {/* Brand/Logo */}
          <div style={{
            fontSize: 'clamp(1.2rem, 4vw, 1.8rem)',
            fontWeight: '800',
            color: '#4ecdc4',
            letterSpacing: '1px'
          }}>
            Sanskar Ashan
          </div>

          {/* Desktop Navigation Links */}
          <div style={{
            display: 'flex',
            gap: 'clamp(1rem, 3vw, 2rem)',
            alignItems: 'center'
          }} className="nav-links">
            {[
              { name: 'Home', href: '#home' },
              { name: 'Skills', href: '#skills' },
              { name: 'Projects', href: '#projects' },
              { name: 'About', href: '#about' },
              { name: 'Contact', href: '#contact' }
            ].map((link) => (
              <a
                key={link.name}
                href={link.href}
                style={{
                  color: '#e2e8f0',
                  textDecoration: 'none',
                  fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                  fontWeight: '500',
                  padding: 'clamp(0.4rem, 1vw, 0.6rem) clamp(0.8rem, 2vw, 1.2rem)',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = '#4ecdc4';
                  e.target.style.backgroundColor = 'rgba(78, 205, 196, 0.15)';
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 5px 15px rgba(78, 205, 196, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = '#e2e8f0';
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.querySelector(link.href);
                  if (target) {
                    const navbarHeight = 100; // Increased navbar height
                    const targetPosition = target.offsetTop - navbarHeight;
                    window.scrollTo({
                      top: targetPosition,
                      behavior: 'smooth'
                    });
                  }
                }}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            style={{
              display: 'none',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              width: '40px',
              height: '40px',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '8px',
              transition: 'all 0.3s ease'
            }}
            className="mobile-menu-button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = 'rgba(78, 205, 196, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
            }}
          >
            <div style={{
              width: '24px',
              height: '2px',
              backgroundColor: '#4ecdc4',
              margin: '3px 0',
              transition: 'all 0.3s ease',
              transform: isMobileMenuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none'
            }}></div>
            <div style={{
              width: '24px',
              height: '2px',
              backgroundColor: '#4ecdc4',
              margin: '3px 0',
              transition: 'all 0.3s ease',
              opacity: isMobileMenuOpen ? '0' : '1'
            }}></div>
            <div style={{
              width: '24px',
              height: '2px',
              backgroundColor: '#4ecdc4',
              margin: '3px 0',
              transition: 'all 0.3s ease',
              transform: isMobileMenuOpen ? 'rotate(-45deg) translate(7px, -6px)' : 'none'
            }}></div>
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <div style={{
          display: 'none',
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'rgba(15, 15, 35, 0.98)',
          backdropFilter: 'blur(15px)',
          borderBottom: '1px solid rgba(100, 255, 218, 0.3)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(-100%)',
          opacity: isMobileMenuOpen ? 1 : 0,
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          pointerEvents: isMobileMenuOpen ? 'auto' : 'none'
        }} className="mobile-menu">
          <div style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '1rem 2rem 2rem'
          }}>
            {[
              { name: 'Home', href: '#home', icon: '🏠' },
              { name: 'Skills', href: '#skills', icon: '⚡' },
              { name: 'Projects', href: '#projects', icon: '🚀' },
              { name: 'About', href: '#about', icon: '👨‍💻' },
              { name: 'Contact', href: '#contact', icon: '📧' }
            ].map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  color: '#e2e8f0',
                  textDecoration: 'none',
                  fontSize: '1.1rem',
                  fontWeight: '500',
                  padding: '1rem 1.5rem',
                  borderRadius: '12px',
                  margin: '0.5rem 0',
                  transition: 'all 0.3s ease',
                  background: 'rgba(30, 41, 59, 0.3)',
                  border: '1px solid rgba(100, 255, 218, 0.1)',
                  animation: isMobileMenuOpen ? `slideInUp 0.4s ease-out ${index * 0.1}s both` : 'none'
                }}
                onClick={(e) => {
                  e.preventDefault();
                  setIsMobileMenuOpen(false);
                  setTimeout(() => {
                    const target = document.querySelector(link.href);
                    if (target) {
                      const navbarHeight = 100; // Increased navbar height
                      const targetPosition = target.offsetTop - navbarHeight;
                      window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                      });
                    }
                  }, 300);
                }}
                onTouchStart={(e) => {
                  e.target.style.backgroundColor = 'rgba(78, 205, 196, 0.15)';
                  e.target.style.transform = 'scale(0.98)';
                }}
                onTouchEnd={(e) => {
                  e.target.style.backgroundColor = 'rgba(30, 41, 59, 0.3)';
                  e.target.style.transform = 'scale(1)';
                }}
              >
                <span style={{ fontSize: '1.5rem' }}>{link.icon}</span>
                <span>{link.name}</span>
              </a>
            ))}
          </div>
        </div>
      </nav>

      <main style={mainStyles} className="main-content">
        <div style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '100vw' }}>
          <div id="home" style={{
            ...contentStyles,
            scrollMarginTop: '120px'
          }} className="content-padding">
            <h1 style={headingStyles} className="heading-mobile">
              Hey 👋, I'm <span style={nameStyles}>Sanskar Ashan</span>
            </h1>

            <div style={{
              fontSize: '1.4rem',
              fontWeight: '500',
              marginBottom: '1rem',
              color: '#4ecdc4',
              animation: 'fadeInUp 1.5s ease-out 0.8s both'
            }} className="subtitle-mobile">
              Frontend Developer & UI/UX Designer
            </div>

            <p style={subtitleStyles} className="subtitle-mobile">
              Currently Learning B.Voc in AI & ML
            </p>

            <p style={descriptionStyles} className="description-mobile">
              Passionate about creating beautiful user interfaces and seamless user experiences.
              Combining design thinking with modern development technologies to build innovative digital solutions.
            </p>

            <div id="skills" style={{
              ...skillsContainerStyles,
              scrollMarginTop: '120px'
            }} className="skills-container">
              <div style={{ position: 'relative', zIndex: 2 }}>
                <h2 style={{
                  fontSize: '2.5rem',
                  fontWeight: '700',
                  marginBottom: '2rem',
                  color: '#4ecdc4',
                  textAlign: 'center',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '1rem'
                }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L15.09 8.26L22 9L16 14.74L17.18 21.02L12 18.77L6.82 21.02L8 14.74L2 9L8.91 8.26L12 2Z" stroke="#4ecdc4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="rgba(78, 205, 196, 0.1)"/>
                    <circle cx="12" cy="12" r="3" stroke="#4ecdc4" strokeWidth="1.5" fill="rgba(78, 205, 196, 0.2)"/>
                    <path d="M8 12H16" stroke="#4ecdc4" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M12 8V16" stroke="#4ecdc4" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  My Skills
                </h2>
                <div style={skillsGridStyles} className="skills-grid">
                  {skills.map((skill, index) => (
                    <SkillBar key={skill.name} skill={skill} index={index} />
                  ))}
                </div>
              </div>
            </div>

            <div id="projects" style={{
              ...skillsContainerStyles,
              scrollMarginTop: '120px'
            }} className="project-section">
              <h2 style={{
                fontSize: 'clamp(1.8rem, 5vw, 2.5rem)',
                fontWeight: '700',
                marginBottom: '3rem',
                background: 'linear-gradient(45deg, #4ecdc4, #45b7d1, #96ceb4)',
                backgroundSize: '200% 200%',
                animation: 'gradientShift 4s ease infinite',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textAlign: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 'clamp(0.5rem, 2vw, 1rem)',
                flexWrap: 'wrap',
                textShadow: '0 0 30px rgba(78, 205, 196, 0.3)'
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
                    background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.9), rgba(30, 41, 59, 0.8))',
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
                      background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      marginBottom: '1rem'
                    }}
                    className="project-card"
                    >
                      Creative Design Project
                    </h3>
                    <p style={{
                      fontSize: 'clamp(0.9rem, 2.5vw, 1rem)',
                      color: '#e2e8f0',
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

          {/* About Section */}
          <div id="about" style={{
            ...skillsContainerStyles,
            marginTop: '6rem',
            scrollMarginTop: '120px'
          }} className="skills-container">
            <h2 style={{
              fontSize: 'clamp(1.8rem, 5vw, 2.5rem)',
              fontWeight: '700',
              marginBottom: '3rem',
              background: 'linear-gradient(45deg, #96ceb4, #ffeaa7, #fdcb6e)',
              backgroundSize: '200% 200%',
              animation: 'gradientShift 4s ease infinite',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 'clamp(0.5rem, 2vw, 1rem)',
              flexWrap: 'wrap',
              textShadow: '0 0 30px rgba(150, 206, 180, 0.3)'
            }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="#64ffda" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="12" cy="7" r="4" stroke="#64ffda" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              About Me
            </h2>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 2fr',
              gap: 'clamp(1.5rem, 4vw, 3rem)',
              alignItems: 'center'
            }} className="about-grid">
              {/* Photo Section */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                animation: 'slideInLeft 1s ease-out'
              }}>
                <div style={{
                  width: 'clamp(200px, 25vw, 280px)',
                  height: 'clamp(250px, 30vw, 350px)',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                  border: '3px solid #64ffda',
                  position: 'relative',
                  background: 'linear-gradient(135deg, #64ffda, #44a08d)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: 'clamp(3rem, 8vw, 4rem)'
                }}>
                  👨‍💻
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
                    fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                    fontWeight: '600'
                  }}>
                    Sanskar Ashan
                  </div>
                </div>
                
                <div style={{
                  marginTop: '1.5rem',
                  textAlign: 'center'
                }}>
                  <h3 style={{
                    color: '#64ffda',
                    fontSize: 'clamp(1rem, 3vw, 1.3rem)',
                    marginBottom: '0.5rem'
                  }}>
                    Frontend Developer & UI/UX Designer
                  </h3>
                  <p style={{
                    color: '#8892b0',
                    fontSize: 'clamp(0.9rem, 2vw, 1rem)'
                  }}>
                    Currently Learning B.Voc in AI & ML
                  </p>
                </div>
              </div>

              {/* Information Section */}
              <div style={{
                color: 'white',
                animation: 'slideInRight 1s ease-out 0.3s both'
              }}>
                <div style={{ marginBottom: '2rem' }}>
                  <h3 style={{
                    fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
                    color: '#64ffda',
                    marginBottom: '0.8rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    🎓 My Learning Journey
                  </h3>
                  <p style={{
                    fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                    lineHeight: '1.6',
                    color: '#8892b0'
                  }}>
                    I'm currently pursuing B.Voc in Artificial Intelligence & Machine Learning,
                    diving deep into the fascinating world of AI technologies.
                  </p>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                  <h3 style={{
                    fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
                    color: '#ccd6f6',
                    marginBottom: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    🚀 Technology Journey
                  </h3>
                  
                  <div style={{
                    display: 'grid',
                    gap: '1rem'
                  }}>
                    <div style={{
                      background: 'linear-gradient(145deg, #1e2749 0%, #233554 100%)',
                      padding: '1rem',
                      borderRadius: '12px',
                      border: '1px solid rgba(100, 255, 218, 0.1)'
                    }}>
                      <h4 style={{ color: '#f7df1e', marginBottom: '0.3rem', fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>
                        💻 Frontend Development
                      </h4>
                      <p style={{ color: '#8892b0', fontSize: 'clamp(0.8rem, 1.8vw, 0.9rem)', lineHeight: '1.5' }}>
                        HTML, CSS, JavaScript, React and Next.js for dynamic web applications.
                      </p>
                    </div>

                    <div style={{
                      background: 'linear-gradient(145deg, #1e2749 0%, #233554 100%)',
                      padding: '1rem',
                      borderRadius: '12px',
                      border: '1px solid rgba(100, 255, 218, 0.1)'
                    }}>
                      <h4 style={{ color: '#f24e1e', marginBottom: '0.3rem', fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>
                        🎨 UI/UX Design
                      </h4>
                      <p style={{ color: '#8892b0', fontSize: 'clamp(0.8rem, 1.8vw, 0.9rem)', lineHeight: '1.5' }}>
                        Mastering Figma to create beautiful, user-centered designs.
                      </p>
                    </div>

                    <div style={{
                      background: 'linear-gradient(145deg, #1e2749 0%, #233554 100%)',
                      padding: '1rem',
                      borderRadius: '12px',
                      border: '1px solid rgba(100, 255, 218, 0.1)'
                    }}>
                      <h4 style={{ color: '#64ffda', marginBottom: '0.3rem', fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>
                        🤖 AI & Machine Learning
                      </h4>
                      <p style={{ color: '#8892b0', fontSize: 'clamp(0.8rem, 1.8vw, 0.9rem)', lineHeight: '1.5' }}>
                        Learning AI fundamentals and exploring intelligent systems.
                      </p>
                    </div>
                  </div>
                </div>

                <div style={{
                  background: 'linear-gradient(145deg, #1e2749 0%, #233554 100%)',
                  padding: '1.5rem',
                  borderRadius: '15px',
                  border: '2px solid rgba(100, 255, 218, 0.2)',
                  textAlign: 'center'
                }}>
                  <h3 style={{
                    color: '#64ffda',
                    fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
                    marginBottom: '0.8rem'
                  }}>
                    🎯 My Goal
                  </h3>
                  <p style={{
                    color: '#ccd6f6',
                    fontSize: 'clamp(0.9rem, 2vw, 1rem)',
                    lineHeight: '1.6'
                  }}>
                    To become a full-stack developer who can blend beautiful design 
                    with powerful AI-driven functionality.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div id="contact" style={{
            ...skillsContainerStyles,
            marginTop: '6rem',
            marginBottom: '4rem',
            scrollMarginTop: '120px'
          }} className="skills-container">
            <h2 style={{
              fontSize: 'clamp(1.8rem, 5vw, 2.5rem)',
              fontWeight: '700',
              marginBottom: '2rem',
              background: 'linear-gradient(45deg, #fd79a8, #fdcb6e, #e17055)',
              backgroundSize: '200% 200%',
              animation: 'gradientShift 4s ease infinite',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 'clamp(0.5rem, 2vw, 1rem)',
              flexWrap: 'wrap',
              textShadow: '0 0 30px rgba(253, 121, 168, 0.3)'
            }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="#64ffda" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="22,6 12,13 2,6" stroke="#64ffda" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Get In Touch
            </h2>
            
            <p style={{
              fontSize: 'clamp(1rem, 2.5vw, 1.1rem)',
              color: '#e2e8f0',
              marginBottom: '2.5rem',
              lineHeight: '1.6',
              textAlign: 'center'
            }}>
              Get in touch for collaboration opportunities.
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.5rem',
              alignItems: 'stretch'
            }} className="contact-grid">
              {[
                {
                  icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="#64ffda" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <polyline points="22,6 12,13 2,6" stroke="#64ffda" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ),
                  title: 'Email',
                  info: 'sanskarashan1@gmail.com',
                  delay: '0.6s',
                  isClickable: true,
                  href: 'mailto:sanskarashan1@gmail.com'
                },
                {
                  icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22 16.92V19.92C22.0011 20.1985 21.9441 20.4742 21.8325 20.7293C21.7209 20.9845 21.5573 21.2136 21.3521 21.4019C21.1468 21.5901 20.9046 21.7335 20.6407 21.8227C20.3769 21.9119 20.0974 21.9451 19.82 21.92C16.7428 21.5856 13.787 20.5341 11.19 18.85C8.77382 17.3147 6.72533 15.2662 5.18999 12.85C3.49997 10.2412 2.44824 7.27099 2.11999 4.18C2.095 3.90347 2.12787 3.62476 2.21649 3.36162C2.30512 3.09849 2.44756 2.85669 2.63476 2.65162C2.82196 2.44655 3.0498 2.28271 3.30379 2.17052C3.55777 2.05833 3.83233 2.00026 4.10999 2H7.10999C7.59344 1.99522 8.06544 2.16708 8.43785 2.48353C8.81026 2.79999 9.06708 3.23945 9.15999 3.72C9.33657 4.68007 9.63248 5.61273 10.04 6.5C10.2 6.89 10.19 7.33 10.01 7.72L8.81999 9.53C10.1819 11.8399 12.1601 13.8181 14.47 15.18L16.28 13.99C16.67 13.81 17.11 13.8 17.5 13.96C18.3873 14.3675 19.3199 14.6634 20.28 14.84C20.7658 14.9334 21.2094 15.1938 21.5265 15.5708C21.8437 15.9479 22.0122 16.4201 22 16.92Z" stroke="#64ffda" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ),
                  title: 'Phone',
                  info: '+91 9082903203',
                  delay: '0.9s'
                },
                {
                  icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="#64ffda" strokeWidth="2"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" stroke="#64ffda" strokeWidth="2"/>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="#64ffda" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  ),
                  title: 'Instagram',
                  info: '@sanskar.___30',
                  delay: '1.2s'
                },
                {
                  icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="#64ffda" xmlns="http://www.w3.org/2000/svg">
                      <path d="M20.447 20.452H16.893V14.883C16.893 13.555 16.866 11.846 15.041 11.846C13.188 11.846 12.905 13.291 12.905 14.785V20.452H9.351V9H12.765V10.561H12.811C13.288 9.661 14.448 8.711 16.181 8.711C19.782 8.711 20.448 11.081 20.448 14.166V20.452H20.447ZM5.337 7.433C4.193 7.433 3.274 6.507 3.274 5.368C3.274 4.23 4.194 3.305 5.337 3.305C6.477 3.305 7.401 4.23 7.401 5.368C7.401 6.507 6.476 7.433 5.337 7.433ZM7.119 20.452H3.555V9H7.119V20.452ZM22.225 0H1.771C0.792 0 0 0.774 0 1.729V22.271C0 23.227 0.792 24 1.771 24H22.222C23.2 24 24 23.227 24 22.271V1.729C24 0.774 23.2 0 22.222 0H22.225Z"/>
                    </svg>
                  ),
                  title: 'LinkedIn',
                  info: 'Sanskar Ashan',
                  delay: '1.5s',
                  isClickable: true,
                  href: 'https://www.linkedin.com/in/sanskar-ashan'
                },
                {
                  icon: (
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="#64ffda" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 0.297C5.37 0.297 0 5.67 0 12.297C0 17.6 3.438 22.097 8.205 23.682C8.805 23.795 9.025 23.424 9.025 23.105C9.025 22.82 9.015 22.065 9.01 21.065C5.672 21.789 4.968 19.455 4.968 19.455C4.422 18.07 3.633 17.7 3.633 17.7C2.546 16.956 3.717 16.971 3.717 16.971C4.922 17.055 5.555 18.207 5.555 18.207C6.625 20.042 8.364 19.512 9.05 19.205C9.158 18.429 9.467 17.9 9.81 17.6C7.145 17.3 4.344 16.268 4.344 11.67C4.344 10.36 4.809 9.29 5.579 8.45C5.444 8.147 5.039 6.927 5.684 5.274C5.684 5.274 6.689 4.952 8.984 6.504C9.944 6.237 10.964 6.105 11.984 6.099C13.004 6.105 14.024 6.237 14.984 6.504C17.264 4.952 18.269 5.274 18.269 5.274C18.914 6.927 18.509 8.147 18.389 8.45C19.154 9.29 19.619 10.36 19.619 11.67C19.619 16.28 16.814 17.295 14.144 17.59C14.564 17.95 14.954 18.686 14.954 19.81C14.954 21.416 14.939 22.706 14.939 23.096C14.939 23.411 15.149 23.786 15.764 23.666C20.565 22.092 24 17.592 24 12.297C24 5.67 18.627 0.297 12 0.297Z"/>
                    </svg>
                  ),
                  title: 'GitHub',
                  info: 'View My Projects',
                  delay: '1.8s',
                  isClickable: true,
                  href: 'https://github.com/sanskarashan1-netizen/portfolio-sanskar30'
                }
              ].map((contact) => {
                const CardContent = () => (
                  <>
                    <div style={{
                      fontSize: '1.5rem',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      minWidth: '50px',
                      color: '#4ecdc4',
                      animation: `bounce 2s infinite ${parseFloat(contact.delay) + 0.5}s`
                    }}>
                      {contact.icon}
                    </div>
                    
                    <div style={{ flex: 1 }}>
                      <h3 style={{
                        margin: '0 0 0.3rem 0',
                        color: '#e2e8f0',
                        fontSize: '1.1rem',
                        fontWeight: '600'
                      }}>
                        {contact.title}
                      </h3>
                      <p style={{
                        margin: 0,
                        color: '#94a3b8',
                        fontSize: '0.9rem',
                        wordBreak: 'break-all'
                      }}>
                        {contact.info}
                      </p>
                    </div>
                  </>
                );

                const cardStyles = {
                  background: 'rgba(30, 41, 59, 0.6)',
                  padding: '1.2rem',
                  borderRadius: '15px',
                  border: '1px solid rgba(100, 255, 218, 0.3)',
                  boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
                  transition: 'all 0.3s ease',
                  cursor: contact.isClickable ? 'pointer' : 'default',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  minHeight: '80px',
                  textDecoration: 'none',
                  backdropFilter: 'blur(10px)',
                  width: '100%'
                };

                const handleMouseEnter = (e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.background = 'rgba(51, 65, 85, 0.8)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.3)';
                  e.currentTarget.style.border = '1px solid rgba(100, 255, 218, 0.5)';
                };

                const handleMouseLeave = (e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.background = 'rgba(30, 41, 59, 0.6)';
                  e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
                  e.currentTarget.style.border = '1px solid rgba(100, 255, 218, 0.3)';
                };

                if (contact.isClickable) {
                  return (
                    <a
                      key={contact.title}
                      href={contact.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={cardStyles}
                      onMouseEnter={handleMouseEnter}
                      onMouseLeave={handleMouseLeave}
                    >
                      <CardContent />
                    </a>
                  );
                }

                return (
                  <div 
                    key={contact.title}
                    style={cardStyles}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <CardContent />
                  </div>
                );
              })}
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