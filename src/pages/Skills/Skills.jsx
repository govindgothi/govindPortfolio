
import React from 'react';
import './Skills.css';

const skills = [
  {
    title: 'Languages',
    items: ['C++', 'JavaScript', 'TypeScript', 'SQL'],
    level: 'Advanced',
  },
  {
    title: 'Frontend',
    items: ['HTML', 'CSS', 'React.js', 'Tailwind CSS', 'Redux Toolkit', 'React Router'],
    level: 'Advanced',
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'OAuth 2.0', 'REST APIs'],
    level: 'Advanced',
  },
  {
    title: 'Databases',
    items: ['MongoDB', 'MySQL', 'Redis'],
    level: 'Advanced',
  },
  {
    title: 'DevOps',
    items: ['Linux', 'GitHub', 'Docker', 'Jenkins', 'SSH', 'Networking'],
    level: 'Intermediate',
  },
  {
    title: 'Cloud',
    items: ['AWS (EC2, S3, Lymda, IAM,)'],
    level: 'Intermediate',
  },
];

const Skills = () => {
  return (
    <section className="skills-section" id="skills">
      <h2 className="skills-title">My Skillset</h2>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <h3>{skill.title}</h3>
            <ul>
              {skill.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <span className={`skill-level ${skill.level.toLowerCase()}`}>
              {skill.level}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
