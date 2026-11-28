import { FaGithub, FaLinkedin } from 'react-icons/fa'

function Footer() {
  return (
    <footer className="footer">

      <a href="#home" className="footer-logo">
        Aryan<span>.</span>
      </a>

      <p>
        Designed & built with passion and React.
      </p>

      <div className="footer-socials">

        <a
          href="https://github.com/aryanmaurya224127-ship-it"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/aryan-maurya-b6589a34b/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Aryan Maurya. All rights reserved.
      </div>

    </footer>
  )
}

export default Footer