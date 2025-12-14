import React from "react";
import GOVIND from "../../assets/GOVIND.jpeg";
import "./Intro.css";
const Intro = () => {
  return (
    <div className="intro-page">
      <div className="author-image">
        <div className="author-image-wrapper">
          <img src={GOVIND} alt="" className="img" />
        </div>
      </div>
      <div className="author-detail">
        <div className="author-detail-wrapper">
          <p className="author-role">Full Stack Web Developer</p>
          <h1 className="author-name">
            Hi, I'am <span>Govind</span>
          </h1>
          <h2 className="author-name">Gothi from India</h2>
        </div>
      </div>
    </div>
  );
};

export default Intro;
