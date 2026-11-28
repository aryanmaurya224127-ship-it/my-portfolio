import {
  FaGithub,
  FaExternalLinkAlt
} from 'react-icons/fa'

function Projects() {

  const projects = [
    {
      title: 'SHIVRAM E-Commerce',
      category: 'Full Stack Web Application',
      description:
        'A complete e-commerce platform featuring user authentication, product browsing, shopping cart, checkout, order tracking and admin management.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB'],
      github: 'https://github.com/aryanmaurya224127-ship-it/SHIVRAM-Ecommerce',
      demo: 'https://shivram-e-commerce.netlify.app',
      number: '01'
    },

    {
      title: 'Chatterly',
      category: 'Real-Time Chat Application',
      description:
        'A real-time messaging application built to explore authentication, interactive chat interfaces and Socket.IO communication.',
      tech: ['React', 'Node.js', 'Socket.IO', 'MongoDB'],
      github: 'https://github.com/aryanmaurya224127-ship-it/Chatterly',
      demo: '',
      number: '02'
    },

    {
      title: 'Tic-Tac-Toe',
      category: 'Frontend Web Game',
      description:
        'A responsive two-player Tic-Tac-Toe game featuring game logic, winner detection, draw detection and restart functionality.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/aryanmaurya224127-ship-it/Tic-Tac-Toe',
      demo: 'https://aryan-tic-tac-toe-game.netlify.app',
      number: '03'
    }
  ]

  return (
    <section className="projects-section" id="projects">

      <div className="section-heading">
        <span className="section-label">MY WORK</span>
        <h2>Featured <span>Projects</span></h2>
      </div>

      <p className="projects-description">
        Some projects I have built while learning and exploring
        software and web development.
      </p>

      <div className="projects-grid">

        {projects.map((project) => (
          <div className="project-card" key={project.number}>

            <div className="project-top">
              <span className="project-number">
                {project.number}
              </span>

              <span className="project-category">
                {project.category}
              </span>
            </div>

            <div className="project-content">

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tech">
                {project.tech.map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

            </div>

            <div className="project-links">

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                <FaGithub /> GitHub
              </a>

              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link demo-link"
                >
                  Live Demo <FaExternalLinkAlt />
                </a>
              )}

            </div>

          </div>
        ))}

      </div>

    </section>
  )
}

export default Projects