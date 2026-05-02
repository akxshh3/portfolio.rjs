import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <>
      {/* CONTACT SECTION */}
      <section id="contact" style={{ background: 'var(--white)', padding: '100px 6%' }}>
        <div className="contact-inner" style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span className="section-label">~ get in touch</span>
            <h2 className="section-title">Drop an <span>Enquiry</span></h2>
            <p style={{ color: 'var(--text-mid)', fontSize: '1.1rem', marginTop: '-15px' }}>
              Have a project in mind? Let's build something beautiful. 🌸
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '60px', alignItems: 'start' }}>
            
            {/* Left: Info */}
            <div>
              <div style={{ marginBottom: '40px' }}>
                <h4 style={labelStyle}>EMAIL</h4>
                <a href="mailto:akshumeghs2649@gmail.com" style={linkStyle}>akshumeghs2649@gmail.com</a>
              </div>
              <div style={{ marginBottom: '40px' }}>
                <h4 style={labelStyle}>SOCIALS</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <a href="https://linkedin.com/in/akshayaraju-bora" target="_blank" style={linkStyle}>LinkedIn 💼</a>
                  <a href="https://github.com/akxshh3" target="_blank" style={linkStyle}>GitHub 🐙</a>
                </div>
              </div>
              <div style={{ padding: '20px', background: 'var(--pink-light)', borderRadius: '16px' }}>
                <p style={{ fontSize: '0.85rem', color: 'var(--pink-dark)', fontWeight: '600' }}>
                  ✨ Currently open for internships and freelance collaborations!
                </p>
              </div>
            </div>

            {/* Right: Form */}
            <motion.form 
              action="https://formsubmit.co/akshumeghs2649@gmail.com" 
              method="POST"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              style={{ 
                display: 'grid', 
                gap: '20px', 
                background: 'var(--cream)', 
                padding: '40px', 
                borderRadius: '28px', 
                border: '1px solid var(--pink-light)',
                boxShadow: '0 15px 40px rgba(0,0,0,0.03)'
              }}
            >
              <input type="text" name="_honey" style={{ display: 'none' }} />
              <input type="hidden" name="_captcha" value="false" />
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={formLabelStyle}>NAME</label>
                  <input type="text" name="name" required placeholder="Your Name" style={inputStyle} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={formLabelStyle}>EMAIL</label>
                  <input type="email" name="email" required placeholder="hello@reallygreatsite.com" style={inputStyle} />
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={formLabelStyle}>MESSAGE</label>
                <textarea name="message" required placeholder="Tell me about your vision..." rows="5" style={inputStyle}></textarea>
              </div>
              <motion.button 
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-pink" 
                style={{ width: '100%', marginTop: '10px', fontSize: '1rem' }}
              >
                Send Message ✨
              </motion.button>
            </motion.form>
          </div>
        </div>
      </section>

      {/* FULL-WIDTH FOOTER */}
      <footer style={{ 
        background: 'var(--text-dark)', 
        color: 'rgba(255,255,255,0.5)', 
        textAlign: 'center', 
        padding: '60px 6% 40px', 
        fontSize: '0.85rem',
        width: '100%',
        position: 'relative',
        zIndex: 10
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ marginBottom: '30px' }}>
            <p style={{ fontFamily: 'var(--font-display)', color: 'white', fontSize: '1.4rem', fontWeight: '700', marginBottom: '15px' }}>
              BORA <span style={{ color: 'var(--pink)', fontStyle: 'italic' }}>AKSHAYA</span> RAJU
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap' }}>
              <a href="https://github.com/akxshh3" target="_blank" style={footerLinkStyle}>GitHub</a>
              <a href="https://linkedin.com/in/akshayaraju-bora" target="_blank" style={footerLinkStyle}>LinkedIn</a>
              <a href="mailto:akshumeghs2649@gmail.com" style={footerLinkStyle}>Email</a>
            </div>
          </div>
          <p style={{ opacity: 0.8 }}>Made with <span style={{ color: 'var(--pink)' }}>♥</span> by Bora Akshaya Raju &nbsp;·&nbsp; © 2026</p>
          <p style={{ fontSize: '0.7rem', marginTop: '12px', opacity: 0.4 }}>Designed for the dreamers. ✨</p>
        </div>
      </footer>
    </>
  );
};

const labelStyle = {
  fontSize: '0.7rem',
  fontWeight: '800',
  color: 'var(--pink-dark)',
  letterSpacing: '2px',
  marginBottom: '10px'
};

const linkStyle = {
  fontSize: '1.2rem',
  fontWeight: '600',
  color: 'var(--text-dark)',
  transition: 'color 0.2s'
};

const footerLinkStyle = {
  color: 'white',
  opacity: 0.6,
  textDecoration: 'none',
  transition: 'opacity 0.2s',
  fontSize: '0.9rem'
};

const formLabelStyle = {
  fontSize: '0.65rem',
  fontWeight: '800',
  color: 'var(--text-light)',
  letterSpacing: '1px'
};

const inputStyle = {
  padding: '16px 20px',
  borderRadius: '14px',
  border: '1px solid rgba(244,143,177,0.3)',
  fontFamily: 'var(--font-body)',
  fontSize: '0.95rem',
  background: 'white',
  outline: 'none'
};

export default Contact;
