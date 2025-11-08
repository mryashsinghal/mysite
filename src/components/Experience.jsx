// ...existing code...
import React from 'react'
import { motion } from 'framer-motion'

import SectionWrapper from './SectionWrapper'

// ...existing code...
const ExperienceItem = ({ role, company, dates, description, index }) => {
  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.98 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } }
  }

  return (
    <motion.article
      className="experience-item"
      variants={itemVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -6, scale: 1.01 }}
    >
      <span className="timeline-dot" aria-hidden="true" />
      <div className="item-content">
        <div className="item-header">
          <h3 className="role">{role}</h3>
          <span className="dates">{dates}</span>
        </div>
        <p className="company">{company}</p>
        <ul className="description">
          {description.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      </div>
    </motion.article>
  )
};

// ...existing code...
const experienceData = [
  {
    role: "Project Admin",
    company: "Social (Formerly Script Foundation)",
    dates: "Jun 2025 – Aug 2025",
    description: [
      "Led frontend contributors and enforced UI best practices.",
      "Mentored members to improve contributions and code quality.",
      "Owned frontend architecture and delivered critical features on time.",
      "Reviewed and merged PRs to maintain high standards.",
    ],
  },
  {
    role: "Open Source Contributor",
    company: "Social Summer of Code",
    dates: "Jun 2024 – Aug 2024",
    description: [
      "Optimized codebase, refactored components and reduced technical debt.",
      "Performed testing and root cause analysis increasing reliability by ~15%.",
    ],
  },
];
// ...existing code...

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18
    }
  }
}

const Experience = () => {
  return (
    <SectionWrapper id="experience" title="Experience">
      <motion.div
        className="timeline"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className="timeline-line" aria-hidden="true" />
        {experienceData.map((item, index) => (
          <ExperienceItem key={index} index={index} {...item} />
        ))}
      </motion.div>

      <style>{`
        .timeline {
          position: relative;
          padding-left: 3rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .timeline-line {
          position: absolute;
          left: 1.2rem;
          top: 0.5rem;
          bottom: 0.5rem;
          width: 4px;
          border-radius: 8px;
          background: linear-gradient(180deg, rgba(124,58,237,0.9), rgba(6,182,212,0.9));
          box-shadow: 0 0 18px rgba(99,102,241,0.08);
          overflow: hidden;
          animation: slideGlow 3s linear infinite;
        }

        @keyframes slideGlow {
          0% { filter: brightness(0.9) saturate(1); transform: translateY(0); }
          50% { filter: brightness(1.2) saturate(1.1); transform: translateY(-4%); }
          100% { filter: brightness(0.95) saturate(1); transform: translateY(0); }
        }

        .experience-item {
          position: relative;
          display: flex;
          gap: 1rem;
          margin-left: 0.6rem;
          padding: 1rem;
          background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.04);
          box-shadow: 0 8px 30px rgba(2,6,23,0.6);
          transition: box-shadow 0.2s ease, transform 0.18s ease;
        }

        .experience-item:focus-within,
        .experience-item:hover {
          box-shadow: 0 16px 40px rgba(124,58,237,0.12);
          border-color: rgba(124,58,237,0.16);
        }

        .timeline-dot {
          position: absolute;
          left: -1.6rem;
          top: 1.05rem;
          width: 14px;
          height: 14px;
          background: radial-gradient(circle at 30% 30%, #fff, transparent 40%), linear-gradient(45deg,#7C3AED,#06B6D4);
          border-radius: 50%;
          border: 3px solid rgba(3,7,18,0.6);
          box-shadow: 0 8px 24px rgba(124,58,237,0.18);
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          70% { transform: scale(1.45); opacity: 0.18; }
          100% { transform: scale(1); opacity: 1; }
        }

        .item-content {
          flex: 1;
        }

        .item-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 1rem;
        }

        .role {
          color: #e6eef8;
          font-size: 1.15rem;
          font-weight: 700;
          margin: 0;
        }

        .dates {
          color: rgba(230,238,248,0.7);
          font-size: 0.9rem;
          white-space: nowrap;
        }

        .company {
          margin: 0.35rem 0;
          color: #9be2ff;
          font-weight: 600;
        }

        .description {
          margin: 0.5rem 0 0 1rem;
          color: rgba(230,238,248,0.85);
          list-style: disc;
          padding-left: 0.6rem;
          display: grid;
          gap: 0.45rem;
        }

        @media (max-width: 768px) {
          .timeline { padding-left: 2rem; }
          .timeline-line { left: 0.95rem; }
          .timeline-dot { left: -1.3rem; top: 0.9rem; width: 12px; height: 12px; }
          .experience-item { padding: 0.9rem; border-radius: 10px; }
        }
      `}</style>
    </SectionWrapper>
  )
}

export default Experience;
