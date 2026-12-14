import React from "react";
import "../css/Activitycard.css";

const Activitycard = (pass) => {
  return (
    <section className="activity_card_wrapper">
      <div className="activity_image">
        <img src={pass.Activityimg} alt="" />
      </div>

      <div className="Activity_text_cation">
        <h3>{pass.Activityheader}</h3>
        <p>{pass.Activitydetails}</p>
      </div>
    </section>
  );
};

export default Activitycard;
