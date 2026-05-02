import React from 'react';
import Spline from '@splinetool/react-spline';

const Hero = () => {
  return (
    <section id="hero">
      <div className="hero-grid">
        {/* left: text */}
        <div>
          <span className="hero-tag">👩‍💻 Available for work</span>
          <h1 className="hero-title">Hi, I'm <span>Akshaya</span><br /></h1>
          <p className="hero-role">Full-Stack Developer ✨</p>
          <p className="hero-desc">
            CSE student at KL University passionate about building beautiful,
            responsive web apps — from pixel-perfect UIs to solid backends.
          </p>
          <div className="hero-btns">
            <a href="#projects" className="btn-pink">View My Work ↓</a>
            <a href="https://akxshh3.github.io/portfolio/BORA%20AKSHAYA%20RAJU.pdf" target="_blank" className="btn-outline-pink">Download CV</a>
          </div>
        </div>

        {/* right: 3D robot */}
        <div className="hero-robot-wrap">
          <div className="robot-glow-ring"></div>
          <div className="robot-glow-ring-2"></div>
          <span className="robot-chip">💻 React</span>
          <span className="robot-chip">🌸 Creative Dev</span>
          <span className="robot-chip">⚡ Spring Boot</span>
          <span className="robot-chip">🎯 Full-Stack</span>
          <Spline
            scene="https://prod.spline.design/J0VhZB6Lldb70HPl/scene.splinecode"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;