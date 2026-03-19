import { MdArrowOutward, MdCopyright } from "react-icons/md";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";
import { BsTelephone } from "react-icons/bs";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <div className="contact-header">
          <h3>Let's connect.</h3>
        </div>
        <div className="contact-flex">
          {/* Left Side - Info */}
          <div className="contact-left">
            <div className="contact-tagline">
              <h2>
                Got an idea?
                <br />
                Let's build it.
              </h2>
              <p className="contact-opentext">
                Open to internships, collaborations, and full-time roles.
              </p>
            </div>

            <div className="contact-details">
              <div className="contact-detail-item">
                <HiOutlineMail className="contact-icon" />
                <div>
                  <h4>Email</h4>
                  <a
                    href="mailto:prathamjaiswal2626@gmail.com"
                    data-cursor="disable"
                  >
                    prathamjaiswal2626@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-detail-item">
                <BsTelephone className="contact-icon" />
                <div>
                  <h4>Phone</h4>
                  <a href="tel:+919453155363" data-cursor="disable">
                    +91 9453155363
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-socials">
              <a
                href="https://github.com/pratham265"
                target="_blank"
                data-cursor="disable"
                className="contact-social"
              >
                <FaGithub /> GitHub <MdArrowOutward />
              </a>
              <a
                href="https://linkedin.com/in/pratham-jaiswal-89a58431a"
                target="_blank"
                data-cursor="disable"
                className="contact-social"
              >
                <FaLinkedinIn /> LinkedIn <MdArrowOutward />
              </a>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="contact-right">
            <form
              action="https://formsubmit.co/prathamjaiswal2626@gmail.com"
              method="POST"
              className="contact-form"
            >
              <input
                type="hidden"
                name="_subject"
                value="New Portfolio Contact!"
              />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />

              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project..."
                  rows={5}
                  required
                ></textarea>
              </div>

              <button type="submit" className="contact-submit">
                Send Message
                <MdArrowOutward />
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="contact-footer">
          <h2>
            Designed and Developed <br /> by <span>Pratham Jaiswal</span>
          </h2>
          <h5>
            <MdCopyright /> 2025
          </h5>
        </div>
      </div>
    </div>
  );
};

export default Contact;
