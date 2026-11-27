import React from "react";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }
  const mapAddress = "Tirupur Kalaimagal College of Pharmacy, Palavanjipalayam, Dharapuram Road, Tiruppur 641608";
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow light">WE ARE HERE TO HELP</span><h1>Contact <em>Us</em></h1><p>Reach out to the college for course and enquiry information.</p></div></section>
      <section className="section"><div className="container contact-layout">
        <div className="contact-info"><span className="eyebrow">GET IN TOUCH</span><h2>Let's start a <em>conversation.</em></h2><p>For course-related questions or general enquiries, use the contact details below.</p>
          <div className="contact-item"><div className="contact-icon"><MapPin/></div><div><strong>College Address</strong><p>Palavanjipalayam,<br/>Dharapuram Road, Tiruppur – 641 608</p></div></div>
          <div className="contact-item"><div className="contact-icon"><Phone/></div><div><strong>Phone</strong><p>+91 75488 26805<br/>+91 88708 19226<br/>+91 93449 16401</p></div></div>
          <div className="contact-item"><div className="contact-icon"><Mail/></div><div><strong>Email</strong><p><a href="mailto:tkcp06@gmail.com">tkcp06@gmail.com</a></p></div></div>
          <div className="contact-item"><div className="contact-icon"><Clock/></div><div><strong>Enquiry</strong><p>Please contact the college directly for office hours.</p></div></div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}><span className="eyebrow">ENQUIRY FORM</span><h3>Send an enquiry</h3>
          <label>Full Name<input required name="name" placeholder="Enter your name"/></label>
          <label>Email Address<input required type="email" name="email" placeholder="Enter your email"/></label>
          <label>Phone Number<input required type="tel" name="phone" placeholder="Enter your phone number"/></label>
          <label>Your Query<textarea required name="query" rows="4" placeholder="How can we help you?"/></label>
          <button className="btn btn-primary form-submit" type="submit">Submit Enquiry <Send size={16}/></button>
          {submitted && <p className="form-message">This demo form is ready visually. To send enquiries, it needs to be connected to the college's email or backend.</p>}
          <p className="form-disclaimer">Demo form · No message is sent yet.</p>
        </form>
      </div></section>
      <section className="map-section"><div className="container"><div className="section-heading"><span className="eyebrow">FIND OUR CAMPUS</span><h2>Our <em>location</em></h2></div>
        <div className="map-frame"><iframe title="Tirupur Kalaimagal College of Pharmacy map" src={`https://maps.google.com/maps?q=${encodeURIComponent(mapAddress)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/></div>
        <a className="text-link map-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapAddress)}`} target="_blank" rel="noreferrer">Open directions in Google Maps ↗</a>
      </div></section>
    </>
  );
}
