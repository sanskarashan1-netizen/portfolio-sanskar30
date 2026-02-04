'use client'
import Link from 'next/link'

export default function Navbar({ currentPage }) {
  const navbarStyles = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 'clamp(0.8rem, 2vw, 1.2rem) clamp(1rem, 3vw, 3rem)',
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
    backdropFilter: 'blur(20px)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    transition: 'all 0.3s ease',
    borderBottom: '1px solid rgba(78, 205, 196, 0.2)',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
  };

  const brandStyles = {
    fontSize: 'clamp(1.2rem, 4vw, 2rem)', 
    fontWeight: '800',
    color: '#fff',
    letterSpacing: '1px',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    textShadow: '0 0 20px rgba(78, 205, 196, 0.5)'
  };

  const linksContainerStyles = {
    display: 'flex', 
    gap: 'clamp(0.8rem, 2vw, 1.5rem)',
    flexWrap: 'wrap'
  };

  return (
    <>
      <style>{`
        @keyframes smoothGlow {
          0%, 100% { text-shadow: 0 0 20px rgba(78, 205, 196, 0.5); }
          50% { text-shadow: 0 0 30px rgba(78, 205, 196, 0.8); }
        }
        @keyframes smoothFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-2px); }
        }
        
        /* Navbar Responsive */
        @media (max-width: 768px) {
          .navbar-mobile {
            padding: 0.8rem 1rem !important;
          }
          .brand-mobile {
            font-size: 1.4rem !important;
          }
          .nav-links {
            gap: 1rem !important;
          }
          .nav-link {
            font-size: 0.9rem !important;
            padding: 0.4rem 0.8rem !important;
          }
        }
        
        @media (max-width: 480px) {
          .navbar-mobile {
            padding: 0.6rem 0.5rem !important;
            flex-direction: column !important;
            gap: 1rem !important;
          }
          .brand-mobile {
            font-size: 1.2rem !important;
          }
          .nav-links {
            gap: 0.8rem !important;
            justify-content: center !important;
          }
          .nav-link {
            font-size: 0.85rem !important;
            padding: 0.3rem 0.6rem !important;
          }
        }
      `}</style>
      <nav style={navbarStyles} className="navbar-mobile">
        <div 
          style={brandStyles}
          className="brand-mobile"
          onMouseEnter={(e) => {
            e.target.style.animation = 'smoothGlow 1.5s ease-in-out infinite';
            e.target.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.target.style.animation = 'none';
            e.target.style.transform = 'scale(1)';
          }}
        >
          Sanskar Ashan
        </div>
        <div style={linksContainerStyles} className="nav-links">
          {['Home', 'About', 'Contact'].map((item, index) => {
            const href = item === 'Home' ? '/' : `/${item.toLowerCase()}`;
            const isActive = currentPage === item.toLowerCase() || (currentPage === 'home' && item === 'Home');
            
            return (
              <Link 
                key={item}
                href={href} 
                style={{ 
                  textDecoration: 'none', 
                  color: isActive ? '#4ecdc4' : '#fff',
                  fontWeight: isActive ? '600' : '400',
                  fontSize: '1.1rem',
                  padding: '0.8rem 1.5rem',
                  borderRadius: '25px',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  backgroundColor: isActive ? 'rgba(78, 205, 196, 0.15)' : 'transparent',
                  border: isActive ? '1px solid rgba(78, 205, 196, 0.3)' : '1px solid transparent',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-3px)';
                  e.target.style.color = '#4ecdc4';
                  e.target.style.backgroundColor = 'rgba(78, 205, 196, 0.2)';
                  e.target.style.boxShadow = '0 8px 25px rgba(78, 205, 196, 0.3)';
                  e.target.style.borderColor = 'rgba(78, 205, 196, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.color = isActive ? '#4ecdc4' : '#fff';
                  e.target.style.backgroundColor = isActive ? 'rgba(78, 205, 196, 0.15)' : 'transparent';
                  e.target.style.boxShadow = 'none';
                  e.target.style.borderColor = isActive ? 'rgba(78, 205, 196, 0.3)' : 'transparent';
                }}
              >
                {item}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  )
}