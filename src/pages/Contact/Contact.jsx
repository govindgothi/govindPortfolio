import React from "react";
import "./Contact.css";
import { FaXTwitter } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { FaTelegramPlane } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";

const Contact = () => {

  return (
    <div className="contact">
      <div className="row">
        <div className="contact-left">
          <h1 className="sub-title">Contact me</h1>

            <p className="email">
              <span className="icon">
                <FaTelegramPlane />
              </span>
              <span >govindgothi5815@gmail.com</span>
            </p>
            <p className="email">
              <span className="icon">
                <FaPhoneAlt />
              </span>
              <span >+91 8839571505</span>
            </p>

          <button className="cv-btn"><a href="/Govind Gothi Resume.pdf" >Download CV</a></button>
          
        </div>
        
      </div>
      <p className="line"></p>
    </div>
  );
};

export default Contact;
