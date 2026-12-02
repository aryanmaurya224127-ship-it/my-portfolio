import {
  FaJs,
  FaReact,
  FaJava,
  FaCode,
  FaPython,
   FaChartBar
} from 'react-icons/fa'

import {
  SiHtml5,
  SiCss,
  SiCplusplus,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiNumpy,
  SiPandas
} from 'react-icons/si'

function Skills() {
const skills = [
  // Frontend
  { name: 'HTML', icon: <SiHtml5 />, level: 'Frontend' },
  { name: 'CSS', icon: <SiCss/>, level: 'Frontend' },
  { name: 'JavaScript', icon: <FaJs />, level: 'Frontend' },
  { name: 'React.js', icon: <FaReact />, level: 'Frontend' },

  // Backend
  { name: 'Node.js', icon: <SiNodedotjs />, level: 'Backend' },
  { name: 'Express.js', icon: <SiExpress />, level: 'Backend' },

  // Programming
  { name: 'C', icon: <FaCode />, level: 'Programming' },
  { name: 'C++', icon: <SiCplusplus />, level: 'Programming' },
  { name: 'Java', icon: <FaJava />, level: 'Programming' },
  { name: 'Python', icon: <FaPython />, level: 'Programming' },

  // Data Analysis
  { name: 'NumPy', icon: <SiNumpy />, level: 'Data Analysis' },
  { name: 'Pandas', icon: <SiPandas />, level: 'Data Analysis' },
  { name: 'Matplotlib', icon: < FaChartBar />, level: 'Data Visualization' },

  // Database
  { name: 'MySQL', icon: <SiMysql />, level: 'Database' },
  { name: 'MongoDB', icon: <SiMongodb />, level: 'Database' },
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