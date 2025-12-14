import React, { useState } from "react";
import "./Projects.css";
import img1 from "../../assets/Screenshot (43).png";
import img2 from "../../assets/Screenshot (44).png";
import img3 from "../../assets/Screenshot (45).png";
import img4 from "../../assets/Screenshot (46).png";
import img5 from '../../assets/Screenshot (47).png'
import img6 from '../../assets/Screenshot (48).png'

const proejctArr = [
  {
    image: [img1, img2, img3, img4],
    description: [
      " This e-commerce application is intended for future use, enabling customers to buy products directly through the platform.",
      "This e-commerce platform is developed with the MERN(React, Nodejs,Express, mongodb) stack, providing seamless functionality from frontend to backend.",
      " Designed for future implementation, this project will help manage and promote our dairy, farming, vermicompost, and manure products for market sale. ",
      "In this project, I used React to build a dynamic and responsive user interface, leveraging its component-based architecture for better maintainability and scalability. The use of Tailwind CSS ensured a clean and consistent design system, while Redux Toolkit was implemented for efficient state management and caching across the application.",
      "On the backend, I chose Node.js with Express to handle networking and server-side logic, ensuring scalable and high-performance APIs. For the database, I integrated MongoDB, which offered flexible schema design and allowed us to efficiently store and analyze user interactions across the platform, helping track activity and optimize user engagement.",
      "To manage user sessions and access control, I implemented session-based authentication. This enabled a secure admin dashboard where user activities can be monitored and managed. The stack collectively ensures smooth data flow, real-time interaction, and a user-focused experience optimized for future scaling and feature enhancements.",
    ],
    github: "github",
    live: "live",
  },
  {
    image: [img5,img6],
    description: [
      "Create a file-explorer tree view structure with nested folders",
      "Add, delete, update, and rename files and folders",
      "Upload large files (in GBs) using stream pipelines with backpressure handling for smooth performance",
      "Dynamically build and render the folder tree structure at runtime in the frontend",
      "Support pause and resume functionality during file uploads based on network/data availability",
      "Use Redis to store and track real-time upload progress, reducing the load on MongoDB and preventing latency caused by frequent writes",
      "Write final upload metadata to MongoDB only after 100% completion to ensure optimized storage operations",
      "Upload files chunk-by-chunk; each chunk triggers an API call and updates the progress bar with remaining and uploaded size",
      "Future-ready design for integrating encryption to ensure secure data handling and maintain user data integrity",
      "Support direct upload of large media files like .mp4 to AWS S3 using pre-signed URLs for performance and cost-efficiency",
    ],
    github: "github",
    live: "live",
  },
];

const Projects = () => {
  const [activeProject, setActiveProject] = useState(0);

  return (
    <div className="project">
      <h2 className="section-title">Projects</h2>
      <div className="project-list">
        <ul
          className={`${activeProject == 0 ? "bg-project" : ""}`}
          onClick={() => setActiveProject(0)}
        >
          Ecommerce
        </ul>
        <ul
          onClick={() => setActiveProject(1)}
          className={`${activeProject == 1 ? "bg-project" : ""}`}
        >
          Cloud Storage
        </ul>
        {/* <ul onClick={() => setActiveProject(2)}>Devops Deploy</ul>
        <ul onClick={() => setActiveProject(3)}>Aws Management</ul> */}
      </div>
      <div className="project-container">
        <div className="project-images">
          {proejctArr[activeProject]?.image?.map((item, i) => (
            <img key={i} src={item} alt=" Project screenshot 1" />
          ))}
        </div>
        <div className="project-detail">
          {proejctArr[activeProject]?.description?.map((item, i) => (
            <p key={i}>{item}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
