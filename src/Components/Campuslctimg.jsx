// import React from 'react'
import "../css/Campuslctimg.css";

const Campuslctimg = (pass) => {
  return (
    <section className="campus_location_wrapper">
      <img src={pass.locationimg} alt="campus location" />
      <div className="overlay">
        <span>{pass.city}</span>
      </div>
    </section>
  );
};

export default Campuslctimg;
