// import React from 'react'
import "../css/Enrollsection.css";
import button from "./Button";

const Enrollsection = () => {
  return (
    <section className="enroll_section_wrapper">
      <article className="enroll_wrapper">
        <div className="enroll_container">
          <h1>
            Enroll For Our Various Online Courses
            <br /> Anywhere From the World
          </h1>
          <buttpn className="btn">Enroll now</buttpn>
        </div>
      </article>

      <article className="enroll_wrapper">
        <div className="enroll_container_two">
          <h1>Contact Us!</h1>
        </div>
      </article>
    </section>
  );
};

export default Enrollsection;
