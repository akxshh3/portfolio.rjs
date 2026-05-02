import React from 'react'

const Navbar = () => {
  return (
    <>
    <nav>
        <a href='#hero' className='nav-logo'>BORA AKSHAYA RAJU</a>
        <ul className='nav-links'>
            <li><a href='#about'>About</a></li>
            <li><a href='#skills'>Skills</a></li>
            <li><a href='#projects'>Projects</a></li>
            <li><a href='#contact'>Contact</a></li>
        </ul>
    </nav>
    </>
  );
};

export default Navbar ;