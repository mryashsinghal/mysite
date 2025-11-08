// ...existing code...
import React from 'react'
import SectionWrapper from './SectionWrapper'
import InfoItem from './InfoItem'
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md'
import { FaLinkedin, FaGithub, FaDownload } from 'react-icons/fa'

const DRIVE_RESUME_URL = 'https://drive.google.com/file/d/1Q7foIOiUwx2hF72mPcypn0DASGp-qm5n/view?usp=drive_link' // <-- replace with your Drive resume link
// ...existing code...
const MAIL = 'dpyashsinghal@gmail.com'
const MAILTO = `mailto:${MAIL}?subject=Let's collaborate&body=Hi Yash,%0D%0A%0D%0AI came across your portfolio and would like to connect.%0D%0A%0D%0ABest regards`

// ...rest of the code remains the same...
const Contact = () => {
  return (
    <SectionWrapper id="contact" title="Get In Touch">
      <div className="contact-stage">
        <div className="contact-inner">
          <div className="contact-left">
            <div className="eyebrow">I'm open to opportunities</div>
            <h2 className="big-title">
              Let's build something<br/>meaningful together.
            </h2>
            <p className="lead">
              Interested in AI, full‑stack work, or open source collaboration? Drop a quick email. I reply fast.
            </p>

            <div className="actions">
              <a className="btn btn-primary email" href={MAILTO} aria-label="Send email to Yash" onClick={() => console.log('Email link clicked')}>
                <MdEmail className="icon" /> Email Me
              </a>

              <a
                className="btn btn-ghost resume"
                href={DRIVE_RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download resume"
              >
                <FaDownload className="icon" /> Download Resume
              </a>
            </div>
          </div>

          
        </div>
      </div>

      <style>{`
        :root {
          --accent-a: #7C3AED;
          --accent-b: #06B6D4;
          --bg-0: rgba(6,8,12,0.7);
          --glass: rgba(255,255,255,0.03);
        }

        .contact-stage {
          padding: 36px 18px;
          border-radius: 14px;
          position: relative;
          overflow: hidden;
        }

        /* animated theme backdrop */
        .contact-stage::before {
          content: '';
          position: absolute;
          inset: -20% -10%;
          z-index: 0;
          background:
            radial-gradient(circle at 10% 20%, rgba(124,58,237,0.08), transparent 6%),
            radial-gradient(circle at 85% 80%, rgba(6,182,212,0.06), transparent 8%);
          animation: floatBg 12s ease-in-out infinite;
          mix-blend-mode: screen;
          opacity: 0.95;
        }
        @keyframes floatBg {
          0% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-12px) scale(1.03); }
          100% { transform: translateY(0) scale(1); }
        }

        .contact-inner {
          position: relative;
          z-index: 2;
          display: flex;
          gap: 20px;
          align-items: center;
          justify-content: center;
          min-height: 48vh;
        }

        /* center and enlarge text */
        .contact-left {
          text-align: center;
          max-width: 820px;
          padding: 18px;
          border-radius: 12px;
          background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
          border: 1px solid rgba(255,255,255,0.03);
          box-shadow: 0 20px 60px rgba(2,6,23,0.6);
        }

        .eyebrow { color: #a7c3e6; font-size: 0.95rem; margin-bottom: 8px; font-weight:600; }

        .big-title {
          margin: 6px 0 12px;
          font-size: clamp(1.8rem, 3.8vw, 3rem);
          line-height: 1.05;
          font-weight: 800;
          letter-spacing: -0.6px;
          /* gradient animated text */
          background: linear-gradient(90deg, var(--accent-a), var(--accent-b));
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: hueShift 6s linear infinite;
        }
        @keyframes hueShift {
          0% { filter: hue-rotate(0deg) saturate(1); }
          50% { filter: hue-rotate(16deg) saturate(1.05); }
          100% { filter: hue-rotate(0deg) saturate(1); }
        }

        .lead {
          color: #bcd7f3;
          font-size: 1.05rem;
          margin-bottom: 18px;
          opacity: 0.95;
        }

        .actions { display:flex; gap:12px; justify-content:center; align-items:center; flex-wrap:wrap; }

        .btn {
          display:inline-flex;
          align-items:center;
          gap:10px;
          padding: 12px 16px;
          border-radius: 12px;
          font-weight:700;
          text-decoration:none;
          color: white;
          border: 1px solid rgba(255,255,255,0.06);
          box-shadow: 0 8px 30px rgba(2,6,23,0.45);
          transition: transform 240ms cubic-bezier(.2,.9,.3,1), box-shadow 240ms ease, background 240ms ease, filter 240ms ease;
        }

        .btn .icon { font-size:1.05rem; }

        .btn-primary {
          background: linear-gradient(90deg, var(--accent-a), var(--accent-b));
        }
        .btn-primary:hover { transform: translateY(-6px) scale(1.02); box-shadow: 0 36px 120px rgba(7,20,50,0.7); filter: saturate(1.05); }

        .btn-ghost {
          background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
          color: #d6e8ff;
          border: 1px solid rgba(255,255,255,0.06);
        }
        .btn-ghost:hover { transform: translateY(-6px); box-shadow: 0 28px 100px rgba(2,6,23,0.58); }

        /* right side floating card (decorative) */
        .contact-right {
          width: 320px;
          display:flex;
          align-items:center;
          justify-content:center;
        }
        .floating-card {
          width: 100%;
          padding: 14px;
          border-radius: 14px;
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.03);
          box-shadow: 0 12px 40px rgba(2,6,23,0.55);
          position: relative;
          text-align:left;
        }
        .info-row { display:flex; flex-direction:column; gap:8px; }
        .pulse-orb {
          position:absolute;
          right: -24px;
          top: -18px;
          width:92px;
          height:92px;
          border-radius:999px;
          background: radial-gradient(circle at 30% 30%, rgba(124,58,237,0.18), rgba(6,182,212,0.06));
          filter: blur(18px);
          opacity:0.9;
          animation: orbBeat 3s ease-in-out infinite;
        }
        @keyframes orbBeat {
          0% { transform: scale(1); opacity:0.9; }
          50% { transform: scale(1.06); opacity:1; }
          100% { transform: scale(1); opacity:0.9; }
        }

        /* center layout on small screens: hide right card and enlarge center */
        @media (max-width: 920px) {
          .contact-inner { flex-direction: column; gap:14px; padding: 6px 10px; }
          .contact-right { display:none; }
          .contact-left { width:100%; }
        }

        /* respects reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .contact-stage::before, .pulse-orb, .big-title { animation: none !important; }
          .btn, .big-title { transition: none !important; }
        }
      `}</style>
    </SectionWrapper>
  )
}

export default Contact