import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 600);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 600);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section
      style={{
        color: 'white',
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: isMobile ? 'center' : 'left', // center on mobile
        flexDirection: isMobile ? 'column' : 'row', // stack vertically on mobile
        background: 'linear-gradient(to right, #000, #333)',
        padding: isMobile ? '20px 10px' : '0 20px',
        gap: isMobile ? '20px' : '0', // spacing between divs on mobile
      }}
    >
      {/* Left Side: Text Content */}
     <div style={{ flex: 1 }}>
  <h1
    style={{
      fontSize: isMobile ? '2.5rem' : '3rem',
      fontWeight: '600',
      marginBottom: '10px',
      fontFamily: 'Playfair Display',
      textTransform: 'uppercase',
    }}
  >
    Monika Jha
  </h1>
  <p style={{ fontSize: isMobile ? '0.9rem' : '1rem', marginBottom: '30px' }}>
    Full-Stack Web Developer | Passionate About Building User-Friendly Applications
  </p>

  {/* Resume Download Button */}
 
</div>


      {/* Right Side: Image */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          width: isMobile ? '100%' : 'auto',
        }}
      >
        <img
          src="avataaars.png" // Replace with your image path
          alt="Monika Jha"
          style={{
            borderRadius: '50%',
            width: isMobile ? '200px' : '280px',
            height: isMobile ? '200px' : '300px',
            objectFit: 'cover',
            border: '3px solid white',
          }}
        />
      </div>
    </section>
  );
};

export default Hero;
