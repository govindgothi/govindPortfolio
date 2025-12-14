import React from "react";
import "./Works.css";
const Works = () => {
  return (
    <div className="work">
      <div className="experience-section">
        <h2 className="section-title">Experience</h2>

        <div className="experience-card">
          <h3>Full Stack Developer Intern</h3>
          <p className="company">Codes for Tomorrow · On-site</p>
          <p className="duration">Jan 2025 – April 2025 (3 months)</p>
          <ul className="responsibilities">
            <li>
              Worked on building responsive React.js interfaces for client
              dashboards.
            </li>
            <li>
              Built and integrated REST APIs using Node.js and MongoDB for user
              and product data.
            </li>
            <li>
              Implemented secure login system with session-based authentication.
            </li>
            <li>
              Optimized performance using Redux Toolkit and lazy loading
              strategies.
            </li>
          </ul>
          <a
            className="project-link"
            href=" https://traveltor.io/create-general-checkin"
            target="_blank"
          >
            View Live Project
          </a>
        </div>

        <div className="experience-card">
          <h3>Full Stack Developer</h3>
          <p className="company">Procodrr · Remote</p>
          <p className="duration">Jul 2024 – present</p>
          <ul className="responsibilities">
            <li>
              Contributed to backend API development and database schema
              optimization.
            </li>
            <li>
              Working on building an online Educational platform accessible to
              all.
            </li>
            <li>
              The project will be open-sourced within two to three months.
            </li>
            <li>
              Collaborating with a 12-member team while learning CI/CD pipelines
              and automation workflows.
            </li>
          </ul>
          {/* <a className="project-link" href="https://your-second-live-project.com" target="_blank">View Live Project</a> */}
        </div>
      </div>
    </div>
  );
};

export default Works;
