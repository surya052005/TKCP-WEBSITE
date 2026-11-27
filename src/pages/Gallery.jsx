import React from "react";
const photos = [
  { src: "https://tkcollegeofpharmacy.com/data/uploads/hg-1.jpg", title: "College Moments" },
  { src: "https://tkcollegeofpharmacy.com/data/uploads/hg-2.jpg", title: "Campus Gallery" },
  { src: "https://tkcollegeofpharmacy.com/data/uploads/hg-3.jpg", title: "College Highlights" },
  { src: "https://tkcollegeofpharmacy.com/data/uploads/img-1.jpg", title: "Our College" },
  { src: "https://tkcollegeofpharmacy.com/data/uploads/img-2.jpg", title: "Academic Learning" },
  { src: "https://tkcollegeofpharmacy.com/data/uploads/course.jpg", title: "Pharmacy Course" },
  { src: "https://tkcollegeofpharmacy.com/data/uploads/about.jpg", title: "About TKCP" },
  { src: "https://tkcollegeofpharmacy.com/data/uploads/banner-1.jpg", title: "Welcome to TKCP" }
];
export default function Gallery() {
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow light">A GLIMPSE OF TKCP</span><h1>College <em>Gallery</em></h1><p>Explore images from the college website.</p></div></section>
      <section className="section"><div className="container"><div className="gallery-intro"><span className="eyebrow">PHOTO COLLECTION</span><h2>Moments of <em>learning</em></h2><p>Image collection sourced from the college website content supplied for this project.</p></div>
        <div className="gallery-grid">{photos.map((photo, index) => <figure className="gallery-card" key={photo.src}><img src={photo.src} alt={photo.title} loading="lazy"/><figcaption><span>0{index + 1}</span>{photo.title}</figcaption></figure>)}</div>
      </div></section>
    </>
  );
}
