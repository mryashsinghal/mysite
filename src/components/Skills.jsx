import React from 'react'
import SectionWrapper from './SectionWrapper'
import { motion } from 'framer-motion'
import {
  SiReact, SiTailwindcss, SiJavascript, SiHtml5, SiCss3,
  SiNodedotjs, SiMysql, SiExpress, SiCplusplus,
  SiPython, SiGit, SiGithub, SiPostman, SiStripe, SiMongodb
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa'

const SKILLS = [
  {
    category: "Frontend",
    items: [
      { name: 'React', icon: SiReact, color: '#61dafb' },
      { name: 'Tailwind', icon: SiTailwindcss, color: '#38bdf8' },
      { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e' },
      { name: 'HTML5', icon: SiHtml5, color: '#e34f26' },
      { name: 'CSS3', icon: SiCss3, color: '#1572b6' },
    ]
  },
  {
    category: "Backend",
    items: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#6cc24a' },
      { name: 'Express', icon: SiExpress, color: '#8f8f8f' },
      { name: 'MySQL', icon: SiMysql, color: '#00758f' },
      { name: 'MongoDB', icon: SiMongodb, color: '#4db33d' },
    ]
  },
  {
    category: "Languages",
    items: [
      { name: 'C++', icon: SiCplusplus, color: '#00599c' },
      { name: 'Java', icon: FaJava, color: '#5382a1' },
      { name: 'Python', icon: SiPython, color: '#3776ab' },
    ]
  },
  {
    category: "Tools",
    items: [
      { name: 'Git', icon: SiGit, color: '#f05032' },
      { name: 'GitHub', icon: SiGithub, color: '#ffffff' },
      { name: 'Postman', icon: SiPostman, color: '#ef5b25' },
      { name: 'Stripe', icon: SiStripe, color: '#635bff' },
    ]
  }
]

const Skills = () => {
  return (
    <SectionWrapper id="skills" title="Skills & Technologies">
      <div className="skills-container">
        {SKILLS.map((skillGroup, groupIndex) => (
          <motion.div 
            key={skillGroup.category}
            className="skill-group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: groupIndex * 0.2 }}
          >
            <h3 className="category-title">{skillGroup.category}</h3>
            <div className="skills-grid">
              {skillGroup.items.map((skill, index) => {
                const Icon = skill.icon
                return (
                  <motion.div
                    key={skill.name}
                    className="skill-card"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Icon style={{ color: skill.color }} className="skill-icon" />
                    <span className="skill-name">{skill.name}</span>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        ))}
      </div>

      <style>{`
        .skills-container {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          padding: 1rem;
        }

        .skill-group {
          background: rgba(255, 255, 255, 0.03);
          border-radius: 16px;
          padding: 1.5rem;
          border: 1px solid rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
        }

        .category-title {
          color: #7C3AED;
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 1rem;
          background: linear-gradient(90deg, #7C3AED, #06B6D4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 1rem;
        }

        .skill-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.03);
          cursor: pointer;
        }

        .skill-icon {
          font-size: 2rem;
          filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.1));
        }

        .skill-name {
          color: #e6eef8;
          font-size: 0.9rem;
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .skills-grid {
            grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
          }
          
          .skill-card {
            padding: 0.8rem;
          }

          .skill-icon {
            font-size: 1.5rem;
          }

          .skill-name {
            font-size: 0.8rem;
          }
        }
      `}</style>
    </SectionWrapper>
  )
}

export default Skills