// import React from 'react'
import "../css/Campuslction.css";
import Campuslctimg from "./Campuslctimg";
import London from "../assets/Herobgimg_files/London.png";
import Newyork from "../assets/Herobgimg_files/Newyork.png";
import Washington from "../assets/Herobgimg_files/Washington.png";

const Campuslctions = () => {
  return (
    <section className="Campuses_section_wrapper">
      <article className="campus_section_header">
        <div className="campus_header_text">
          <h2>Our Global Campus</h2>
          <p>Enroll for our various online courses Anywhere from the world.</p>
        </div>
        <div className="campus_location_image_holder">
          <Campuslctimg locationimg={London} city="london" />
          <Campuslctimg locationimg={Newyork} city="canada" />
          <Campuslctimg locationimg={Washington} city="new york" />
        </div>
      </article>
    </section>
  );
};

export default Campuslctions;
