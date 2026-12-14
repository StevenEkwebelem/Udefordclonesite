import React from "react";
import "../css/Activitysection.css";
import Activitycard from "./Activitycard";
import Library from "../assets/Herobgimg_files/library.png";
import basketball from "../assets/Herobgimg_files/basketball.png";
import cafeteria from "../assets/Herobgimg_files/cafeteria.png";

const Activitysection = () => {
  return (
    <div className="Activity_section_wrapper">
      <article className="Activity_section_main">
        <div className="Activity_section_header">
          <h2>Our Facilities</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
        </div>

        <div className="activities">
          <Activitycard
            Activityimg={Library}
            Activityheader="World Class Library"
            Activitydetails="Swag shoivdigoitch literally
             meditation
             subway tile tumblr cold-pressed."
          />

          <Activitycard
            Activityimg={basketball}
            Activityheader="Largest Play Ground"
            Activitydetails="Swag shoivdigoitch literally
             meditation subway tile tumblr cold-pressed."
          />

          <Activitycard
            Activityimg={cafeteria}
            Activityheader="Tasty and Healthy Food"
            Activitydetails="Swag shoivdigoitch literally
             meditation subway tile tumblr cold-pressed."
          />
        </div>
      </article>
    </div>
  );
};

export default Activitysection;
