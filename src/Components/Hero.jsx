// import React from 'react'
import "../css/Hero.css";
// import Header from "../Components/Header";
import Header from "./Header";

const Hero = () => {
  return (
    <section className="Hero_section_wrapper">
      <Header />
      {/* <Header /> */}
      <article className="Hero_content">
        <div className="Hero_conten_text">
          <h1>World's Biggest University</h1>
          <p>
            Empowering minds, shaping the future Where knowledge meets
            opportunity Excellence in education, innovation, and research <br />{" "}
            A global hub for learning and leadership.
          </p>
          <button className="btn">Visit us to kmow more</button>
        </div>
      </article>
    </section>
  );
};

export default Hero;
