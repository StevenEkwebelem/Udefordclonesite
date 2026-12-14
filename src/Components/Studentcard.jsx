import React from "react";
import "../css/Studentcard.css";
// import { CiStar } from "react-icons/ci";
import { FaStar } from "react-icons/fa6";

const Studentcard = (pass) => {
  return (
    <section className="comment_card_wrapper">
      <article className="profile">
        <div className="profile_image">
          <img src={pass.p_img} alt="" />
        </div>
        <div className="profile_bio">
          <h3>{pass.name}</h3>
          <p>{pass.skill}</p>
        </div>
      </article>

      <article className="profile_details">
        <p>{pass.details}</p>
        <div className="star_icons">
          <FaStar size={20} color="#fdcf00" />
          <FaStar size={20} color="#fdcf00" />
          <FaStar size={20} color="#fdcf00" />
          <FaStar size={20} color="#808082" />
        </div>
      </article>
    </section>
  );
};

export default Studentcard;
