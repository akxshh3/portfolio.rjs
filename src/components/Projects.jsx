import React from 'react';

const Projects = () => {
  const projectsData = [
    { 
      emoji: '📊', 
      title: 'Project Management App', 
      desc: 'A robust full-stack project management tool featuring user authentication, task tracking, and interactive 3D elements.', 
      tags: ['React', 'Node.js', 'PostgreSQL', 'Spline'], 
      live: 'https://project-management-app-nu-ten.vercel.app/auth', 
      github: 'https://github.com/akxshh3' 
    },
    { 
      emoji: '🍕', 
      title: 'Pizza Store', 
      desc: 'A modern pizza ordering platform with a focus on high-performance UI, smooth transitions, and a seamless checkout experience.', 
      tags: ['React', 'Tailwind', 'Vercel'], 
      live: 'https://pizza-topaz-delta.vercel.app/', 
      github: 'https://github.com/akxshh3' 
    },
    { 
      emoji: '✨', 
      title: 'Hand-Tracked Particles', 
      desc: 'A WebGL-based creative experiment where 6000+ particles react in real-time to your hand gestures via camera.', 
      tags: ['Three.js', 'MediaPipe', 'WebGL'], 
      live: 'https://akxshh3.github.io/Hand-Tracked-particals/', 
      github: 'https://github.com/akxshh3/Hand-Tracked-particals' 
    },
    { 
      emoji: '😂', 
      title: 'MemeMash', 
      desc: 'Full-stack meme sticker app — search, download, and share your favorite stickers with a fun, pink aesthetic UI.', 
      tags: ['React', 'JavaScript', 'Vercel'], 
      live: 'https://viha-o4jt.vercel.app/', 
      github: 'https://github.com/akxshh3/viha' 
    },
    { 
      emoji: '💰', 
      title: 'Finance Dashboard', 
      desc: 'Professional finance tracker for income/expense management with data visualization and dark mode support.', 
      tags: ['HTML', 'CSS', 'JavaScript'], 
      live: 'https://akxshh3.github.io/finance-dashboard/', 
      github: 'https://github.com/akxshh3' 
    },
    { 
      emoji: '🌐', 
      title: 'Personal Portfolio', 
      desc: 'This editorial-style portfolio featuring 3D Spline elements, interactive color swatches, and custom reveal animations.', 
      tags: ['React', 'Framer Motion', 'Spline'], 
      live: 'https://akxshh3.github.io/portfolio/', 
      github: 'https://github.com/akxshh3/portfolio' 
    }
  ];

  return (
    <section id="projects">
      <span className="section-label reveal">~ things I've built</span>
      <h2 className="section-title reveal">Featured <span>Projects</span></h2>
      <div className="projects-grid">
        {projectsData.map((p, i) => (
          <div key={i} className="project-card reveal">
            <span className="project-emoji">{p.emoji}</span>
            <h3 className="project-title">{p.title}</h3>
            <p className="project-desc">{p.desc}</p>
            <div className="project-tags">
              {p.tags.map(tag => <span key={tag} className="p-tag">{tag}</span>)}
            </div>
            <div className="project-links">
              <a href={p.live} target="_blank" className="p-link" rel="noreferrer">Live →</a>
              <a href={p.github} target="_blank" className="p-link" rel="noreferrer">GitHub →</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
