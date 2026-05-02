import React, { useState, useEffect } from 'react';

const Loader = () => {
  const [percent, setPercent] = useState(0);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const counter = setInterval(() => {
      setPercent(prev => {
        const next = prev + Math.floor(Math.random() * 10) + 3;
        if (next >= 100) {
          clearInterval(counter);
          setTimeout(() => setIsHidden(true), 400);
          return 100;
        }
        return next;
      });
    }, 150);
    return () => clearInterval(counter);
  }, []);

  return (
    <div id="loader" className={isHidden ? 'hide' : ''}>
      <p className="loader-name">Bora <span>Akshaya</span>Raju</p>
      <p className="loader-sub">✨ Loading Portfolio...</p>
      <div className="loader-bar-wrap">
        <div className="loader-bar" style={{ width: `${percent}%`, animation: 'none' }}></div>
      </div>
      <p className="loader-percent">{percent}%</p>
    </div>
  );
};

export default Loader;