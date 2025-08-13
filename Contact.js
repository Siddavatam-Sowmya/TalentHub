// src/Contact.js
import React from 'react';
import './Contact.css';

function Contact() {
  return (
    <div className="contact">
      <video autoPlay loop muted className="background-video">
        <source src="https://videocdn.cdnpk.net/videos/57370231-727c-4f0f-b7fa-c832c737a086/horizontal/previews/videvo_watermarked/large.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="contact-content">
        <h1>Contact Us</h1>
        <p>Feel free to reach out with any questions or inquiries!</p>
        <div className="contact-container">
          <ul>
            <li><strong>Contact Number :</strong> +91 1234567890</li>
            <li><strong>E-mail :</strong> talenthub@gmail.com</li>
            <li><strong>WhatsApp number :</strong> 1234567890</li>
            <li><strong>Instagram :</strong> talenthub</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Contact;
