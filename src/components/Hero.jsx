
import {
  FaGithub,
  FaLinkedin,
  FaArrowDown
} from 'react-icons/fa'

import { motion } from 'framer-motion'
import '../style/Hero.css'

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

        <div className="hero-education">
          <span className="education-dot"></span>
          BCA <span className="education-divider">|</span> Batch 2024–2027
        </div>

        <p className="hero-description">
          I am a passionate developer focused on building modern, responsive and user-friendly web applications. Currently pursuing BCA, I enjoy exploring new technologies and developing practical solutions through code.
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

        <div className="hero-image-container">

          <img
            src="/images/I'am.jpeg"
            alt="Aryan Maurya"
            className="hero-profile-image"
          />

        </div>

      </motion.div>

    </section>
  )
}

export default Hero
