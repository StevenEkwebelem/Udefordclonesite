// import React from 'react'

import "../css/Mapsection.css";

const Mapsection = () => {
  return (
    <section className="map_section_wrapper">
      <article className="map_holder">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7239.421604809215!2d67.03625!3d24.873725!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e5d664e5c47%3A0x59af50a7e6aeac9b!2sSaylani%20Welfare%20Numaish%20Branch!5e0!3m2!1sen!2sus!4v1793612242922!5m2!1sen!2sus"
          width="100%"
          height="555"
          style={{ border: 0 }}
          allowfullscreen=""
          loading="lazy"
          referrerpolicy="strict-origin-when-cross-origin"
        ></iframe>
      </article>
    </section>
  );
};

export default Mapsection;
