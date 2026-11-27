import React from "react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, ExternalLink, MessageCircle } from "lucide-react";
import logo from "../assets/college-logo2.jpeg";

const links = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Course", path: "/course" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact", path: "/contact" }
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="top-strip">
        <div className="container top-strip-inner">
          <span>Palavanjipalayam, Dharapuram Road, Tiruppur</span>
          <a href="https://dgpm.nic.in/2496/stud_registration.do" target="_blank" rel="noreferrer">
            PCI Student Registration <ExternalLink size={13} />
          </a>
        </div>
      </div>
      <a
        className="whatsapp-float"
        href="https://wa.me/917548826805"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <MessageCircle size={25} strokeWidth={2.2} />
        <span>WhatsApp</span>
      </a>
      <header className="site-header">
        <div className="container nav-wrap">
          <NavLink to="/" className="brand" onClick={() => setMenuOpen(false)}>
            <img src={logo} alt="Tirupur Kalaimagal College of Pharmacy logo" />
            <span>
              <strong>TIRUPUR KALAIMAGAL</strong>
              <strong>COLLEGE OF PHARMACY</strong>
              <small>DHARAPURAM ROAD · TIRUPPUR</small>
            </span>
          </NavLink>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X /> : <Menu />}
          </button>
          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            {links.map((link) => (
              <NavLink key={link.path} to={link.path} end={link.path === "/"}
                className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                onClick={() => setMenuOpen(false)}>
                {link.label}
              </NavLink>
            ))}
            <NavLink to="/contact" className="nav-cta" onClick={() => setMenuOpen(false)}>Enquire Now</NavLink>
          </nav>
        </div>
      </header>
    </>
  );
}
