// src/Services.js
import React, { useState } from 'react';
import './Services.css';

function Services() {
  // State to keep track of the selected service
  const [selectedService, setSelectedService] = useState(null);

  // Descriptions for each service
  const serviceDescriptions = {
    "Web Development": "We offer comprehensive web development services, from front-end to back-end solutions.",
    "Mobile App Development": "Our team can help you build responsive and scalable mobile applications.",
    "UI/UX Design": "Enhance user experience with intuitive and visually appealing designs.",
    "Digital Marketing": "Grow your online presence and reach your target audience effectively.",
    "Sports": "Join our sports programs to improve your skills and stay fit.",
    "Art": "Explore your creativity with our art classes, covering various mediums and techniques.",
    "Music": "Learn and master instruments, singing, and music theory with our experienced instructors.",
    "Dance": "Express yourself through our diverse dance classes, from classical to contemporary."
  };

  return (
    <div className="services">
      <h1>Our Services</h1>
      <p>At TalentHub, we offer a variety of services to help you succeed:</p>
      <div className="services-container">
        <ul>
          {Object.keys(serviceDescriptions).map((service) => (
            <li
              key={service}
              onClick={() => setSelectedService(service)}
              className="service-item"
            >
              {service}
            </li>
          ))}
        </ul>
        {/* Display the description of the selected service */}
        {selectedService && (
          <div className="service-description">
            <h2>{selectedService}</h2>
            <p>{serviceDescriptions[selectedService]}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Services;
