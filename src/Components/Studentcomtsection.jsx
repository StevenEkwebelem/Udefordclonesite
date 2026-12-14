import React from "react";
import "../css/Studentscomt.css";
import Studentcard from "./Studentcard";

const Studentcomtsection = () => {
  return (
    <section className="Student_comment_card_wrapper">
      {/* <article className="student_card_section"> */}
      <div className="student_comment_header">
        <h2>What Our Students Says</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
      </div>
      <div className="student_comments">
        <Studentcard
          p_img="https://university-website-tan-tau.vercel.app/assets/girl-CIFN7xUY.jpg"
          name="Cristline Berkley"
          skill="UI DEVELOPER"
          details="Synth chartreuse iPhone lomo 
                  cray raw denim brunch everyday carry neutra before
                   they sold out fixie 90's microdosing. Tacos pinterest fanny pack venmo, post-ironic 
                heirloom try-hard pabst authentic iceland."
        />
        <Studentcard
          p_img="https://university-website-tan-tau.vercel.app/assets/boy-BVnagdsZ.jpg"
          name="David Ryer"
          skill="DESIGNER"
          details="Synth chartreuse iPhone lomo cray raw denim brunch
           everyday carry neutra before they sold out fixie 90's microdosing.
            Tacos pinterest fanny pack venmo, post-ironic heirloom try-hard
             pabst authentic iceland.

"
        />
      </div>
      {/* </article> */}
    </section>
  );
};

export default Studentcomtsection;
