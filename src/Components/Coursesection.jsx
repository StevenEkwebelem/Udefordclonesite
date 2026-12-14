// import React from 'react'
import "../css/Coursesection.css";
import Coursescard from "./Coursescard";

const Coursesection = () => {
  return (
    <section className="courses_section_wrapper">
      <article className="curse_text_heading">
        <div className="curse_text_header">
          <h1>Courses we offer</h1>
          <p>Enroll for our various online courses Anywhere from the world.s</p>
        </div>
        <div className="coursecad_holder">
          <Coursescard
            header="Intermediate"
            datails="Photo booth fam kinfolk cold-pressed sriracha
             leggings jianbing microdosing tousled waistcoat. Lorem ipsum dolor sit amet 
            consectetur adipisicing elit tousled waistcoatl."
          />
          <Coursescard
            header="Degree"
            datails="Photo booth fam kinfolk cold-pressed 
            sriracha leggings jianbing microdosing tousled waistcoat. Lorem ipsum dolor sit amet
             consectetur, adipisicing elit tousled waistcoatl."
          />
          <Coursescard
            header="Post Graduation"
            datails="Photo booth fam kinfolk cold-pressed
             sriracha leggings jianbing microdosing tousled waistcoatl 
             Lorem ipsum dolor 
            sit amet, consectetur adipisicing elit tousled waistcoatl."
          />
        </div>
      </article>
    </section>
  );
};

export default Coursesection;
