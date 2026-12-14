// import React from 'react'
import "../css/Coursescard.css";

const Coursescard = (pass) => {
  return (
    <section className="course_card_wrapper">
      <h3>{pass.header}</h3>
      <p>{pass.datails}</p>
    </section>
  );
};

export default Coursescard;
