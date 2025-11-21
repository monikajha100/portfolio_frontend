import React from 'react';


const Experience = () => {
    const experiences = [
        {
            company: 'TechHelp4U Community (Volunteer)',
            position: 'Technical Head & Team Lead (Full Stack Developer)',
            duration: 'July 2025 - Ongoing',
            description:
    'Contributing as a Technical Head & Team Lead in an open community platform. Guiding team members on full-stack projects, reviewing code, and helping implement real-world features using React, Node.js, and other modern web technologies.',
// link: 'https://techhelp4u.example.com' // Add actual link if available
        },
        {
            company: 'Souranjh Technology',
            position: 'Full-Stack Developer Intern',
            duration: 'Sep 2024 - Oct 2024',
            description:
                'Built and deployed RESTful APIs using Node.js. Collaborated with the team to enhance application performance and implement new features in React.',
            // link: 'https://www.souranjh.com'
        },
        {
            company: 'Numeric Infosys',
            position: 'Junior Web Developer',
            duration: 'Nov 2024 - Apr 2025',
            description:
                'Built and deployed RESTful APIs using Node.js. Collaborated with the team to enhance application performance and implement new features in React.',
            // link: ''
        },
    ];

    return (
        <section
            id="experience"
            style={{
                alignItems: 'center',
                padding: '80px 20px',
                background: '#181818',
                color: '#fff',
            }}
        >
            <h1
                style={{
                    fontSize: '2.0rem',
                    marginBottom: '40px',
                    textAlign: 'center',
                    color: 'white',
                }}
            >
                Experience
            </h1>

            <div
                className="experience-container"
                style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '40px',
                    flexWrap: 'wrap',
                }}
            >
                {experiences.map((exp, index) => (
                    <div
                        key={index}
                        className="experience"
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            padding: '20px',
                            borderRadius: '12px',
                            boxShadow: '0 0 10px rgba(255,255,255,0.2)',
                            transition:
                                'transform 0.3s ease-in-out, outline-color 0.3s',
                            textAlign: 'center',
                            width: '600px',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'scale(1.05)';
                            e.currentTarget.style.outlineColor = '#f3a847';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'scale(1)';
                            e.currentTarget.style.outlineColor = '#0a74da';
                        }}
                    >
                        <h3
                            style={{
                                fontSize: '1.8rem',
                                color: '#0a74da',
                                marginBottom: '10px',
                            }}
                        >
                            {exp.position}
                        </h3>
                        <h4
                            style={{
                                fontSize: '1.5rem',
                                color: '#f3a847',
                                marginBottom: '15px',
                            }}
                        >
                            {exp.company}
                        </h4>
                        <p
                            style={{
                                fontSize: '1rem',
                                color: '#ccc',
                                marginBottom: '20px',
                            }}
                        >
                            <strong>Duration:</strong> {exp.duration}
                        </p>
                        <p
                            style={{
                                fontSize: '1.1rem',
                                lineHeight: '1.6',
                                color: '#bbb',
                            }}
                        >
                            {exp.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
