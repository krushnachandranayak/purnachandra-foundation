import React from 'react';
import { foundationData } from '../data/foundationData';

function Contact() {
  const { contact } = foundationData;

  return (
    <div className="page-container fade-in-up">
      <h1 className="page-title">Get in Touch</h1>
      <p className="page-intro">We would love to hear from you. Feel free to reach out using the details below or visit us at our office.</p>
      
      <div className="contact-grid">
        <div className="contact-info">
          <div className="info-card fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h3>Registered Office</h3>
            <p className="contact-detail">{contact.address}</p>
          </div>
          <div className="info-card fade-in-up" style={{ animationDelay: '0.4s' }}>
            <h3>Contact Details</h3>
            <p className="contact-detail">Email: <a href={`mailto:${contact.email}`}>{contact.email}</a></p>
            <p className="contact-detail">Phone: {contact.phone}</p>
          </div>
        </div>
        
        <div className="map-container fade-in-up" style={{ animationDelay: '0.6s' }}>
          <h2>Our Location</h2>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15225.410591917354!2d78.38070085541993!3d17.442827500000007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb926bec112a03%3A0x733a5b76d7876855!2sBekem%20Infra%20Projects%20Private%20Limited!5e0!3m2!1sen!2sin!4v1758213585879!5m2!1sen!2sin"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Purnachandra Foundation Location"
          ></iframe>
          
        </div>
      </div>
    </div>
  );
}

export default Contact;