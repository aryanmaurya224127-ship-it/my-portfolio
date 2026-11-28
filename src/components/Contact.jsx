import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaPaperPlane
} from 'react-icons/fa'

function Contact() {
  return (
    <section className="contact-section" id="contact">

      <div className="section-heading">
        <span className="section-label">GET IN TOUCH</span>
        <h2>Let's <span>Connect</span></h2>
      </div>

      <div className="contact-container">

        <div className="contact-text">
          <h3>Have an idea or opportunity?</h3>

          <p>
            I'm always interested in learning, collaborating on
            projects and connecting with fellow developers.
            Feel free to reach out.
          </p>

          <a
            href="mailto:aryanmaurya224127@gmail.com"
            className="contact-email"
          >
            <FaEnvelope />
            aryanmaurya224127@gmail.com
          </a>
        </div>

        <div className="contact-links">

          <a
            href="mailto:aryanmaurya224127@gmail.com"
            className="contact-link-card"
          >
            <FaEnvelope />
            <div>
              <strong>Email</strong>
              <span>Send me an email</span>
            </div>
            <FaPaperPlane className="contact-arrow" />
          </a>

          <a
            href="https://github.com/aryanmaurya224127-ship-it"
            target="_blank"
            rel="noreferrer"
            className="contact-link-card"
          >
            <FaGithub />
            <div>
              <strong>GitHub</strong>
              <span>Explore my repositories</span>
            </div>
            <FaPaperPlane className="contact-arrow" />
          </a>

          <a
            href="https://www.linkedin.com/in/aryan-maurya-b6589a34b/"
            target="_blank"
            rel="noreferrer"
            className="contact-link-card"
          >
            <FaLinkedin />
            <div>
              <strong>LinkedIn</strong>
              <span>Connect with me</span>
            </div>
            <FaPaperPlane className="contact-arrow" />
          </a>

        </div>

      </div>

    </section>
  )
}

export default Contact