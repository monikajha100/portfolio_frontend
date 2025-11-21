import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 600);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 600);
    };

    window.addEventListener('resize', handleResize);
    
    // Cleanup listener on unmount
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header
      style={{
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        justifyContent: isMobile ? 'flex-start' : 'space-between',
        alignItems: 'center',
        background: 'linear-gradient(to right, #000, #333)',
        color: 'white',
        padding: isMobile ? '10px' : '20px',
        transition: 'all 0.3s ease-in-out',
        borderBottom: '2px solid #4CAF50',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      }}
    >
      <h1
        style={{
          margin: '0',
          fontSize: isMobile ? '20px' : '24px',
          fontWeight: 'bold',
          marginBottom: isMobile ? '10px' : '0',
        }}
      >
        My Portfolio
      </h1>

      <nav
        style={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          gap: isMobile ? '10px' : '15px',
          width: isMobile ? '100%' : 'auto',
        }}
      >
        {[
          { label: 'Hero', href: '#hero' },
          { label: 'Skills', href: '#skills' },
          { label: 'Projects', href: '#experience' },
          { label: 'Education', href: '#education' },
          { label: 'Contact', href: '#contact' },
        ].map((link) => (
          <a
            key={link.label}
            href={link.href}
            style={{
              color: 'white',
              textDecoration: 'none',
              fontSize: isMobile ? '16px' : '18px',
              padding: isMobile ? '8px 8px' : '5px 8px',
              borderRadius: '5px',
              textAlign: isMobile ? 'center' : 'left',
              width: isMobile ? '90%' : 'auto',
              transition: 'background-color 0.3s, color 0.3s',
              display: 'block',
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = '#4CAF50';
              e.target.style.color = '#000';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = 'white';
            }}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
};

export default Header;
