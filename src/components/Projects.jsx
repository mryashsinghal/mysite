// ...existing code...
import React from 'react'

import SectionWrapper from './SectionWrapper';

import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';
import {
  FaLinkedin, FaGithub, FaDownload, FaArrowRight, FaExternalLinkAlt
} from 'react-icons/fa';

const projectsData = [
  {
    title: "CollabSync",
    description: "Designed a scalable, full-stack solution, enabling real-time collaboration with advanced filters and secure OAuth.",
    tech: ['React', 'Node.js', 'Socket.io','JWT', 'OAuth2.0', 'MongoDB','Express'],
    image: 'Collabsync.png',
    liveUrl: "https://collabsync-frontend.onrender.com/",
    githubUrl: "#",
  },
  {
    title: "Focused Proctoring System",
    description: "A real-time, AI-powered proctoring system using TensorFlow.js to ensure focus during assessments.",
    tech: ['TensorFlow.js', 'React', 'Node.js', 'WebRTC', 'Express'],
    image: 'video.png',
    liveUrl: "https://focus-proctoring.onrender.com/",
    githubUrl: "https://github.com/mryashsinghal/focus-proctoring",
  },
  {
    title: "Movie Review System",
    description: "A full-stack MERN web application that allows users to browse, rate, and review movies.",
    tech: ['MERN', 'Stripe'],
    image: 'Movie.png',
    liveUrl: "https://movie-review-system-pvs6.onrender.com/",
    githubUrl: "https://github.com/mryashsinghal/Movie-Review-System",
  },
  {
    title: "BiteHub",
    description: "Full-stack e-commerce (food delivery) application with real-time order processing and Stripe payment integration.",
    tech: ['React', 'Node', 'Stripe', 'MongoDB', 'Express', 'JWT'],
    image: 'Bitehub.png',
    liveUrl: "https://github.com/mryashsinghal/BiteHub",
    githubUrl: "https://github.com/mryashsinghal/BiteHub",
  },
  {
    title: "Query Ease",
    description: "AI-powered Chatbot to translate natural language queries into MongoDB commands, simplifying database access.",
    tech: ['Node.js', 'NLP', 'MongoDB', 'Express', 'OpenAI API','React'],
    image: 'Queryease.png',
    liveUrl: "https://github.com/mryashsinghal/QueryEase",
    githubUrl: "https://github.com/mryashsinghal/QueryEase",
  },
];

