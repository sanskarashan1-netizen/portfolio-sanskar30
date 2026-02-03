'use client'
import Navbar from './Navbar'

export default function Contact() {
  return (
    <main style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      position: 'relative'
    }}>
      <Navbar currentPage="contact" />
      <div style={{
        maxWidth: '600px',
        margin: '0 auto',
        padding: '4rem 2rem',
        textAlign: 'center'
      }}>
        <div style={{
          animation: 'zoomIn 1s ease-out'
        }}>
          <h1 style={{ 
            fontSize: '3rem', 
            marginBottom: '2rem',
            color: 'white',
            fontWeight: '700',
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
          }}>
            Get In Touch
          </h1>
        </div>
        
        <div style={{
          animation: 'fadeInUp 1s ease-out 0.3s both'
        }}>
          <p style={{ 
            fontSize: '1.2rem', 
            color: 'rgba(255,255,255,0.9)',
            marginBottom: '4rem',
            lineHeight: '1.6',
            textShadow: '1px 1px 2px rgba(0,0,0,0.2)'
          }}>
            Get in touch for collaboration opportunities.
          </p>
        </div>

        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '2rem',
          alignItems: 'center'
        }}>
          {[
            { icon: '📧', title: 'Email', info: 'sanskar.ashan@email.com', delay: '0.6s' },
            { icon: '💼', title: 'LinkedIn', info: 'linkedin.com/in/sanskar-ashan', delay: '0.9s' },
            { icon: '🐙', title: 'GitHub', info: 'github.com/sanskar-ashan', delay: '1.2s' }
          ].map((contact, index) => (
            <div 
              key={contact.title}
              style={{ 
                background: 'rgba(255, 255, 255, 0.15)',
                padding: '2rem 2.5rem', 
                borderRadius: '20px',
                minWidth: '300px',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.2)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                animation: `slideInUp 1s ease-out ${contact.delay} both`,
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px) scale(1.05)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.1)';
              }}
            >
              <div style={{
                fontSize: '2.5rem',
                marginBottom: '1rem',
                animation: `bounce 2s infinite ${parseFloat(contact.delay) + 0.5}s`
              }}>
                {contact.icon}
              </div>
              <h3 style={{ 
                margin: '0 0 0.5rem 0', 
                color: 'white',
                fontSize: '1.3rem',
                fontWeight: '600'
              }}>
                {contact.title}
              </h3>
              <p style={{ 
                margin: 0, 
                color: 'rgba(255,255,255,0.8)',
                fontSize: '1rem'
              }}>
                {contact.info}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      <style jsx>{`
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
      `}</style>
    </main>
  )
}