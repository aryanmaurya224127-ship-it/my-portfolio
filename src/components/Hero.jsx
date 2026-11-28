import {
  FaGithub,
  FaLinkedin,
  FaArrowDown,
  FaCode
} from 'react-icons/fa'

import { motion } from 'framer-motion'

function Hero() {
  return (
    <section className="hero-section" id="home">

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >

        <div className="hero-tag">
          <span className="status-dot"></span>
          Available for opportunities
        </div>

        <h1>
          Hi, I'm <span>Aryan</span>
          <br />
          Maurya.
        </h1>

        <h2>
          I'm a <span>Developer</span>
        </h2>

        <p className="hero-description">
          I build modern, responsive and user-friendly web
          experiences. Currently pursuing BCA and exploring
          the world of software development.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View Projects <FaArrowDown />
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>

        <div className="hero-socials">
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

      </motion.div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      >

        <div className="hero-glow"></div>

        <div className="hero-card">

          <div className="card-top">
            <span className="card-dot red"></span>
            <span className="card-dot yellow"></span>
            <span className="card-dot green"></span>
          </div>

          <div className="code-content">
            <span className="code-purple">const</span> developer = {'{'}
            <br />
            &nbsp;&nbsp;name: <span className="code-green">'Aryan'</span>,
            <br />
            &nbsp;&nbsp;role: <span className="code-green">'Developer'</span>,
            <br />
            &nbsp;&nbsp;skills: [
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">'React'</span>,
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">'JavaScript'</span>,
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">'C++'</span>
            <br />
            &nbsp;&nbsp;],
            <br />
            &nbsp;&nbsp;passion: <span className="code-green">'Coding'</span>
            <br />
            {'}'}
          </div>

          <div className="code-icon">
            <FaCode />
          </div>

        </div>

        <div className="floating-badge">
          <span className="floating-icon">⚡</span>
          <div>
            <strong>Creative Developer</strong>
            <small>Turning ideas into code</small>
          </div>
        </div>

      </motion.div>

    </section>
  )
}

export default Hero