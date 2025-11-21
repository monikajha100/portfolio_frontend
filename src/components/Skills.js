import React from 'react';
import { FaReact, FaNodeJs, FaJs, FaCss3Alt, FaHtml5, FaGithub } from 'react-icons/fa';
import { MdStorage } from 'react-icons/md';  // Using MdStorage for database (MySQL)

// List of skills with rating and icons
const skills = [
    { name: 'React', icon: <FaReact size={60} color="#61dafb" />, level: 90, color: '#61dafb' },
    { name: 'Node.js', icon: <FaNodeJs size={60} color="#8cc84b" />, level: 80, color: '#8cc84b' },
    { name: 'MongoDB', icon: <MdStorage size={60} color="#47a248" />, level: 70, color: '#47a248' }, // Using MdStorage for MongoDB
    { name: 'JavaScript', icon: <FaJs size={60} color="#f0db4f" />, level: 85, color: '#f0db4f' },
    { name: 'CSS3', icon: <FaCss3Alt size={60} color="#2965f1" />, level: 75, color: '#2965f1' },
    { name: 'HTML5', icon: <FaHtml5 size={60} color="#e34f26" />, level: 80, color: '#e34f26' },
    { name: 'MySQL', icon: <MdStorage size={60} color="#4479a1" />, level: 80, color: '#4479a1' },  // Corrected MySQL icon
    { name: 'GitHub', icon: <FaGithub size={60} color="#333" />, level: 90, color: '#333' },
];

const Skills = () => {
    return (
        <section style={{
            padding: '100px 20px',
            background: '#1a1a1a',
            color: 'white',
            textAlign: 'center',
            borderTop: '8px solid #f3a847',
        }}>
            <h2 style={{
                fontSize: '2.0rem',
                marginBottom: '50px',
                color: 'white',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                fontWeight: '700',
                textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)', 
                
            }}>
                My Skills
            </h2>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                gap: '40px',
                justifyItems: 'center',
                marginTop: '30px',
            }}>
                {skills.map((skill, index) => (
                    <div key={index} style={{
                        padding: '30px',
                        borderRadius: '20px',
                        textAlign: 'center',
                        cursor: 'pointer',
                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                        
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'scale(1.05)';
                            e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'scale(1)';
                            e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.2)';
                        }}>

                        <div style={{ marginBottom: '10px' }}>
                            {skill.icon}
                        </div>

                        <h3 style={{
                            fontSize: '1.0rem',
                            fontWeight: '600',
                            marginBottom: '15px',
                            color: '#fff',
                            textTransform: 'uppercase',
                            letterSpacing: '1px',
                        }}>
                            {skill.name}
                        </h3>

                        <div style={{
                            width: '100%',
                            backgroundColor: '#444',
                            borderRadius: '10px',
                            marginTop: '15px',
                            height: '5px',
                        }}>
                            <div style={{
                                width: `${skill.level}%`,
                                height: '100%',
                                backgroundColor: skill.color,
                                borderRadius: '10px',
                                transition: 'width 0.3s ease',
                            }}></div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
