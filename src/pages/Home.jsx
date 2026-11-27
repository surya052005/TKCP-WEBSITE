import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, GraduationCap, ShieldCheck, Microscope } from "lucide-react";

const banner = "https://tkcollegeofpharmacy.com/data/uploads/banner-1.jpg";
const aboutImg = "https://tkcollegeofpharmacy.com/data/uploads/img-1.jpg";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-image" style={{ backgroundImage: `url(${banner})` }} />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <span className="eyebrow light">TIRUPUR · TAMIL NADU</span>
          <div className="hero-heading-row">
            <h1>Learn today.<br/><em>Care for tomorrow.</em></h1>
            <div className="hero-since" aria-label="Education service since 1984">
              <span className="hero-since-label">A LEGACY OF LEARNING</span>
              <strong>Education service</strong>
              <span className="hero-since-year">since <b>1984</b></span>
            </div>
          </div>
          <p>Welcome to Tirupur Kalaimagal College of Pharmacy — nurturing knowledge, responsibility and a passion for healthcare.</p>
          <div className="hero-actions">
            <Link className="btn btn-yellow" to="/course">Explore Our Course <ArrowRight size={17}/></Link>
            <Link className="btn btn-outline-light" to="/about">Discover Our College</Link>
          </div>
        </div>
      </section>

      <section className="welcome-section section">
        <div className="container welcome-grid">
          <div className="welcome-photo">
            <img src={aboutImg} alt="College image" />
            <div className="photo-caption"><span>TKCP</span><small>Learning with purpose</small></div>
          </div>
          <div className="welcome-copy">
            <span className="eyebrow">WELCOME TO TKCP</span>
            <h2>Building a foundation<br/>for a <em>healthier future.</em></h2>
            <p>Tirupur Kalaimagal College of Pharmacy has been providing educational service since 1984. Pharmacy brings together the study of medicines, their development, formulation and therapeutic use.</p>
            <p>Our dedicated and qualified faculty support students through a caring learning environment and a commitment to quality education.</p>
            <Link className="text-link" to="/about">Know more about us <ArrowRight size={16}/></Link>
          </div>
        </div>
      </section>

      <section className="values-section section">
        <div className="container">
          <div className="section-heading center">
            <span className="eyebrow">OUR FOUNDATION</span>
            <h2>Learning with <em>purpose</em></h2>
            <p>Knowledge, care and responsibility at the heart of pharmacy education.</p>
          </div>
          <div className="value-grid">
            <article className="value-card"><div className="icon-box"><BookOpen/></div><h3>Quality Education</h3><p>Build a strong academic foundation in pharmacy and healthcare.</p></article>
            <article className="value-card"><div className="icon-box"><GraduationCap/></div><h3>Student Support</h3><p>A student-caring environment guided by experienced faculty.</p></article>
            <article className="value-card"><div className="icon-box"><ShieldCheck/></div><h3>Safe Campus</h3><p>Promoting a respectful learning atmosphere and anti-ragging awareness.</p></article>
            <article className="value-card"><div className="icon-box"><Microscope/></div><h3>Pharmacy Learning</h3><p>Explore the science and responsible use of medicinal substances.</p></article>
          </div>
        </div>
      </section>

      <section className="course-callout">
        <div className="container callout-inner">
          <div><span className="eyebrow light">YOUR NEXT STEP</span><h2>Start your journey<br/>in <em>pharmacy.</em></h2><p>Explore the Diploma in Pharmacy programme and its eligibility details.</p></div>
          <Link className="btn btn-yellow" to="/course">View Course Details <ArrowRight size={17}/></Link>
        </div>
      </section>
    </>
  );
}