const ProjectCard = ({ title, description, tech = [], image, liveUrl, githubUrl, effectIndex = 0 }) => (
  <a
    href={liveUrl || githubUrl || '#'}
    target="_blank"
    rel="noopener noreferrer"
    className={`project-card group effect-${effectIndex}`}
    aria-label={`Open ${title}`}
  >
    <div className="card-inner">
      <div className="card-media">
        <img src={`${image}`} alt={`${title} screenshot`} className="card-image" />
        <div className="media-overlay" aria-hidden />
      </div>

      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{description}</p>
        <div className="card-tags">{tech.map(t => <span key={t} className="tag">{t}</span>)}</div>
      </div>

      {/* sleek center line (sash) and bubble sits above it */}
      <div className="sash" aria-hidden>
        <div className="sash-line" />
        <div className="sash-bubble">{title}</div>
      </div>

      {/* link icons */}
      <div className="card-cta" aria-hidden>
        <a href={githubUrl} onClick={(e)=>e.stopPropagation()}><FaGithub /></a>
        <a href={liveUrl} onClick={(e)=>e.stopPropagation()}><FaExternalLinkAlt /></a>
      </div>
    </div>

    <style>{`
      .project-card { display:block; width:320px; min-width:260px; margin:0 18px; perspective:1000px; z-index:2; }
      .card-inner {
        position:relative;
        border-radius:16px;
        overflow:hidden;
        background: linear-gradient(180deg, rgba(6,8,12,0.55), rgba(12,14,18,0.55));
        border: 1px solid rgba(255,255,255,0.04);
        box-shadow: 0 18px 60px rgba(2,6,23,0.6);
        transition: transform 420ms cubic-bezier(.16,.84,.3,1), filter 420ms ease, box-shadow 420ms ease;
        transform-style: preserve-3d;
      }

      .card-media { height:160px; overflow:hidden; background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(0,0,0,0.06)); position:relative; }
      .card-image { width:100%; height:100%; object-fit:cover; display:block; transition: transform 520ms ease, filter 420ms ease; }

      .media-overlay { position:absolute; inset:0; pointer-events:none; transition: background 420ms ease, opacity 420ms ease; opacity:0; }

      .card-body { padding:12px 14px 18px 14px; transition: filter 320ms ease, transform 420ms ease; }
      .card-title { margin:0 0 8px 0; color:white; font-weight:700; font-size:1.05rem; }
      .card-desc { margin:0 0 10px 0; color:#c7d6ea; font-size:0.9rem; line-height:1.3; }
      .tag { display:inline-block; margin-right:6px; margin-top:6px; font-size:0.72rem; padding:6px 8px; border-radius:999px; background: rgba(255,255,255,0.03); color:#dbeafe; border:1px solid rgba(255,255,255,0.03); }

      /* sash (center line) */
      .sash { position:absolute; left:0; right:0; top:50%; transform: translateY(-50%); pointer-events:none; z-index:24; display:flex; align-items:center; justify-content:center; }
      .sash-line { width:82%; height:2px; background: linear-gradient(90deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02)); border-radius:2px; filter: blur(.2px); transition: background 300ms ease, transform 300ms ease, opacity 300ms ease; opacity:0.6; }
      .sash-bubble {
        position:absolute;
        top:calc(50% - 28px);
        transform: translateY(-50%);
        padding:8px 14px;
        border-radius:999px;
        background: linear-gradient(90deg, rgba(6,182,212,0.95), rgba(2,6,23,0.98));
        color: #061221;
        font-weight:700;
        font-size:0.85rem;
        box-shadow: 0 12px 40px rgba(6,182,212,0.12);
        opacity:0;
        transition: transform 360ms cubic-bezier(.2,.9,.3,1), opacity 260ms ease, box-shadow 260ms ease;
        backdrop-filter: blur(4px);
        z-index:30;
      }

      .card-cta { position:absolute; top:12px; right:12px; display:flex; gap:8px; z-index:32; opacity:0.9; }
      .card-cta a { color: rgba(255,255,255,0.9); background: rgba(255,255,255,0.02); padding:6px; border-radius:8px; display:inline-flex; align-items:center; justify-content:center; transition: transform 220ms ease, background 220ms ease; }
      .card-cta a:hover { transform: translateY(-4px); background: rgba(255,255,255,0.04); }

      /* base hover behaviour (common) */
      .project-card:hover .card-inner,
      .project-card:focus-within .card-inner {
        transform: translateY(-8px);
        box-shadow: 0 40px 140px rgba(2,6,23,0.78);
      }
      .project-card:hover .sash-line { transform: scaleX(1.03); opacity:1; }
      .project-card:hover .sash-bubble { opacity:1; transform: translateY(-50%) scale(1); }

      /* EFFECT 0: Glass pop + cyan-black bubble + mid-line glow (default) */
      .project-card.effect-0:hover .sash-bubble { background: linear-gradient(90deg, #06B6D4 0%, #000000 100%); color: #e6f7fb; }
      .project-card.effect-0:hover .media-overlay { background: radial-gradient(circle at 30% 20%, rgba(6,182,212,0.14), transparent 20%), linear-gradient(180deg, rgba(255,255,255,0.02), rgba(0,0,0,0.12)); opacity:1; }
      .project-card.effect-0:hover .card-body { filter: blur(2px) saturate(.95); }

      /* EFFECT 1: 3D swivel - image tilts backward, content slides up with frosted overlay */
      .project-card.effect-1:hover .card-image { transform: perspective(900px) translateZ(-24px) rotateX(6deg) scale(1.06); filter: brightness(.86); }
      .project-card.effect-1:hover .card-body { transform: translateY(-8px); filter: blur(2px); }
      .project-card.effect-1 .sash-bubble { background: linear-gradient(90deg, rgba(99,102,241,0.95), rgba(124,58,237,0.9)); color:#fff; }

      /* EFFECT 2: Film-strip reveal - dark vignette + slide up text, bubble with outline */
      .project-card.effect-2 .media-overlay { background: linear-gradient(180deg, rgba(0,0,0,0.35), rgba(0,0,0,0.5)); opacity:0; }
      .project-card.effect-2:hover .media-overlay { opacity:1; }
      .project-card.effect-2:hover .card-title { transform: translateY(-6px); text-shadow: 0 8px 28px rgba(0,0,0,0.6); }
      .project-card.effect-2 .sash-bubble { border: 2px solid rgba(255,255,255,0.06); background: rgba(255,255,255,0.03); color:#fff; }

      /* EFFECT 3: Neon split - left half cyan, right half black with moving line */
      .project-card.effect-3 .card-inner::before {
        content:''; position:absolute; inset:0; background: linear-gradient(90deg, rgba(6,182,212,0.06) 0%, rgba(0,0,0,0.02) 50%); mix-blend-mode: screen; pointer-events:none;
      }
      .project-card.effect-3:hover .sash-line { background: linear-gradient(90deg, rgba(6,182,212,0.9), rgba(0,0,0,0.85)); transform: scaleX(1.06); }
      .project-card.effect-3:hover .sash-bubble { background: linear-gradient(90deg, #06B6D4 0%, #000000 100%); color:#e6f7fb; box-shadow: 0 18px 60px rgba(6,182,212,0.12); }

      /* EFFECT 4: Blur & spotlight - heavy center blur, bright circular spotlight on bubble */
      .project-card.effect-4:hover .card-image { filter: blur(3px) brightness(.7); transform: scale(1.08); }
      .project-card.effect-4:hover .media-overlay { background: radial-gradient(circle at 50% 50%, rgba(255,255,255,0.06), transparent 20%); opacity:1; }
      .project-card.effect-4:hover .sash-bubble { transform: translateY(-66%) scale(1.06); background: linear-gradient(90deg, #06B6D4, #000); color:#e6f7fb; }

      /* EFFECT 5: Slide & shear - content skews, image slides and a thin animated line passes */
      .project-card.effect-5:hover .card-image { transform: translateX(-8px) scale(1.04); filter: brightness(.9); }
      .project-card.effect-5:hover .card-body { transform: translateY(-10px) skewY(-2deg); filter: blur(1.6px); }
      .project-card.effect-5 .sash-line { transition: transform 520ms cubic-bezier(.2,.9,.3,1), background 520ms ease; }
      .project-card.effect-5:hover .sash-line { transform: translateX(6px) scaleX(1.12); background: linear-gradient(90deg,#06B6D4, rgba(255,255,255,0.02)); }

      /* unique micro-animations on different effects */
      .project-card.effect-0 .card-image { transition-duration: 520ms; }
      .project-card.effect-1 .card-image { transition-duration: 720ms; transition-timing-function: cubic-bezier(.18,.9,.3,1); }
      .project-card.effect-2 .card-body { transition: transform 420ms ease, filter 420ms ease; }
      .project-card.effect-3 .card-inner::before { transition: opacity 420ms ease; opacity:0.9; }
      .project-card.effect-4 .media-overlay { transition: opacity 420ms ease, background 420ms ease; }
      .project-card.effect-5 .sash-line { transition-delay: 80ms; }

      /* sliding 1-row carousel: duplicate track for seamless marquee */
      .projects-track { display:flex; align-items:center; gap:0; overflow:hidden; padding:28px 18px; border-radius:14px; position:relative; z-index:1; }
      .projects-track::before { content:''; position:absolute; inset:0; border-radius:14px; background: linear-gradient(120deg, rgba(124,58,237,0.06), rgba(6,182,212,0.04)); z-index:0; pointer-events:none; mix-blend-mode: screen; }
      .track-inner { display:flex; gap:8px; align-items:center; z-index:2; }

      /* marquee animation: slides left continuously; hover to pause */
      .track-marquee { animation: slideLeft 22s linear infinite; will-change: transform; }
      .projects-track:hover .track-marquee, .projects-track:focus-within .track-marquee { animation-play-state: paused; }

      @keyframes slideLeft {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); } /* works with duplicated content */
      }

      /* themed background animation for entire component */
      .projects-bg {
        position:relative;
        padding:22px;
        border-radius:18px;
        overflow:hidden;
        background: linear-gradient(180deg, rgba(12,10,20,0.85), rgba(6,8,12,0.85));
      }
      .projects-bg::before {
        content:'';
        position:absolute;
        inset:-30% -20%;
        background: radial-gradient(circle at 10% 20%, rgba(124,58,237,0.08), transparent 8%),
                    radial-gradient(circle at 80% 80%, rgba(6,182,212,0.06), transparent 10%),
                    linear-gradient(120deg, rgba(7,12,20,0.12), transparent 40%);
        animation: bgFloat 14s ease-in-out infinite;
        z-index:1;
        pointer-events:none;
        mix-blend-mode: screen;
        opacity:0.95;
      }
      @keyframes bgFloat {
        0% { transform: translateY(0) rotate(0deg); opacity:0.9; }
        50% { transform: translateY(-12px) rotate(1.6deg); opacity:1; }
        100% { transform: translateY(0) rotate(0deg); opacity:0.9; }
      }

      /* make track items duplicated container occupy twice width so slideLeft -50% shows seamless loop */
      .track-inner .project-card { margin: 0 14px; }
      .track-inner.dup { gap:24px; }

      /* responsive */
      @media (max-width: 920px) {
        .project-card { width:280px; min-width:240px; }
        .card-media { height:140px; }
      }
      @media (max-width:600px) {
        .project-card { width:240px; min-width:220px; margin:0 10px; }
        .card-media { height:120px; }
        .sash-bubble { font-size:0.75rem; padding:6px 10px; }
      }

      /* reduced motion */
      @media (prefers-reduced-motion: reduce) {
        .track-marquee { animation: none !important; transform:none !important; }
        .project-card, .card-image, .sash-bubble { transition: none !important; }
      }
    `}</style>
  </a>
);

const Projects = () => {
  // duplicate list for marquee seamless loop
  const loopItems = [...projectsData, ...projectsData];

  return (
    <SectionWrapper id="projects" title="Projects">
      <div className="projects-bg">
        <div className="projects-track" role="region" aria-label="Project carousel">
          {/* duplicate sequence to create seamless marquee; effectIndex uses original project's position */}
          <div className="track-inner track-marquee" aria-hidden="false">
            {loopItems.map((project, idx) => {
              const originalIndex = idx % projectsData.length
              return <ProjectCard key={`${project.title}-${idx}`} {...project} effectIndex={originalIndex % 6} />
            })}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

export default Projects;
// ...existing code...