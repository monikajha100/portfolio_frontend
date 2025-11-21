import React from 'react';

const About = () => {
    return (
        <section
            style={{
                padding: '50px',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                background: 'linear-gradient(to right, #000, #333)',
                flexDirection: 'row',
                justifyContent: 'space-between',
                gap: '30px',
            }}
        >
            {/* Left Column: Image */}
            <div style={{ flex: 1, padding: '20px' }}>
                <img
                    src="/premium_photo-1663954864634-b4280c0cc994.avif"  // Corrected path for public folder
                    alt="Monika Jha"
                    style={{
                        width: '100%',
                        borderRadius: '15px',
                        objectFit: 'cover', // Ensures the image fits well
                    }}
                />
            </div>

            {/* Right Column: Text */}
            <div style={{ flex: 2, padding: '20px', textAlign: 'left' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>About Me</h2>
                <p style={{ fontSize: '1.2rem', lineHeight: '1.6' }}>
                    Hi! I'm <strong>Monika Jha</strong>, a passionate full-stack web developer dedicated to creating
                    user-friendly, responsive, and accessible web applications. I specialize in technologies like
                    React, Node.js, and MongoDB. My goal is to deliver solutions that make a real impact.
                </p>
            </div>
        </section>
    );
};

export default About;
