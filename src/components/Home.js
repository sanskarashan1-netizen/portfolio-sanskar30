'use client'
import { useState, useEffect } from 'react'

export default function Home() {
  const [showModal, setShowModal] = useState(false);
  const [modalImage, setModalImage] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      const sections = ['home', 'skills', 'projects', 'about', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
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

  const skills = [
    { 
      name: 'JavaScript', 
      percentage: 65, 
      color: '#f7df1e',
      icon: (
        <svg width="50" height="50" viewBox="0 0 24 24" fill="#f7df1e" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z" />
        </svg>
      )
    },
    { 
      name: 'HTML', 
      percentage: 70, 
      color: '#e34f26',
      icon: (
        <svg width="50" height="50" viewBox="0 0 24 24" fill="#e34f26" xmlns="http://www.w3.org/2000/svg">
          <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z" />
        </svg>
      )
    },
    { 
      name: 'CSS', 
      percentage: 60, 
      color: '#1572b6',
      icon: (
        <svg width="50" height="50" viewBox="0 0 24 24" fill="#1572b6" xmlns="http://www.w3.org/2000/svg">
          <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z" />
        </svg>
      )
    },
    { 
      name: 'Next.js', 
      percentage: 30, 
      color: '#ffffff',
      icon: (
        <svg width="50" height="50" viewBox="0 0 24 24" fill="#ffffff" xmlns="http://www.w3.org/2000/svg">
          <path d="M11.5725 0c-.1763 0-.3098.0013-.3584.0067-.0516.0053-.2159.021-.3636.0328-3.4088.3073-6.6017 2.1463-8.624 4.9728C1.1004 6.584.3802 8.3666.1082 10.255c-.0962.659-.108.8537-.108 1.7474s.012 1.0884.108 1.7476c.652 4.506 3.8591 8.2919 8.2087 9.6945.7789.2511 1.6.4223 2.5337.5255.3636.04 1.9354.04 2.299 0 1.6117-.1783 2.9772-.577 4.3237-1.2643.2065-.1056.2464-.1337.2183-.1573-.0188-.0139-.8987-1.1938-1.9543-2.62l-1.919-2.592-2.4047-3.5583c-1.3231-1.9564-2.4117-3.556-2.4211-3.556-.0094-.0026-.0187 1.5787-.0235 3.509-.0067 3.3802-.0093 3.5162-.0516 3.596-.061.115-.108.1618-.2064.2134-.075.0374-.1408.0445-.5429.0445h-.4570l-.0803-.0516c-.0516-.0336-.0939-.0822-.1188-.1297l-.0257-.0650.0094-4.6901L7.2725 2.8139c.0067-.1041.0204-.1433.0516-.1956.0429-.0718.1296-.1199.22-.1199.0665 0 .4570.0026.8733.0064.6570.0053.7947.0067.8220.0313.0201.018.0618.0491.0939.0768.0321.0286.1296.1675.2160.3163.0745.1297.9558 1.4999 1.9611 3.0417 1.0053 1.5418 4.4317 6.7240 7.6157 11.5168l5.7829 8.7145.1080-.0728c.9721-.6474 1.9304-1.4422 2.7534-2.2803 1.6497-1.6858 2.5014-3.6001 2.9777-6.6593.0962-.659.108-.8537.108-1.7474s-.012-1.0884-.108-1.7476C22.8982 6.5498 19.6711 2.7639 15.3215 1.3613 14.5426 1.1102 13.7237.9390 12.7900.8358 12.4264.7958 11.9724.7958 11.5725 0z" />
        </svg>
      )
    },
    { 
      name: 'WordPress', 
      percentage: 80, 
      color: '#21759b',
      icon: (
        <svg width="50" height="50" viewBox="0 0 24 24" fill="#21759b" xmlns="http://www.w3.org/2000/svg">
          <path d="M21.469 6.825c.84 1.537 1.318 3.3 1.318 5.175 0 3.979-2.156 7.456-5.363 9.325l3.295-9.527c.615-1.54.82-2.771.82-3.864 0-.405-.026-.78-.07-1.11m-7.981.105c.647-.03 1.232-.105 1.232-.105.582-.075.514-.93-.067-.899 0 0-1.755.135-2.88.135-1.064 0-2.85-.135-2.85-.135-.584-.03-.661.854-.075.899 0 0 .584.075 1.195.105l1.777 4.877-2.496 7.51-4.156-12.387c.649-.03 1.234-.105 1.234-.105.583-.075.516-.93-.065-.899 0 0-1.746.135-2.88.135-.2 0-.438-.008-.69-.015C4.911 2.015 8.235 0 12.015 0c2.809 0 5.365 1.072 7.286 2.833-.046-.003-.091-.009-.141-.009-1.06 0-1.812.923-1.812 1.914 0 .89.513 1.643 1.06 2.531.411.72.89 1.643.89 2.977 0 .915-.354 1.994-.821 3.479l-1.075 3.585-3.9-11.61.001.014zM12.015 24C5.8 24 .749 18.665.749 12.015c0-2.49.758-4.8 2.05-6.711L9.071 20.83c.9.26 1.888.415 2.944.415.732 0 1.433-.087 2.103-.252.02-.013.033-.034.052-.047L12.015 24zm7.09-6.224c1.328-2.204 2.083-4.806 2.083-7.761 0-1.025-.105-2.021-.302-2.971l-1.215 3.5c-.33.825-.825 2.175-1.566 4.232z"/>
        </svg>
      )
    },
    { 
      name: 'Figma', 
      percentage: 90, 
      color: '#f24e1e',
      icon: (
        <svg width="50" height="50" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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

  return (
    <>
      <style>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes rotateIn {
          from { opacity: 0; transform: rotate(-180deg) scale(0); }
          to { opacity: 1; transform: rotate(0deg) scale(1); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(78, 205, 196, 0.5); }
          50% { box-shadow: 0 0 40px rgba(78, 205, 196, 0.8); }
        }
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-30px); }
          60% { transform: translateY(-15px); }
        }
        @keyframes spin {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .mobile-menu-button { display: flex !important; }
        }
        
        @media (max-width: 1024px) {
          .project-grid {
            grid-template-columns: 1fr !important;
            max-width: 500px;
            margin: 0 auto;
          }
        }
        
        @media (min-width: 1025px) and (max-width: 1400px) {
          .project-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            max-width: 1000px;
            margin: 0 auto;
          }
        }
        
        @media (min-width: 1401px) {
          .project-grid {
            grid-template-columns: repeat(3, 1fr) !important;
            max-width: 1200px;
            margin: 0 auto;
          }
        }
      `}</style>

      {/* Animated Background */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #0a0a1a 0%, #1a1a2e 50%, #16213e 100%)',
        zIndex: -2
      }}>
        <div style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(78, 205, 196, 0.15) 0%, transparent 50%)`,
          transition: 'background 0.3s ease'
        }}></div>
      </div>

      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        background: 'rgba(10, 10, 26, 0.95)',
        backdropFilter: 'blur(20px)',
        zIndex: 1000,
        padding: '1rem 2rem',
        borderBottom: '2px solid rgba(78, 205, 196, 0.3)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)'
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{
            fontSize: 'clamp(1.3rem, 4vw, 2rem)',
            fontWeight: '900',
            background: 'linear-gradient(135deg, #4ecdc4, #45b7d1, #96ceb4)',
            backgroundSize: '200% 200%',
            animation: 'gradientShift 3s ease infinite',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '2px'
          }}>SANSKAR ASHAN</div>
          <div className="nav-links" style={{ display: 'flex', gap: '1.5rem' }}>
            {['Home', 'Skills', 'Where I Learn', 'My Mentor', 'Projects', 'About', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(/ /g, '-')}`} style={{
                color: '#e2e8f0',
                textDecoration: 'none',
                fontSize: '1.1rem',
                fontWeight: '600',
                padding: '0.8rem 1.5rem',
                borderRadius: '12px',
                transition: 'all 0.3s ease',
                background: activeSection === item.toLowerCase().replace(/ /g, '-') ? 'rgba(78, 205, 196, 0.2)' : 'transparent'
              }} onClick={(e) => {
                e.preventDefault();
                document.getElementById(item.toLowerCase().replace(/ /g, '-'))?.scrollIntoView({ behavior: 'smooth' });
              }}>{item}</a>
            ))}
          </div>
          <button className="mobile-menu-button" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} style={{
            display: 'none',
            flexDirection: 'column',
            gap: '4px',
            background: 'rgba(78, 205, 196, 0.2)',
            border: '2px solid rgba(78, 205, 196, 0.4)',
            padding: '10px',
            borderRadius: '12px',
            cursor: 'pointer'
          }}>
            <div style={{ width: '26px', height: '3px', background: '#4ecdc4', borderRadius: '2px', transition: 'all 0.3s', transform: isMobileMenuOpen ? 'rotate(45deg) translateY(7px)' : 'none' }}></div>
            <div style={{ width: '26px', height: '3px', background: '#4ecdc4', borderRadius: '2px', transition: 'all 0.3s', opacity: isMobileMenuOpen ? 0 : 1 }}></div>
            <div style={{ width: '26px', height: '3px', background: '#4ecdc4', borderRadius: '2px', transition: 'all 0.3s', transform: isMobileMenuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none' }}></div>
          </button>
        </div>
        {isMobileMenuOpen && (
          <div style={{ marginTop: '1rem', padding: '1rem' }}>
            {['Home', 'Skills', 'Where I Learn', 'My Mentor', 'Projects', 'About', 'Contact'].map((item, i) => (
              <a key={item} href={`#${item.toLowerCase().replace(/ /g, '-')}`} onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); setTimeout(() => document.getElementById(item.toLowerCase().replace(/ /g, '-'))?.scrollIntoView({ behavior: 'smooth' }), 300); }} style={{
                display: 'block',
                color: '#e2e8f0',
                textDecoration: 'none',
                fontSize: '1.2rem',
                fontWeight: '600',
                padding: '1rem',
                margin: '0.5rem 0',
                borderRadius: '12px',
                background: 'rgba(30, 41, 59, 0.4)',
                border: '2px solid rgba(78, 205, 196, 0.2)',
                animation: `slideIn 0.5s ease ${i * 0.1}s both`
              }}>{item}</a>
            ))}
          </div>
        )}
      </nav>

      <main style={{ position: 'relative', zIndex: 1 }}>
        {/* Hero Section */}
        <section id="home" style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '8rem 2rem 4rem',
          textAlign: 'center'
        }}>
          <div style={{ maxWidth: '1000px', animation: 'fadeIn 1s ease' }}>
            {/* Profile Photo */}
            <div style={{
              width: '220px',
              height: '220px',
              margin: '0 auto 2rem',
              borderRadius: '50%',
              overflow: 'hidden',
              border: '5px solid #4ecdc4',
              boxShadow: '0 20px 60px rgba(78, 205, 196, 0.4)',
              background: 'linear-gradient(135deg, #4ecdc4, #45b7d1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: 'scaleIn 0.8s ease both'
            }}>
              <img 
                src="/sanskar.png" 
                alt="Sanskar Ashan" 
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block'
                }}
              />
            </div>
            <div style={{
              fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
              color: '#4ecdc4',
              fontWeight: '700',
              marginBottom: '1rem',
              animation: 'slideIn 1s ease 0.2s both'
            }}>Hey 👋, I'm</div>
            <h1 style={{
              fontSize: 'clamp(3rem, 8vw, 6rem)',
              fontWeight: '900',
              background: 'linear-gradient(135deg, #4ecdc4 0%, #45b7d1 50%, #96ceb4 100%)',
              backgroundSize: '200% 200%',
              animation: 'gradientShift 3s ease infinite',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '1.5rem',
              lineHeight: '1.2',
              textShadow: '0 0 80px rgba(78, 205, 196, 0.5)'
            }}>SANSKAR ASHAN</h1>
            <div style={{
              fontSize: 'clamp(1.3rem, 3vw, 2rem)',
              color: '#e2e8f0',
              fontWeight: '600',
              marginBottom: '1rem',
              animation: 'slideIn 1s ease 0.6s both'
            }}>Frontend Developer & UI/UX Designer</div>
            <p style={{
              fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
              color: '#94a3b8',
              marginBottom: '3rem',
              animation: 'slideIn 1s ease 0.8s both'
            }}>Currently Learning B.Voc in AI & ML</p>
            <div style={{
              display: 'flex',
              gap: '2rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
              animation: 'slideIn 1s ease 1s both'
            }}>
              {[
                { 
                  icon: (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M9 22V12H15V22" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ), 
                  text: 'View Projects', 
                  href: '#projects' 
                },
                { 
                  icon: (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <polyline points="22,6 12,13 2,6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ), 
                  text: 'Contact Me', 
                  href: '#contact' 
                }
              ].map((btn, i) => (
                <a key={i} href={btn.href} onClick={(e) => { e.preventDefault(); document.getElementById(btn.href.substring(1))?.scrollIntoView({ behavior: 'smooth' }); }} style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  padding: '1.2rem 2.5rem',
                  fontSize: '1.1rem',
                  fontWeight: '700',
                  color: '#fff',
                  background: 'linear-gradient(135deg, #4ecdc4, #45b7d1)',
                  border: '2px solid #4ecdc4',
                  borderRadius: '50px',
                  textDecoration: 'none',
                  transition: 'all 0.4s ease',
                  boxShadow: '0 10px 30px rgba(78, 205, 196, 0.4)',
                  animation: `scaleIn 0.6s ease ${1.2 + i * 0.2}s both`
                }} onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-5px) scale(1.05)';
                  e.target.style.boxShadow = '0 15px 40px rgba(78, 205, 196, 0.6)';
                }} onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0) scale(1)';
                  e.target.style.boxShadow = '0 10px 30px rgba(78, 205, 196, 0.4)';
                }}>
                  {btn.icon}
                  {btn.text}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" style={{
          padding: '6rem 2rem',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            fontWeight: '900',
            textAlign: 'center',
            marginBottom: '4rem',
            background: 'linear-gradient(135deg, #4ecdc4, #45b7d1)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>⚡ My Skills</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {skills.map((skill, i) => (
              <div key={skill.name} className="skill-item" style={{
                background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(20, 30, 48, 0.8))',
                padding: '2rem',
                borderRadius: '20px',
                border: `2px solid ${skill.color}40`,
                boxShadow: `0 10px 30px rgba(0, 0, 0, 0.3), 0 0 20px ${skill.color}20`,
                transition: 'all 0.4s ease',
                animation: `scaleIn 0.6s ease ${i * 0.1}s both`,
                position: 'relative',
                overflow: 'hidden'
              }} onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px) scale(1.03)';
                e.currentTarget.style.boxShadow = `0 20px 50px rgba(0, 0, 0, 0.4), 0 0 40px ${skill.color}40`;
              }} onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = `0 10px 30px rgba(0, 0, 0, 0.3), 0 0 20px ${skill.color}20`;
              }}>
                <div style={{
                  position: 'absolute',
                  top: '-50%',
                  right: '-50%',
                  width: '200%',
                  height: '200%',
                  background: `radial-gradient(circle, ${skill.color}10 0%, transparent 70%)`,
                  animation: 'float 6s ease-in-out infinite'
                }}></div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  marginBottom: '1.5rem',
                  position: 'relative',
                  zIndex: 1
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    filter: `drop-shadow(0 0 10px ${skill.color})`
                  }}>{skill.icon}</div>
                  <h3 style={{
                    fontSize: '1.8rem',
                    fontWeight: '700',
                    color: skill.color,
                    textShadow: `0 0 20px ${skill.color}60`
                  }}>{skill.name}</h3>
                </div>
                <div style={{
                  width: '100%',
                  height: '12px',
                  background: 'rgba(0, 0, 0, 0.3)',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  position: 'relative',
                  zIndex: 1
                }}>
                  <div style={{
                    width: `${skill.percentage}%`,
                    height: '100%',
                    background: `linear-gradient(90deg, ${skill.color}, ${skill.color}cc)`,
                    borderRadius: '10px',
                    boxShadow: `0 0 20px ${skill.color}80`,
                    animation: 'pulse 2s ease-in-out infinite'
                  }}></div>
                </div>
                <div style={{
                  marginTop: '1rem',
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: skill.color,
                  textAlign: 'right',
                  position: 'relative',
                  zIndex: 1
                }}>{skill.percentage}%</div>
              </div>
            ))}
          </div>
        </section>

        {/* Nexcore Institute Section */}
        <section id="where-i-learn" style={{
          padding: '6rem 2rem',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            fontWeight: '900',
            textAlign: 'center',
            marginBottom: '2rem',
            background: 'linear-gradient(135deg, #4ecdc4, #45b7d1, #96ceb4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>🎓 Where I Learn</h2>
          
          <div style={{
            background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(20, 30, 48, 0.8))',
            padding: '3rem',
            borderRadius: '30px',
            border: 'none',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)',
            animation: 'scaleIn 0.8s ease both',
            textAlign: 'center',
            marginBottom: '3rem'
          }}>
            <div style={{
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              fontWeight: '900',
              background: 'linear-gradient(135deg, #4ecdc4, #45b7d1)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '1rem',
              animation: 'pulse 2s ease-in-out infinite'
            }}>NEXCORE INSTITUTE</div>
            <p style={{
              fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
              color: '#94a3b8',
              lineHeight: '1.8',
              maxWidth: '900px',
              margin: '0 auto'
            }}>
              I'm currently studying at Nexcore Institute, where learning goes beyond textbooks. The institute focuses on practical, hands-on training that prepares us for real-world challenges. With flexible curriculum options and industry-relevant projects, Nexcore has been instrumental in shaping my skills and career path.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem'
          }}>
            {[
              { 
                icon: '💻', 
                title: 'Practical Training', 
                text: 'Everything is hands-on! From coding to projects, we learn by doing, not just reading.'
              },
              { 
                icon: '🎯', 
                title: 'Flexible Curriculum', 
                text: 'Multiple course options to choose from based on your interests and career goals.'
              },
              { 
                icon: '🚀', 
                title: 'Real Projects', 
                text: 'Work on actual industry projects that build your portfolio and experience.'
              },
              { 
                icon: '👨‍💻', 
                title: 'Skill Development', 
                text: 'Focus on building practical skills that employers actually look for.'
              },
              { 
                icon: '🤝', 
                title: 'Supportive Environment', 
                text: 'Friendly mentors and collaborative learning atmosphere that helps you grow.'
              },
              { 
                icon: '📈', 
                title: 'Career Ready', 
                text: 'Training designed to make you job-ready with industry-relevant knowledge.'
              }
            ].map((feature, i) => (
              <div key={i} style={{
                background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.6), rgba(20, 30, 48, 0.6))',
                padding: '2.5rem',
                borderRadius: '25px',
                border: 'none',
                boxShadow: '0 15px 40px rgba(0, 0, 0, 0.3)',
                transition: 'all 0.4s ease',
                animation: `scaleIn 0.6s ease ${i * 0.1}s both`,
                textAlign: 'center'
              }} onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px) scale(1.03)';
                e.currentTarget.style.boxShadow = '0 25px 60px rgba(78, 205, 196, 0.3)';
              }} onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.3)';
              }}>
                <div style={{
                  fontSize: '3.5rem',
                  marginBottom: '1.5rem',
                  animation: 'float 3s ease-in-out infinite',
                  filter: 'drop-shadow(0 0 15px rgba(78, 205, 196, 0.3))'
                }}>{feature.icon}</div>
                <h3 style={{
                  fontSize: '1.5rem',
                  color: '#4ecdc4',
                  marginBottom: '1rem',
                  fontWeight: '700'
                }}>{feature.title}</h3>
                <p style={{
                  fontSize: '1.05rem',
                  color: '#94a3b8',
                  lineHeight: '1.7'
                }}>{feature.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Friends Campus Tutorial Section */}
        <section id="my-mentor" style={{
          padding: '6rem 2rem',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            fontWeight: '900',
            textAlign: 'center',
            marginBottom: '2rem',
            background: 'linear-gradient(135deg, #FFD700, #FFA500, #FF8C00)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem'
          }}>
            <svg width="50" height="50" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12Z" stroke="#FFD700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3 20C3 16.13 7.03 13 12 13C16.97 13 21 16.13 21 20" stroke="#FFD700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 13V16" stroke="#FFA500" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 16L12 19L15 16" stroke="#FFA500" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            My Mentor
          </h2>
          
          <div style={{
            background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(20, 30, 48, 0.8))',
            padding: '3rem',
            borderRadius: '30px',
            border: 'none',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)',
            animation: 'scaleIn 0.8s ease both',
            textAlign: 'center',
            marginBottom: '3rem'
          }}>
            {/* Logo */}
            <div style={{
              width: '250px',
              height: '250px',
              margin: '0 auto 2rem',
              animation: 'float 3s ease-in-out infinite'
            }}>
              <img 
                src="/friends.png" 
                alt="Friends Campus Tutorial" 
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.5))'
                }}
              />
            </div>
            
            <div style={{
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              fontWeight: '900',
              background: 'linear-gradient(135deg, #FFD700, #FFA500)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '1rem',
              animation: 'pulse 2s ease-in-out infinite'
            }}>FRIENDS CAMPUS TUTORIAL</div>
            
            <p style={{
              fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
              color: '#94a3b8',
              lineHeight: '1.8',
              maxWidth: '900px',
              margin: '0 auto 2rem'
            }}>
              Where I'm learning my school studies and building a strong academic foundation. Under the guidance of <span style={{ color: '#FFD700', fontWeight: '700' }}>Minhaj Shaikh</span> (CEO & Founder), who inspired me to pursue a career in IT and recommended joining Nexcore Institute for professional training.
            </p>
            
            {/* Mentor Card */}
            <div style={{
              display: 'inline-block',
              background: 'linear-gradient(135deg, rgba(255, 215, 0, 0.1), rgba(255, 165, 0, 0.1))',
              padding: '1.5rem 2.5rem',
              borderRadius: '20px',
              border: '2px solid rgba(255, 215, 0, 0.3)',
              marginTop: '1rem'
            }}>
              <div style={{
                fontSize: '1.3rem',
                color: '#FFD700',
                fontWeight: '700',
                marginBottom: '0.5rem'
              }}>👨‍🏫 Mentor & Guide</div>
              <div style={{
                fontSize: '1.5rem',
                color: '#FFA500',
                fontWeight: '800'
              }}>Minhaj Shaikh</div>
              <div style={{
                fontSize: '1rem',
                color: '#94a3b8',
                marginTop: '0.3rem',
                marginBottom: '1.5rem'
              }}>CEO & Founder, Friends Campus Tutorial</div>
              
              {/* Instagram Links */}
              <div style={{
                display: 'flex',
                gap: '1.5rem',
                justifyContent: 'center',
                flexWrap: 'wrap'
              }}>
                <a href="https://www.instagram.com/friendscampus_com/" target="_blank" rel="noopener noreferrer" style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.8rem 1.5rem',
                  background: 'linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)',
                  color: '#fff',
                  textDecoration: 'none',
                  borderRadius: '50px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 5px 15px rgba(225, 48, 108, 0.4)'
                }} onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-3px) scale(1.05)';
                  e.target.style.boxShadow = '0 8px 25px rgba(225, 48, 108, 0.6)';
                }} onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0) scale(1)';
                  e.target.style.boxShadow = '0 5px 15px rgba(225, 48, 108, 0.4)';
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="white" strokeWidth="2" fill="none"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" stroke="white" strokeWidth="2" fill="none"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  Friends Campus
                </a>
                
                <a href="https://www.instagram.com/theaccidentaltutor.minhaj/" target="_blank" rel="noopener noreferrer" style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.8rem 1.5rem',
                  background: 'linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)',
                  color: '#fff',
                  textDecoration: 'none',
                  borderRadius: '50px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 5px 15px rgba(225, 48, 108, 0.4)'
                }} onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-3px) scale(1.05)';
                  e.target.style.boxShadow = '0 8px 25px rgba(225, 48, 108, 0.6)';
                }} onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0) scale(1)';
                  e.target.style.boxShadow = '0 5px 15px rgba(225, 48, 108, 0.4)';
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="white" strokeWidth="2" fill="none"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" stroke="white" strokeWidth="2" fill="none"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  Minhaj Shaikh
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" style={{
          padding: '6rem 2rem',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            fontWeight: '900',
            textAlign: 'center',
            marginBottom: '4rem',
            background: 'linear-gradient(135deg, #4ecdc4, #45b7d1, #96ceb4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 40px rgba(78, 205, 196, 0.3)'
          }}>🚀 My Projects</h2>
          
          <div className="project-grid" style={{
            display: 'grid',
            gap: '2.5rem',
            alignItems: 'stretch',
            width: '100%',
            maxWidth: '100%'
          }}>
            {/* Figma Portfolio Project */}
            <a href="https://www.figma.com/design/SCXR5QTDMz6AZwEwhl3ubS/Untitled?node-id=0-1&t=rSUwUhJUHsjs2s5t-1" target="_blank" rel="noopener noreferrer" className="project-card" style={{
              position: 'relative',
              minHeight: '500px',
              borderRadius: '35px',
              overflow: 'hidden',
              background: 'linear-gradient(135deg, rgba(242, 78, 30, 0.2), rgba(160, 89, 255, 0.2))',
              border: '2px solid rgba(242, 78, 30, 0.4)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
              transition: 'all 0.5s ease',
              animation: 'scaleIn 0.8s ease both',
              textDecoration: 'none',
              display: 'flex',
              flexDirection: 'column'
            }} onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-15px) scale(1.02)';
              e.currentTarget.style.boxShadow = '0 30px 80px rgba(242, 78, 30, 0.6)';
              e.currentTarget.style.borderColor = 'rgba(242, 78, 30, 0.8)';
            }} onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.5)';
              e.currentTarget.style.borderColor = 'rgba(242, 78, 30, 0.4)';
            }}>
              <div style={{
                flex: 1,
                background: 'linear-gradient(135deg, rgba(10, 10, 26, 0.9), rgba(30, 20, 40, 0.9))',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '2.5rem',
                textAlign: 'center'
              }}>
                <div style={{
                  marginBottom: '2rem',
                  animation: 'float 3s ease-in-out infinite'
                }}>
                  <svg width="100" height="100" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
                    <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
                    <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
                    <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
                    <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
                  </svg>
                </div>
                <h3 style={{
                  fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
                  fontWeight: '800',
                  background: 'linear-gradient(135deg, #f24e1e, #ff7262, #a259ff)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  marginBottom: '1.2rem',
                  animation: 'pulse 2s ease-in-out infinite'
                }}>Figma Design Portfolio</h3>
                <p style={{
                  fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
                  color: '#e2e8f0',
                  lineHeight: '1.8',
                  marginBottom: '2rem'
                }}>Complete collection of my UI/UX design projects and creative work</p>
                <div style={{
                  padding: '1rem 2.5rem',
                  fontSize: '1.1rem',
                  fontWeight: '700',
                  color: '#fff',
                  background: 'linear-gradient(135deg, #f24e1e, #a259ff)',
                  borderRadius: '50px',
                  boxShadow: '0 10px 30px rgba(242, 78, 30, 0.4)',
                  animation: 'glow 2s ease-in-out infinite',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.8rem'
                }}>
                  View All Designs
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </a>

            {/* WordPress Projects */}
            <div className="project-card" style={{
              position: 'relative',
              minHeight: '500px',
              borderRadius: '35px',
              overflow: 'hidden',
              background: 'linear-gradient(135deg, rgba(33, 117, 155, 0.2), rgba(0, 135, 190, 0.2))',
              border: '2px solid rgba(33, 117, 155, 0.4)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
              transition: 'all 0.5s ease',
              animation: 'scaleIn 0.8s ease 0.2s both',
              display: 'flex',
              flexDirection: 'column'
            }} onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-15px) scale(1.02)';
              e.currentTarget.style.boxShadow = '0 30px 80px rgba(33, 117, 155, 0.6)';
              e.currentTarget.style.borderColor = 'rgba(33, 117, 155, 0.8)';
            }} onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.5)';
              e.currentTarget.style.borderColor = 'rgba(33, 117, 155, 0.4)';
            }}>
              <div style={{
                flex: 1,
                background: 'linear-gradient(135deg, rgba(10, 10, 26, 0.9), rgba(20, 30, 48, 0.9))',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '2.5rem',
                textAlign: 'center'
              }}>
                <div style={{
                  marginBottom: '2rem',
                  animation: 'float 3s ease-in-out infinite'
                }}>
                  <svg width="100" height="100" viewBox="0 0 122.52 122.523" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="61.26" cy="61.26" r="61.26" fill="#21759B"/>
                    <path d="M15.686 61.262c0 16.854 9.166 31.561 22.781 39.428L18.634 37.742c-1.893 7.371-2.948 15.31-2.948 23.52zm77.011-2.388c0-5.257-1.888-8.9-3.507-11.732-2.157-3.507-4.181-6.48-4.181-9.987 0-3.912 2.966-7.554 7.148-7.554.189 0 .368.023.551.035-7.568-6.931-17.641-11.161-28.698-11.161-14.836 0-27.898 7.617-35.489 19.176 1.001.031 1.943.05 2.743.05 4.45 0 11.342-.54 11.342-.54 2.295-.135 2.565 3.237.27 3.507 0 0-2.307.27-4.871.405l15.495 46.092 9.31-27.93-6.627-18.162c-2.295-.135-4.467-.405-4.467-.405-2.295-.135-2.025-3.642.27-3.507 0 0 7.027.54 11.207.54 4.45 0 11.342-.54 11.342-.54 2.295-.135 2.565 3.237.27 3.507 0 0-2.312.27-4.871.405l15.381 45.763 4.247-14.183c1.838-5.881 3.237-10.106 3.237-13.748z" fill="#fff"/>
                    <path d="M62.183 65.864l-12.773 37.115c3.816 1.122 7.844 1.727 12.013 1.727 4.952 0 9.697-.856 14.113-2.416-.113-.182-.219-.372-.308-.577L62.183 65.864z" fill="#fff"/>
                    <path d="M99.283 38.476c.185 1.364.29 2.829.29 4.402 0 4.337-.812 9.214-3.237 15.314l-13.007 37.607c12.663-7.382 21.185-21.094 21.185-36.799 0-7.368-1.879-14.291-5.181-20.331l-.05-.193z" fill="#fff"/>
                  </svg>
                </div>
                <h3 style={{
                  fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
                  fontWeight: '800',
                  background: 'linear-gradient(135deg, #21759b, #0087be)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  marginBottom: '1.2rem',
                  animation: 'pulse 2s ease-in-out infinite'
                }}>WordPress Projects</h3>
                <p style={{
                  fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
                  color: '#e2e8f0',
                  lineHeight: '1.8',
                  marginBottom: '2rem'
                }}>Custom WordPress websites and themes with professional design</p>
                <a href="mailto:sanskarashan1@gmail.com?subject=WordPress Projects Inquiry" style={{
                  padding: '1rem 2.5rem',
                  fontSize: '1.1rem',
                  fontWeight: '700',
                  color: '#fff',
                  background: 'linear-gradient(135deg, #21759b, #0087be)',
                  borderRadius: '50px',
                  boxShadow: '0 10px 30px rgba(33, 117, 155, 0.4)',
                  animation: 'glow 2s ease-in-out infinite',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease'
                }} onMouseEnter={(e) => {
                  e.target.style.transform = 'scale(1.1)';
                  e.target.style.boxShadow = '0 15px 40px rgba(33, 117, 155, 0.6)';
                }} onMouseLeave={(e) => {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.boxShadow = '0 10px 30px rgba(33, 117, 155, 0.4)';
                }}>
                  Email Me
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <polyline points="22,6 12,13 2,6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Coding Projects */}
            <a href="https://github.com/sanskarashan1-netizen" target="_blank" rel="noopener noreferrer" className="project-card" style={{
              position: 'relative',
              minHeight: '500px',
              borderRadius: '35px',
              overflow: 'hidden',
              background: 'linear-gradient(135deg, rgba(247, 223, 30, 0.2), rgba(255, 165, 0, 0.2))',
              border: '2px solid rgba(247, 223, 30, 0.4)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
              transition: 'all 0.5s ease',
              animation: 'scaleIn 0.8s ease 0.4s both',
              textDecoration: 'none',
              display: 'flex',
              flexDirection: 'column'
            }} onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-15px) scale(1.02)';
              e.currentTarget.style.boxShadow = '0 30px 80px rgba(247, 223, 30, 0.6)';
              e.currentTarget.style.borderColor = 'rgba(247, 223, 30, 0.8)';
            }} onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.5)';
              e.currentTarget.style.borderColor = 'rgba(247, 223, 30, 0.4)';
            }}>
              <div style={{
                flex: 1,
                background: 'linear-gradient(135deg, rgba(10, 10, 26, 0.9), rgba(30, 30, 20, 0.9))',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '2.5rem',
                textAlign: 'center'
              }}>
                <div style={{
                  marginBottom: '2rem',
                  animation: 'bounce 2s ease-in-out infinite'
                }}>
                  <svg width="100" height="100" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="24" height="24" rx="4" fill="url(#grad1)"/>
                    <path d="M8 8L4 12L8 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M16 8L20 12L16 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M14 6L10 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <defs>
                      <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{stopColor: '#f7df1e', stopOpacity: 1}} />
                        <stop offset="100%" style={{stopColor: '#ffa500', stopOpacity: 1}} />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <h3 style={{
                  fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
                  fontWeight: '800',
                  background: 'linear-gradient(135deg, #f7df1e, #ffa500)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  marginBottom: '1.2rem',
                  animation: 'pulse 2s ease-in-out infinite'
                }}>Coding Projects</h3>
                <p style={{
                  fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
                  color: '#e2e8f0',
                  lineHeight: '1.8',
                  marginBottom: '2rem'
                }}>Explore my coding projects and repositories on GitHub</p>
                <div style={{
                  padding: '1rem 2.5rem',
                  fontSize: '1.1rem',
                  fontWeight: '700',
                  color: '#000',
                  background: 'linear-gradient(135deg, #f7df1e, #ffa500)',
                  borderRadius: '50px',
                  boxShadow: '0 10px 30px rgba(247, 223, 30, 0.4)',
                  animation: 'glow 2s ease-in-out infinite',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.8rem'
                }}>
                  Explore Projects
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="black" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 0.297C5.37 0.297 0 5.67 0 12.297C0 17.6 3.438 22.097 8.205 23.682C8.805 23.795 9.025 23.424 9.025 23.105C9.025 22.82 9.015 22.065 9.01 21.065C5.672 21.789 4.968 19.455 4.968 19.455C4.422 18.07 3.633 17.7 3.633 17.7C2.546 16.956 3.717 16.971 3.717 16.971C4.922 17.055 5.555 18.207 5.555 18.207C6.625 20.042 8.364 19.512 9.05 19.205C9.158 18.429 9.467 17.9 9.81 17.6C7.145 17.3 4.344 16.268 4.344 11.67C4.344 10.36 4.809 9.29 5.579 8.45C5.444 8.147 5.039 6.927 5.684 5.274C5.684 5.274 6.689 4.952 8.984 6.504C9.944 6.237 10.964 6.105 11.984 6.099C13.004 6.105 14.024 6.237 14.984 6.504C17.264 4.952 18.269 5.274 18.269 5.274C18.914 6.927 18.509 8.147 18.389 8.45C19.154 9.29 19.619 10.36 19.619 11.67C19.619 16.28 16.814 17.295 14.144 17.59C14.564 17.95 14.954 18.686 14.954 19.81C14.954 21.416 14.939 22.706 14.939 23.096C14.939 23.411 15.149 23.786 15.764 23.666C20.565 22.092 24 17.592 24 12.297C24 5.67 18.627 0.297 12 0.297Z"/>
                  </svg>
                </div>
              </div>
            </a>
          </div>
        </section>

        {/* About Section */}
        <section id="about" style={{
          padding: '6rem 2rem',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            fontWeight: '900',
            textAlign: 'center',
            marginBottom: '4rem',
            background: 'linear-gradient(135deg, #4ecdc4, #45b7d1, #96ceb4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>👨‍💻 About Me</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '3rem',
            alignItems: 'start'
          }}>
            <div style={{
              background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(20, 30, 48, 0.8))',
              padding: '3rem',
              borderRadius: '25px',
              border: 'none',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)',
              animation: 'slideIn 0.8s ease both',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{
                width: '180px',
                height: '180px',
                margin: '0 auto 2rem',
                borderRadius: '50%',
                overflow: 'hidden',
                border: '5px solid #4ecdc4',
                boxShadow: '0 20px 40px rgba(78, 205, 196, 0.5)',
                animation: 'float 3s ease-in-out infinite',
                background: 'linear-gradient(135deg, #4ecdc4, #45b7d1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img 
                  src="/sanskar.png" 
                  alt="Sanskar Ashan" 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block'
                  }}
                />
              </div>
              <h3 style={{
                fontSize: '2rem',
                color: '#4ecdc4',
                marginBottom: '0.5rem',
                fontWeight: '800',
                textShadow: '0 0 20px rgba(78, 205, 196, 0.3)'
              }}>Sanskar Ashan</h3>
              <p style={{
                fontSize: '1.1rem',
                color: '#94a3b8',
                lineHeight: '1.8',
                marginBottom: '2rem',
                fontWeight: '500'
              }}>Passionate Developer & Designer<br/>Building Digital Experiences with Code & Creativity</p>
              <a href="https://socialmedia.nexcorealliance.com/sanskar.html" target="_blank" rel="noopener noreferrer" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.8rem',
                padding: '1rem 2rem',
                fontSize: '1rem',
                fontWeight: '700',
                color: '#fff',
                background: 'linear-gradient(135deg, #4ecdc4, #45b7d1)',
                border: 'none',
                borderRadius: '50px',
                textDecoration: 'none',
                transition: 'all 0.4s ease',
                boxShadow: '0 10px 30px rgba(78, 205, 196, 0.4)',
                animation: 'pulse 2s ease-in-out infinite'
              }} onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-5px) scale(1.05)';
                e.target.style.boxShadow = '0 15px 40px rgba(78, 205, 196, 0.6)';
              }} onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0) scale(1)';
                e.target.style.boxShadow = '0 10px 30px rgba(78, 205, 196, 0.4)';
              }}>
                <span style={{ fontSize: '1.3rem' }}>🌐</span>
                View Social Media
              </a>
            </div>
            <div style={{ animation: 'slideIn 0.8s ease 0.2s both' }}>
              {[
                { icon: '🎓', title: 'My Learning Journey', text: "Pursuing B.Voc in Artificial Intelligence & Machine Learning, I'm passionate about building intelligent solutions and staying ahead in the rapidly evolving tech landscape." },
                { icon: '📚', title: 'Education', text: '10th Grade: 60% | 12th Grade: 58%' },
                { icon: '💡', title: 'What I Do', text: 'Creating responsive websites, designing intuitive user interfaces, and building modern web applications with cutting-edge technologies.' },
                { icon: '🚀', title: 'My Vision', text: 'Combining creativity with technology to deliver exceptional digital experiences that make a real impact.' }
              ].map((item, i) => (
                <div key={i} style={{
                  background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.6), rgba(20, 30, 48, 0.6))',
                  padding: '2rem',
                  borderRadius: '20px',
                  marginBottom: '1.5rem',
                  border: '2px solid rgba(78, 205, 196, 0.2)',
                  transition: 'all 0.3s ease',
                  animation: `slideIn 0.6s ease ${0.4 + i * 0.1}s both`
                }} onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateX(10px)';
                  e.currentTarget.style.borderColor = 'rgba(78, 205, 196, 0.5)';
                }} onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateX(0)';
                  e.currentTarget.style.borderColor = 'rgba(78, 205, 196, 0.2)';
                }}>
                  <div style={{
                    fontSize: '2.5rem',
                    marginBottom: '1rem'
                  }}>{item.icon}</div>
                  <h4 style={{
                    fontSize: '1.5rem',
                    color: '#4ecdc4',
                    marginBottom: '0.8rem',
                    fontWeight: '700'
                  }}>{item.title}</h4>
                  <p style={{
                    fontSize: '1.1rem',
                    color: '#94a3b8',
                    lineHeight: '1.6'
                  }}>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" style={{
          padding: '6rem 2rem 8rem',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            fontWeight: '900',
            textAlign: 'center',
            marginBottom: '4rem',
            background: 'linear-gradient(135deg, #4ecdc4, #45b7d1, #96ceb4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem'
          }}>
            <svg width="50" height="50" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="#4ecdc4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              <polyline points="22,6 12,13 2,6" stroke="#4ecdc4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            </svg>
            Get In Touch
          </h2>
          <p style={{
            fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
            color: '#e2e8f0',
            textAlign: 'center',
            marginBottom: '4rem',
            maxWidth: '700px',
            margin: '0 auto 4rem'
          }}>Get in touch for collaboration opportunities.</p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem'
          }}>
            {[
              { 
                icon: (
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="#4ecdc4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                    <polyline points="22,6 12,13 2,6" stroke="#4ecdc4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                  </svg>
                ), 
                title: 'Email', 
                info: 'sanskarashan1@gmail.com', 
                href: 'mailto:sanskarashan1@gmail.com', 
                clickable: true 
              },
              { 
                icon: (
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22 16.92V19.92C22.0011 20.1985 21.9441 20.4742 21.8325 20.7293C21.7209 20.9845 21.5573 21.2136 21.3521 21.4019C21.1468 21.5901 20.9046 21.7335 20.6407 21.8227C20.3769 21.9119 20.0974 21.9451 19.82 21.92C16.7428 21.5856 13.787 20.5341 11.19 18.85C8.77382 17.3147 6.72533 15.2662 5.18999 12.85C3.49997 10.2412 2.44824 7.27099 2.11999 4.18C2.095 3.90347 2.12787 3.62476 2.21649 3.36162C2.30512 3.09849 2.44756 2.85669 2.63476 2.65162C2.82196 2.44655 3.0498 2.28271 3.30379 2.17052C3.55777 2.05833 3.83233 2.00026 4.10999 2H7.10999C7.59344 1.99522 8.06544 2.16708 8.43785 2.48353C8.81026 2.79999 9.06708 3.23945 9.15999 3.72C9.33657 4.68007 9.63248 5.61273 10.04 6.5C10.2 6.89 10.19 7.33 10.01 7.72L8.81999 9.53C10.1819 11.8399 12.1601 13.8181 14.47 15.18L16.28 13.99C16.67 13.81 17.11 13.8 17.5 13.96C18.3873 14.3675 19.3199 14.6634 20.28 14.84C20.7658 14.9334 21.2094 15.1938 21.5265 15.5708C21.8437 15.9479 22.0122 16.4201 22 16.92Z" stroke="#4ecdc4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                  </svg>
                ), 
                title: 'Phone', 
                info: '+91 9082903203', 
                clickable: false 
              },
              { 
                icon: (
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="#4ecdc4" strokeWidth="2" fill="none"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" stroke="#4ecdc4" strokeWidth="2" fill="none"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="#4ecdc4" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                ), 
                title: 'Instagram', 
                info: '@sanskar.___30', 
                clickable: false 
              },
              { 
                icon: (
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="#4ecdc4" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20.447 20.452H16.893V14.883C16.893 13.555 16.866 11.846 15.041 11.846C13.188 11.846 12.905 13.291 12.905 14.785V20.452H9.351V9H12.765V10.561H12.811C13.288 9.661 14.448 8.711 16.181 8.711C19.782 8.711 20.448 11.081 20.448 14.166V20.452H20.447ZM5.337 7.433C4.193 7.433 3.274 6.507 3.274 5.368C3.274 4.23 4.194 3.305 5.337 3.305C6.477 3.305 7.401 4.23 7.401 5.368C7.401 6.507 6.476 7.433 5.337 7.433ZM7.119 20.452H3.555V9H7.119V20.452ZM22.225 0H1.771C0.792 0 0 0.774 0 1.729V22.271C0 23.227 0.792 24 1.771 24H22.222C23.2 24 24 23.227 24 22.271V1.729C24 0.774 23.2 0 22.222 0H22.225Z"/>
                  </svg>
                ), 
                title: 'LinkedIn', 
                info: 'Sanskar Ashan', 
                href: 'https://www.linkedin.com/in/sanskar-ashan', 
                clickable: true 
              },
              { 
                icon: (
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="#4ecdc4" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 0.297C5.37 0.297 0 5.67 0 12.297C0 17.6 3.438 22.097 8.205 23.682C8.805 23.795 9.025 23.424 9.025 23.105C9.025 22.82 9.015 22.065 9.01 21.065C5.672 21.789 4.968 19.455 4.968 19.455C4.422 18.07 3.633 17.7 3.633 17.7C2.546 16.956 3.717 16.971 3.717 16.971C4.922 17.055 5.555 18.207 5.555 18.207C6.625 20.042 8.364 19.512 9.05 19.205C9.158 18.429 9.467 17.9 9.81 17.6C7.145 17.3 4.344 16.268 4.344 11.67C4.344 10.36 4.809 9.29 5.579 8.45C5.444 8.147 5.039 6.927 5.684 5.274C5.684 5.274 6.689 4.952 8.984 6.504C9.944 6.237 10.964 6.105 11.984 6.099C13.004 6.105 14.024 6.237 14.984 6.504C17.264 4.952 18.269 5.274 18.269 5.274C18.914 6.927 18.509 8.147 18.389 8.45C19.154 9.29 19.619 10.36 19.619 11.67C19.619 16.28 16.814 17.295 14.144 17.59C14.564 17.95 14.954 18.686 14.954 19.81C14.954 21.416 14.939 22.706 14.939 23.096C14.939 23.411 15.149 23.786 15.764 23.666C20.565 22.092 24 17.592 24 12.297C24 5.67 18.627 0.297 12 0.297Z"/>
                  </svg>
                ), 
                title: 'GitHub', 
                info: 'View My Projects', 
                href: 'https://github.com/sanskarashan1-netizen/portfolio-sanskar30', 
                clickable: true 
              }
            ].map((contact, i) => {
              const Card = contact.clickable ? 'a' : 'div';
              return (
                <Card key={i} {...(contact.clickable ? { href: contact.href, target: '_blank', rel: 'noopener noreferrer' } : {})} style={{
                  background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(20, 30, 48, 0.8))',
                  padding: '2.5rem',
                  borderRadius: '20px',
                  border: 'none',
                  boxShadow: '0 15px 40px rgba(0, 0, 0, 0.3)',
                  transition: 'all 0.4s ease',
                  cursor: contact.clickable ? 'pointer' : 'default',
                  textDecoration: 'none',
                  display: 'block',
                  animation: `scaleIn 0.6s ease ${i * 0.1}s both`
                }} onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px) scale(1.03)';
                  e.currentTarget.style.boxShadow = '0 25px 60px rgba(0, 0, 0, 0.4)';
                }} onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.3)';
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.5rem',
                    textAlign: 'center',
                    animation: `bounce 2s ease-in-out infinite ${i * 0.2}s`,
                    filter: 'drop-shadow(0 0 15px rgba(78, 205, 196, 0.5))'
                  }}>{contact.icon}</div>
                  <h3 style={{
                    fontSize: '1.5rem',
                    color: '#4ecdc4',
                    marginBottom: '1rem',
                    fontWeight: '700',
                    textAlign: 'center'
                  }}>{contact.title}</h3>
                  <p style={{
                    fontSize: '1.1rem',
                    color: '#94a3b8',
                    textAlign: 'center',
                    wordBreak: 'break-word'
                  }}>{contact.info}</p>
                </Card>
              );
            })}
          </div>
        </section>
      </main>

      {/* Modal */}
      {showModal && (
        <div onClick={closeModal} style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.95)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          cursor: 'pointer',
          animation: 'fadeIn 0.3s ease'
        }}>
          <div style={{
            position: 'relative',
            maxWidth: '95%',
            maxHeight: '95%',
            animation: 'scaleIn 0.5s ease'
          }}>
            <img src={modalImage} alt="Project" onClick={(e) => e.stopPropagation()} style={{
              maxWidth: '100%',
              maxHeight: '90vh',
              objectFit: 'contain',
              borderRadius: '20px',
              boxShadow: '0 30px 100px rgba(0, 0, 0, 0.8)',
              border: '3px solid rgba(78, 205, 196, 0.3)'
            }} />
            <button onClick={closeModal} style={{
              position: 'absolute',
              top: '-60px',
              right: '0',
              width: '50px',
              height: '50px',
              background: 'linear-gradient(135deg, rgba(255, 107, 107, 0.9), rgba(242, 78, 30, 0.9))',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '50%',
              color: '#fff',
              fontSize: '1.8rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.3s ease',
              boxShadow: '0 10px 30px rgba(255, 107, 107, 0.4)',
              animation: 'rotateIn 0.6s ease'
            }} onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.2) rotate(90deg)';
              e.target.style.boxShadow = '0 15px 40px rgba(255, 107, 107, 0.6)';
            }} onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1) rotate(0deg)';
              e.target.style.boxShadow = '0 10px 30px rgba(255, 107, 107, 0.4)';
            }}>✕</button>
          </div>
        </div>
      )}
    </>
  );
}
