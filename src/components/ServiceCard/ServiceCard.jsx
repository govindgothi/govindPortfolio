import React from 'react'
import './ServiceCard.css'
const services = [
  {
    title: 'Full Stack Web Developer',
    description: 'End-to-end web application development with seamless frontend and backend integration.',
    level: 'Advanced',
  },
  {
    title: 'AWS Cloud Computing',
    description: 'Deploying, maintaining, and optimizing scalable cloud infrastructure on AWS.',
    level: 'Intermediate',
  },
  {
    title: 'DevOps',
    description: 'Streamlining development workflows through automation, version control, and continuous delivery.',
    level: 'Intermediate',
  },
  {
    title: 'Frontend Optimization',
    description: 'Delivering high-performance, user-centric interfaces with accessibility and SEO in mind.',
    level: 'Intermediate',
  },
  {
    title: 'Backend Architecture',
    description: 'Designing reliable, secure, and scalable backend systems with efficient data handling.',
    level: 'Advanced',
  },
];


const ServiceCard = () => {
  return (
      <section className="services-section">
      <h2 className="services-title">My Services</h2>
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <span className="skill-level">{service.level}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ServiceCard
