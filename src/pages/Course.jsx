import React from "react";
import { CheckCircle2, Clock3, GraduationCap, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
const courseImage = "https://tkcollegeofpharmacy.com/data/uploads/course.jpg";

export default function Course() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow light">ACADEMIC PROGRAMME</span><h1>Explore our <em>course</em></h1><p>Course information shared by Tirupur Kalaimagal College of Pharmacy.</p></div></section>
      <section className="section"><div className="container course-layout">
        <div className="course-photo"><img src={courseImage} alt="Pharmacy course" /></div>
        <div className="course-detail"><span className="course-tag">DIPLOMA PROGRAMME</span><h2>Diploma in Pharmacy <em>(D.Pharm)</em></h2><div className="course-facts"><span><Clock3/> 2 Years</span><span><GraduationCap/> Diploma</span></div>
          <p>This is a two-year diploma course. The college's supplied course information states that candidates should have passed one of the accepted examinations with Physics, Chemistry and Biology / Mathematics.</p>
          <h3>Eligibility — as listed by the college</h3>
          <ul className="check-list">
            <li><CheckCircle2/> Intermediate examination in Science</li>
            <li><CheckCircle2/> First year of a three-year degree course in Science</li>
            <li><CheckCircle2/> 10+2 examination (academic stream) in Science</li>
            <li><CheckCircle2/> Pre-degree examination</li>
            <li><CheckCircle2/> Any other qualification approved by the Pharmacy Council of India as equivalent to the above</li>
          </ul>
          <p className="small-note">Please contact the college to confirm current admission rules and availability.</p>
          <Link className="btn btn-primary" to="/contact">Enquire About Admission <ArrowRight size={17}/></Link>
        </div>
      </div></section>
    </>
  );
}
