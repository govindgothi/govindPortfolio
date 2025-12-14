import React from 'react';
import './About.css';
import GOVIND from '../../assets/GOVIND-IMG.jpg' // replace with your image path

const About = () => {
  return (
    <section className="about-container">
      <h2 className="about-heading">About Me</h2>
      <div className="about-content">
        <div className="about-image">
          <img src={GOVIND} alt="Full Body" className="about-img" />
        </div>
        <div className="about-details">
          <p>
            I am a <strong>Full Stack Web Application Developer</strong>, <strong>DevOps</strong>, and <strong>AWS Cloud Engineer</strong>.
          </p>
          <p>
            I love building scalable, efficient, and user-friendly applications. My skills range from designing responsive frontends with <strong>React</strong> and <strong>Tailwind CSS</strong> to managing backend architecture and cloud infrastructure using <strong>Node.js</strong>, <strong>AWS</strong>, <strong>Docker</strong>, and <strong>CI/CD pipelines</strong>.
          </p>
          <p>
            My aim is to build the world's best and our own operating system to reduce dependency on US-based OS — we can call it an <strong>India OS</strong>. I love to code and have a deep interest in <strong>C++</strong> to build low-level systems.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;


