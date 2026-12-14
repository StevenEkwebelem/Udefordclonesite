// import React from 'react'
import "../css/Footer.css";

const Footer = () => {
  return (
    <section className="Footer_section_wrapper">
      <section className="footer_content_main">
        <article className="footer_texts">
          <div className="ude_ford">
            <h1>
              Edu<span>Ford</span>
            </h1>
            <p>
              Education is the foundation of a brighter future.
              <br /> Explore opportunities, learn new skills, and <br /> achieve
              your goals with EduFord.
            </p>
          </div>

          <div className="footer_list">
            <span className="footer_header">
              <h3>Quick Links</h3>
              <hr className="bottom_line" />
            </span>
            <ul> 
              <li>Home</li>
              <li>About Us</li>
              <li>Our Courses</li>
              <li>Contact Us</li>
            </ul>
          </div>

          <div className="footer_list">
            <span className="footer_header">
              <h3>Explore</h3>
              <hr className="bottom_line" />
            </span>

            <ul>
              <li>Our Campus</li>
              <li>Our Courses</li>
              <li>Testimonials</li>
            </ul>
          </div>

          <div className="footer_list">
            <span className="footer_header">
              <h3>Contact Information</h3>
              <hr className="bottom_line" />
            </span>

            <ul>
              <li>
                <span>✉</span> info@eduford.com
              </li>
              <li>
                <span>☎</span> +92 300 1234567
              </li>
              <li>
                <span>⌖</span> Karachi, Pakistan
              </li>
            </ul>
          </div>
        </article>

        <article className="footer_bottom">
          <p>© 2026 EduFord University. All rights reserved.</p>
        </article>
      </section>
    </section>
  );
};

export default Footer;
