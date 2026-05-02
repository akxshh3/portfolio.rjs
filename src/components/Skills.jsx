import React, { useState } from 'react';
import { motion } from 'framer-motion';

const skills = [
  { name: "HTML", color: "#FCE4EC", code: "P-01", icon: "🌐" },
  { name: "CSS", color: "#F8BBD0", code: "P-02", icon: "🎨" },
  { name: "JS", color: "#F48FB1", code: "P-03", icon: "⚡" },
  { name: "React", color: "#F06292", code: "P-04", icon: "⚛️" },
  { name: "Node", color: "#EC407A", code: "P-05", icon: "🟢" },
  { name: "Java", color: "#E91E63", code: "P-06", icon: "☕" },
  { name: "Python", color: "#D81B60", code: "P-07", icon: "🐍" },
  { name: "Spring", color: "#C2185B", code: "P-08", icon: "🍃" },
  { name: "Vercel", color: "#CE93D8", code: "P-09", icon: "▲" },
  { name: "Figma", color: "#BA68C8", code: "P-10", icon: "🎨" },
  { name: "Git", color: "#AB47BC", code: "P-11", icon: "🐙" },
  { name: "SQL", color: "#9C27B0", code: "P-12", icon: "🛢" }
];

const Skills = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSkill = () => {
    setCurrentIndex((prev) => (prev + 1) % skills.length);
  };

  const prevSkill = () => {
    setCurrentIndex((prev) => (prev - 1 + skills.length) % skills.length);
  };

  return (
    <section id="skills" style={{ 
      background: 'var(--cream2)', 
      minHeight: '100vh', 
      padding: '100px 6%',
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      overflow: 'hidden',
      position: 'relative'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '60px', zIndex: 10 }}>
        <span className="section-label">~ interactive palette</span>
        <h2 className="section-title">Skill <span>Fanner</span></h2>
        <p style={{ fontFamily: 'var(--font-hand)', color: 'var(--text-light)', fontSize: '1.2rem', marginTop: '-15px' }}>
          click to explore my tech shades
        </p>
      </div>

      <div style={{ 
        position: 'relative', 
        width: '100%', 
        height: '450px', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'flex-end',
        perspective: '1500px'
      }}>
        {skills.map((skill, i) => {
          // Calculate relative position for the semicircle effect
          let relativeIndex = i - currentIndex;
          if (relativeIndex < -skills.length / 2) relativeIndex += skills.length;
          if (relativeIndex > skills.length / 2) relativeIndex -= skills.length;

          const isActive = relativeIndex === 0;
          const angle = relativeIndex * 18; // Spacing between cards
          const xPos = relativeIndex * 120; // Horizontal spread
          const yPos = Math.abs(relativeIndex) * 20; // Vertical arc
          const zPos = isActive ? 100 : -Math.abs(relativeIndex) * 50;

          return (
            <motion.div
              key={i}
              onClick={() => setCurrentIndex(i)}
              animate={{
                rotateZ: angle,
                x: xPos,
                y: yPos,
                z: zPos,
                scale: isActive ? 1.15 : 0.85,
                opacity: Math.abs(relativeIndex) > 3 ? 0 : 1,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              style={{
                position: 'absolute',
                bottom: '40px',
                width: '190px',
                height: '280px',
                background: 'white',
                borderRadius: '20px',
                cursor: 'pointer',
                overflow: 'hidden',
                boxShadow: isActive ? '0 25px 60px rgba(233, 30, 140, 0.2)' : '0 10px 30px rgba(0,0,0,0.06)',
                border: isActive ? '2px solid var(--pink-dark)' : '1px solid rgba(0,0,0,0.05)',
                transformOrigin: 'bottom center',
                zIndex: 10 - Math.abs(relativeIndex)
              }}
            >
              {/* Color Swatch */}
              <div style={{ 
                height: '65%', 
                background: skill.color, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center' 
              }}>
                <span style={{ fontSize: '3.5rem' }}>{skill.icon}</span>
              </div>
              
              {/* Info Area */}
              <div style={{ padding: '15px', textAlign: 'center', background: 'white' }}>
                <span style={{ 
                  fontSize: '0.6rem', 
                  fontWeight: '800', 
                  color: 'var(--text-light)', 
                  letterSpacing: '1.5px' 
                }}>
                  {skill.code}
                </span>
                <h4 style={{ 
                  fontSize: '1.3rem', 
                  fontFamily: 'var(--font-display)',
                  color: 'var(--text-dark)',
                  marginTop: '2px'
                }}>
                  {skill.name}
                </h4>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div style={{ display: 'flex', gap: '20px', marginTop: '60px', zIndex: 10 }}>
        <button onClick={prevSkill} className="btn-outline-pink" style={{ padding: '10px 25px' }}>← Prev</button>
        <button onClick={nextSkill} className="btn-pink" style={{ padding: '10px 25px' }}>Next Swatch →</button>
      </div>
    </section>
  );
};

export default Skills;
