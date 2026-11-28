import {
  FaCertificate,
  FaExternalLinkAlt
} from 'react-icons/fa'

function Certificates() {

  const certificates = [
    {
      title: 'AI Fundamentals',
      issuer: 'IBM SkillsBuild',
      description:
        'Learned foundational concepts of Artificial Intelligence and its applications.',
      link: ''
    },
    {
      title: 'Getting Started with AI',
      issuer: 'IBM SkillsBuild',
      description:
        'Explored the fundamentals and introduction to Artificial Intelligence.',
      link: ''
    },
    {
      title: 'Lifelong Professional Skills',
      issuer: 'IBM SkillsBuild',
      description:
        'Developed essential professional skills for continuous career growth.',
      link: ''
    },
    {
      title: 'Project Management Fundamentals',
      issuer: 'IBM SkillsBuild',
      description:
        'Learned the basics of project planning, management and execution.',
      link: ''
    }
  ]

  return (
    <section className="certificates-section" id="certificates">

      <div className="section-heading">
        <span className="section-label">ACHIEVEMENTS</span>
        <h2>My <span>Certificates</span></h2>
      </div>

      <p className="certificates-description">
        Certifications and learning achievements from my journey.
      </p>

      <div className="certificates-grid">

        {certificates.map((certificate, index) => (
          <div className="certificate-card" key={index}>

            <div className="certificate-icon">
              <FaCertificate />
            </div>

            <div className="certificate-content">
              <h3>{certificate.title}</h3>

              <span className="certificate-issuer">
                {certificate.issuer}
              </span>

              <p>{certificate.description}</p>
            </div>

            {certificate.link && (
              <a
                href={certificate.link}
                target="_blank"
                rel="noreferrer"
                className="certificate-link"
              >
                View Certificate <FaExternalLinkAlt />
              </a>
            )}

          </div>
        ))}

      </div>

    </section>
  )
}

export default Certificates