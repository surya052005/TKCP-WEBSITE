import React from "react";
import { ShieldCheck, Users, BookOpen } from "lucide-react";
const aboutImage = "https://tkcollegeofpharmacy.com/data/uploads/about.jpg";

export default function About() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow light">GET TO KNOW US</span><h1>About <em>Our College</em></h1><p>A learning community focused on pharmacy education and student development.</p></div></section>
      <section className="section"><div className="container about-layout">
        <div className="about-image"><img src={aboutImage} alt="Tirupur Kalaimagal College of Pharmacy" /></div>
        <div className="about-text"><span className="eyebrow">OUR STORY</span><h2>Education with a<br/><em>commitment to care.</em></h2>
          <p>Tirupur Kalaimagal College of Pharmacy has been providing educational service since 1984. Pharmacy is the study of drug discovery, formulation and evaluation of medicinal substances, along with their therapeutic uses.</p>
          <p>Pharmacists contribute to many aspects of medicine use — from discovery and development to the supply of medicines to patients. Pharmacy is an important part of the healthcare industry.</p>
          <p>The college has a team of dedicated and committed people. Experienced, student-caring and well-qualified faculty contribute to quality maintenance and student performance.</p>
        </div>
      </div></section>
      <section className="section soft-bg"><div className="container"><div className="section-heading center"><span className="eyebrow">CAMPUS COMMITMENT</span><h2>Our <em>responsibility</em></h2></div>
        <div className="value-grid three">
          <article className="value-card"><div className="icon-box"><Users/></div><h3>Dedicated Faculty</h3><p>Committed educators supporting student learning and progress.</p></article>
          <article className="value-card"><div className="icon-box"><BookOpen/></div><h3>Learning Culture</h3><p>Encouraging knowledge, discipline and continuous learning.</p></article>
          <article className="value-card"><div className="icon-box"><ShieldCheck/></div><h3>Anti-Ragging</h3><p>The college states that an anti-ragging committee has been in place since 2014.</p></article>
        </div>
      </div></section>
      <section className="section"><div className="container anti-ragging"><div><span className="eyebrow">STUDENT SAFETY</span><h2>Anti-Ragging <em>Policy</em></h2><p>Ragging has no place in an academic environment. The college describes its anti-ragging policy as a measure to help maintain a safe and respectful campus.</p><p><strong>Committee Head:</strong> Principal Mr. T. Ramesh</p><p><strong>Contact:</strong> +91 99525 15263</p></div><div className="safety-mark"><ShieldCheck size={54}/><span>Respect<br/>Every Student</span></div></div></section>
    </>
  );
}
