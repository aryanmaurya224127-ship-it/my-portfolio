import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaCode
} from 'react-icons/fa'

import { SiCplusplus } from 'react-icons/si'

function Skills() {
  const skills = [
    { name: 'HTML5', icon: <FaHtml5 />, level: 'Frontend' },
    { name: 'CSS3', icon: <FaCss3Alt />, level: 'Frontend' },
    { name: 'JavaScript', icon: <FaJs />, level: 'Frontend' },
    { name: 'React.js', icon: <FaReact />, level: 'Frontend' },
    { name: 'C', icon: <FaCode />, level: 'Programming' },
    { name: 'C++', icon: <SiCplusplus />, level: 'Programming' },
    { name: 'Python', icon: <FaPython />, level: 'Programming' },
  ]

  return (
    <section className="skills-section" id="skills">

      <div className="section-heading">
        <span className="section-label">MY TECH STACK</span>
        <h2>My <span>Skills</span></h2>
      </div>

      <p className="skills-description">
        Technologies and tools I use to build projects and solve problems.
      </p>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <div className="skill-icon">
              {skill.icon}
            </div>

            <h3>{skill.name}</h3>

            <span>{skill.level}</span>
          </div>
        ))}
      </div>

    </section>
  )
}

export default Skills