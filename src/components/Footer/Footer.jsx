import React from 'react';
import { FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';
import './Footer.css';



const Footer = () => {
  return (
    <footer className="custom-footer">
      <div className="footer-top">
        <p className="footer-message">
          👋 Let’s build something impactful together.
        </p>
        <p className="footer-skill-thought">
          Passionate about building scalable systems and delivering clean, user-focused solutions.
        </p>
        <div className="footer-social-links">
          <a href="https://www.linkedin.com/in/govind-gothi-full-stack-developer/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin />
          </a>
          <a href="https://github.com/govindgothi?tab=repositories" target="_blank" rel="noopener noreferrer">
            <FaGithub />
          </a>
          <a href="https://x.com/govindgothi8839" target="_blank" rel="noopener noreferrer">
            <FaTwitter />
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Govind — Built with passion & purpose.</p>
      </div>
    </footer>
  );
};

export default Footer;
