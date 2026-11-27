import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <div className="footer-title">Tirupur Kalaimagal<br />College of Pharmacy</div>
          <p>Learn. Listen. Lead.</p>
          <p className="muted-light">A pharmacy education institution serving students since 1984.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/">Home</Link><Link to="/about">About Us</Link>
          <Link to="/course">Course</Link><Link to="/gallery">Gallery</Link><Link to="/contact">Contact</Link>
        </div>
        <div className="footer-contact">
          <h4>Get in touch</h4>
          <p><MapPin size={16}/> Palavanjipalayam, Dharapuram Road,<br/>Tiruppur – 641 608</p>
          <p><Phone size={16}/> +91 75488 26805</p>
          <p><Mail size={16}/> tkcp06@gmail.com</p>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">© {new Date().getFullYear()} Tirupur Kalaimagal College of Pharmacy <span>Designed with care <ArrowUpRight size={14}/></span></div>
      </div>
    </footer>
  );
}
