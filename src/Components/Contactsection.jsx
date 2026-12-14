// import React from 'react'
// import { FaArtstation } from "react-icons/fa6";
import "../css/Contactsection.css";
import { AiOutlineMail } from "react-icons/ai";

const Contactsection = () => {
  return (
    <section className="contact-section_wrapper">
      <article className="contact_container">
        <article className="contact_header">
          <h1>Contact Us</h1>
          <p>
            Have questions about our courses or admissions? Feel free to get in
            touch with us.
          </p>
        </article>

        <article className="contact_form_handouts">
          <article className="contact_form">
            <h1>Send Us a Message</h1>
            <div>
              <p>Your Name</p>
              <input type="Text" placeholder="Enter your name" />
            </div>

            <div>
              <p>Your Email</p>
              <input type="Email" placeholder="Enter your email" />
            </div>

            <div>
              <p>Subject</p>
              <input type="text" placeholder="Enter subject" />
            </div>

            <div>
              <p>Your message</p>
              <textarea
                name="message"
                rows="5"
                placeholder="Write your message"
              />
            </div>

            <button className="btn_send">Send message</button>
          </article>

          <article className="contact_details">
            <h1>Get in Touch</h1>
            <p>
              We are here to help you with your educational journey. Contact us
              for information about our programs and admissions.
            </p>

            <ul className="ul_list">
              <li>
                <span>
                  <AiOutlineMail />
                </span>
                <div>
                  <h3>Email</h3>
                  <p>info@eduford.com</p>
                </div>
              </li>

              <li>
                <span>☎</span>
                <div>
                  <h3>Phone</h3>
                  <p>+92 300 1234567</p>
                </div>
              </li>

              <li>
                <span>⌖</span>
                <div>
                  <h3>Address</h3>
                  <p>Karachi, Pakistan</p>
                </div>
              </li>
            </ul>

            <aside className="contact_note">
              <h2>We'd Love to Hear From You!</h2>
              <p>Your questions and feedback are always welcome.</p>
            </aside>
          </article>
        </article>
      </article>
    </section>
  );
};

export default Contactsection;
