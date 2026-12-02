import { useEffect, useState } from 'react'
import {
  FaCertificate,
  FaExternalLinkAlt,
  FaTimes
} from 'react-icons/fa'


import '../style/Certificate.css'

function Certificates() {
  const [selectedImage, setSelectedImage] = useState(null)

  const certificates = [
    {
      title: 'AI Fundamentals',
      issuer: 'IBM SkillsBuild',
      description:
        'Learned foundational concepts of Artificial Intelligence and its applications.',
      photoUrl:'/images/AIF.png' ,
      link: ''
    },
    {
      title: 'Getting Started with AI',
      issuer: 'IBM SkillsBuild',
      description:
        'Explored the fundamentals and introduction to Artificial Intelligence.',
      photoUrl:'/images/GSWAI.png' ,
      link: ''
    },
    {
      title: 'Lifelong Professional Skills',
      issuer: 'IBM SkillsBuild',
      description:
        'Developed essential professional skills for continuous career growth.',
      photoUrl:'/images/LPS.png' ,
      link: ''
    },
    {
      title: 'Project Management Fundamentals',
      issuer: 'IBM SkillsBuild',
      description:
        'Learned the basics of project planning, management and execution.',
      photoUrl:'/images/PMF.png' ,
      link: ''
    },
    {
  title: 'Retail Sales Training',
  issuer: 'SAFAL Sales Pro Academy',
  description:
    'Successfully completed Retail Sales training under SAFAL Sales Pro Academy, Delhi NCR.',
  photoUrl: '/images/RS.png',
  link: ''
},
{
  title: 'Python for Software Engineers',
  issuer: 'Ducat School of AI',
  description:
    'Completed 40 hours of training in Python for Software Engineers, covering programming fundamentals.',
  photoUrl: '/images/DUCAT_PSE.png',
  link: ''
},
{
  title: 'Responsive Web Page Development',
  issuer: 'IPEM Ghaziabad',
  description:
    'Completed 40 hours of training in Responsive Web Page Development.',
  photoUrl: '/images/RWPD.png',
  link: ''
},
{
  title: 'Employability Skills Enhancement Programme',
  issuer: 'IPEM Ghaziabad',
  description:
    'Completed a 40-hour programme focused on personal and professional skill development.',
  photoUrl: '/images/ESEP.png',
  link: ''
}
  ]

  // Close preview using Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setSelectedImage(null)
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [])

  return (
    <section className="certificates-section" id="certificates">

      {/* Section Heading */}
      <div className="section-heading">
        <span className="section-label">ACHIEVEMENTS</span>

        <h2>
          My <span>Certificates</span>
        </h2>
      </div>

      <p className="certificates-description">
        Certifications and learning achievements from my journey.
      </p>

      {/* Certificates Grid */}
      <div className="certificates-grid">

        {certificates.map((certificate, index) => (
          <div className="certificate-card" key={index}>

            {/* Certificate Image - Top */}
            {certificate.photoUrl && (
              <img
                src={certificate.photoUrl}
                alt={certificate.title}
                className="certificate-image"
              />
            )}

            {/* Certificate Icon */}
            <div className="certificate-icon">
              <FaCertificate />
            </div>

            {/* Title + Button */}
            <div className="certificate-heading-row">

              <div className="certificate-content">
                <h3>{certificate.title}</h3>

                <span className="certificate-issuer">
                  {certificate.issuer}
                </span>
              </div>

              {certificate.photoUrl && (
                <button
                  className="certificate-view-btn"
                  onClick={() => setSelectedImage(certificate)}
                >
                  View Certificate
                  <FaExternalLinkAlt />
                </button>
              )}

            </div>

            {/* Description */}
            <p className="certificate-card-description">
              {certificate.description}
            </p>

          </div>
        ))}

      </div>

      {/* Fullscreen Preview */}
      {selectedImage && (
        <div
          className="certificate-modal"
          onClick={() => setSelectedImage(null)}
        >

          {/* Close Button */}
          <button
            className="certificate-modal-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close preview"
          >
            <FaTimes />
          </button>

          {/* Modal Content */}
          <div
            className="certificate-modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage.photoUrl}
              alt={selectedImage.title}
              className="certificate-modal-image"
            />

            <h3>{selectedImage.title}</h3>

            <span>{selectedImage.issuer}</span>
          </div>

        </div>
      )}

    </section>
  )
}

export default Certificates;