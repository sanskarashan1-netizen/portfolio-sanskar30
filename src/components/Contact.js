'use client'
import Navbar from './Navbar'

export default function Contact() {
  return (
    <>
      <style>{`
        @keyframes zoomIn {
          from { opacity: 0; transform: scale(0.5); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }
        
        /* Responsive Design */
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          .contact-card {
            min-height: 70px !important;
            padding: 1.2rem !important;
          }
          .contact-heading {
            font-size: clamp(1.8rem, 5vw, 2.5rem) !important;
          }
          .contact-description {
            font-size: clamp(0.9rem, 2.5vw, 1.1rem) !important;
          }
        }
        
        @media (max-width: 480px) {
          .contact-container {
            padding: 1.5rem 0.5rem !important;
          }
          .contact-card {
            min-height: 60px !important;
            padding: 1rem !important;
            gap: 1rem !important;
          }
          .contact-card h3 {
            font-size: 1rem !important;
          }
          .contact-card p {
            font-size: 0.85rem !important;
            word-break: break-all;
          }
          .contact-heading {
            font-size: 1.8rem !important;
            margin-bottom: 1.5rem !important;
          }
          .contact-description {
            font-size: 0.95rem !important;
            margin-bottom: 3rem !important;
          }
        }
        
        @media (max-width: 360px) {
          .contact-container {
            padding: 1rem 0.25rem !important;
          }
          .contact-card {
            padding: 0.8rem !important;
            gap: 0.8rem !important;
          }
          .contact-heading {
            font-size: 1.5rem !important;
          }
        }
      `}</style>
      <main style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'
      }}>
        <Navbar currentPage="contact" />
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          padding: 'clamp(1rem, 3vw, 2rem) clamp(0.5rem, 2vw, 2rem)',
          textAlign: 'center',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center'
        }}
        className="contact-container"
        >
          <div style={{
            animation: 'zoomIn 1s ease-out'
          }}>
            <h1 style={{
              fontSize: 'clamp(2rem, 6vw, 3rem)',
              marginBottom: '1rem',
              color: '#64ffda',
              fontWeight: '700',
              textShadow: '0 0 20px rgba(100, 255, 218, 0.8)'
            }}
            className="contact-heading"
            >
              Get In Touch
            </h1>
          </div>

          <div style={{
            animation: 'fadeInUp 1s ease-out 0.3s both'
          }}>
            <p style={{
              fontSize: '1.1rem',
              color: '#ccd6f6',
              marginBottom: '2.5rem',
              lineHeight: '1.6',
              textShadow: '0 0 20px rgba(204, 214, 246, 0.5)'
            }}>
              Get in touch for collaboration opportunities.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
            alignItems: 'center',
            maxWidth: '1000px',
            margin: '0 auto'
          }}>
            {[
              {
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <polyline points="22,6 12,13 2,6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ),
                title: 'Email',
                info: 'sanskarashan1@gmail.com',
                delay: '0.6s'
              },
              {
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22 16.92V19.92C22.0011 20.1985 21.9441 20.4742 21.8325 20.7293C21.7209 20.9845 21.5573 21.2136 21.3521 21.4019C21.1468 21.5901 20.9046 21.7335 20.6407 21.8227C20.3769 21.9119 20.0974 21.9451 19.82 21.92C16.7428 21.5856 13.787 20.5341 11.19 18.85C8.77382 17.3147 6.72533 15.2662 5.18999 12.85C3.49997 10.2412 2.44824 7.27099 2.11999 4.18C2.095 3.90347 2.12787 3.62476 2.21649 3.36162C2.30512 3.09849 2.44756 2.85669 2.63476 2.65162C2.82196 2.44655 3.0498 2.28271 3.30379 2.17052C3.55777 2.05833 3.83233 2.00026 4.10999 2H7.10999C7.59344 1.99522 8.06544 2.16708 8.43785 2.48353C8.81026 2.79999 9.06708 3.23945 9.15999 3.72C9.33657 4.68007 9.63248 5.61273 10.04 6.5C10.2 6.89 10.19 7.33 10.01 7.72L8.81999 9.53C10.1819 11.8399 12.1601 13.8181 14.47 15.18L16.28 13.99C16.67 13.81 17.11 13.8 17.5 13.96C18.3873 14.3675 19.3199 14.6634 20.28 14.84C20.7658 14.9334 21.2094 15.1938 21.5265 15.5708C21.8437 15.9479 22.0122 16.4201 22 16.92Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ),
                title: 'Phone',
                info: '+91 9082903203',
                delay: '0.9s'
              },
              {
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="white" strokeWidth="2" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" stroke="white" strokeWidth="2" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="white" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                ),
                title: 'Instagram',
                info: '@sanskar.___30',
                delay: '1.2s'
              },
              {
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20.447 20.452H16.893V14.883C16.893 13.555 16.866 11.846 15.041 11.846C13.188 11.846 12.905 13.291 12.905 14.785V20.452H9.351V9H12.765V10.561H12.811C13.288 9.661 14.448 8.711 16.181 8.711C19.782 8.711 20.448 11.081 20.448 14.166V20.452H20.447ZM5.337 7.433C4.193 7.433 3.274 6.507 3.274 5.368C3.274 4.23 4.194 3.305 5.337 3.305C6.477 3.305 7.401 4.23 7.401 5.368C7.401 6.507 6.476 7.433 5.337 7.433ZM7.119 20.452H3.555V9H7.119V20.452ZM22.225 0H1.771C0.792 0 0 0.774 0 1.729V22.271C0 23.227 0.792 24 1.771 24H22.222C23.2 24 24 23.227 24 22.271V1.729C24 0.774 23.2 0 22.222 0H22.225Z" />
                  </svg>
                ),
                title: 'Linkedin',
                info: 'Sanskar Ashan | LinkedIn',
                delay: '1.5s'
              },
              {
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 0.297C5.37 0.297 0 5.67 0 12.297C0 17.6 3.438 22.097 8.205 23.682C8.805 23.795 9.025 23.424 9.025 23.105C9.025 22.82 9.015 22.065 9.01 21.065C5.672 21.789 4.968 19.455 4.968 19.455C4.422 18.07 3.633 17.7 3.633 17.7C2.546 16.956 3.717 16.971 3.717 16.971C4.922 17.055 5.555 18.207 5.555 18.207C6.625 20.042 8.364 19.512 9.05 19.205C9.158 18.429 9.467 17.9 9.81 17.6C7.145 17.3 4.344 16.268 4.344 11.67C4.344 10.36 4.809 9.29 5.579 8.45C5.444 8.147 5.039 6.927 5.684 5.274C5.684 5.274 6.689 4.952 8.984 6.504C9.944 6.237 10.964 6.105 11.984 6.099C13.004 6.105 14.024 6.237 14.984 6.504C17.264 4.952 18.269 5.274 18.269 5.274C18.914 6.927 18.509 8.147 18.389 8.45C19.154 9.29 19.619 10.36 19.619 11.67C19.619 16.28 16.814 17.295 14.144 17.59C14.564 17.95 14.954 18.686 14.954 19.81C14.954 21.416 14.939 22.706 14.939 23.096C14.939 23.411 15.149 23.786 15.764 23.666C20.565 22.092 24 17.592 24 12.297C24 5.67 18.627 0.297 12 0.297Z" />
                  </svg>
                ),
                title: 'GitHub',
                info: 'View My Projects',
                delay: '1.8s'
              }
            ].map((contact) => {
              const isClickable = contact.title === 'GitHub' || contact.title === 'Email' || contact.title === 'LinkedIn';
              const getHref = () => {
                if (contact.title === 'GitHub') return 'https://github.com/sanskarashan1-netizen/portfolio-sanskar30';
                if (contact.title === 'Email') return `mailto:${contact.info}`;
                if (contact.title === 'LinkedIn') return 'https://www.linkedin.com/in/sanskar-ashan';
                return null;
              };

              const CardContent = () => (
                <>
                  <div style={{
                    fontSize: '2rem',
                    animation: `bounce 2s infinite ${parseFloat(contact.delay) + 0.5}s`,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    minWidth: '50px'
                  }}>
                    {contact.icon}
                  </div>

                  <div style={{ flex: 1 }}>
                    <h3 style={{
                      margin: '0 0 0.3rem 0',
                      color: '#ccd6f6',
                      fontSize: '1.1rem',
                      fontWeight: '600'
                    }}>
                      {contact.title}
                    </h3>
                    <p style={{
                      margin: 0,
                      color: '#8892b0',
                      fontSize: '0.9rem',
                      wordBreak: 'break-all'
                    }}>
                      {contact.info}
                    </p>
                  </div>
                </>
              );

              const cardStyles = {
                background: 'linear-gradient(145deg, #112240 0%, #1d2951 100%)',
                padding: '1.2rem 1.5rem',
                borderRadius: '15px',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(100, 255, 218, 0.1)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                animation: `slideInUp 1s ease-out ${contact.delay} both`,
                transition: 'all 0.3s ease',
                cursor: isClickable ? 'pointer' : 'default',
                display: 'flex',
                alignItems: 'center',
                gap: '1.2rem',
                minHeight: '70px',
                textDecoration: 'none'
              };

              const handleMouseEnter = (e) => {
                e.currentTarget.style.transform = 'translateY(-5px) scale(1.02)';
                e.currentTarget.style.background = 'linear-gradient(145deg, #1d2951 0%, #233554 100%)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(100, 255, 218, 0.2)';
              };

              const handleMouseLeave = (e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.background = 'linear-gradient(145deg, #112240 0%, #1d2951 100%)';
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.3)';
              };

              if (isClickable) {
                return (
                  <a
                    key={contact.title}
                    href={getHref()}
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
      </main>
    </>
  )
}