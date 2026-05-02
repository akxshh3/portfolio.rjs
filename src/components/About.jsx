import React, { useEffect } from 'react';
import dd1 from './dd1.jpeg';

const About = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }, []);

  return (
    <section id="about">
      <span className="section-label reveal">~ a little about me</span>
      <h2 className="section-title reveal">Who is <span>Akshaya?</span></h2>
      <div className="about-grid">
        <div className="about-avatar-wrap reveal">
          <div className="about-doodle">💖</div>
          <div className="about-doodle">🌺</div>
          <div className="about-doodle">✨</div>
          <div className="about-doodle">🎀</div>
          <div className="about-doodle">🦋</div>
          <div className="about-avatar-bg">
            <img src={dd1} alt="Akshaya"
              onError={(e) => { e.target.src='https://cdn-icons-png.flaticon.com/512/6997/6997662.png' }}/>
          </div>
        </div>
        <div>
          <p className="reveal" style={{ color:'var(--text-mid)', marginBottom:'16px' }}>
            Hey! I'm <strong style={{ color:'var(--text-dark)' }}>Bora Akshaya Raju</strong>, a passionate CS student at
            <strong style={{ color:'var(--pink-dark)' }}>KL University</strong>. I love turning ideas into real digital
            products — whether it's a slick frontend or a solid backend.
          </p>
          <p className="reveal" style={{ color:'var(--text-mid)', marginBottom:'20px' }}>
            I've built apps like <strong style={{ color:'var(--text-dark)' }}>MemeMash</strong> and a
            <strong style={{ color:'var(--text-dark)' }}>Finance Dashboard</strong>, and I'm always exploring new tech.
            Quick learner, team player, total workaholic 💪
          </p>
          <div className="about-stats reveal">
            <div className="stat-badge"><span className="stat-num">6+</span><span className="stat-label">Projects Built</span></div>
            <div className="stat-badge"><span className="stat-num">2+</span><span className="stat-label">Years Coding</span></div>
            <div className="stat-badge"><span className="stat-num">100%</span><span className="stat-label">Dedication</span></div>
          </div>
          <p className="reveal" style={{ fontFamily:'var(--font-hand)', color:'var(--text-light)', marginBottom:'10px' }}>🛠 tools I use</p>
          <div className="about-tools reveal">
            <span className="tool-pill">VS Code</span>
            <span className="tool-pill">GitHub</span>
            <span className="tool-pill">Vercel</span>
            <span className="tool-pill">Figma</span>
            <span className="tool-pill">Postman</span>
          </div>
          <div className="playlist-widget reveal">
            <span className="playlist-icon">🎵</span>
            <div className="playlist-text">
              <p>what's on my playlist rn</p>
              <strong>Lo-fi beats to code to ☕</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
