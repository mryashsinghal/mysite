import React, { useEffect, useRef } from 'react'
import {
  FaLinkedin, FaGithub, FaDownload, FaArrowRight
} from 'react-icons/fa';
import { SiCodechef } from 'react-icons/si';
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';
import { FiExternalLink } from 'react-icons/fi';

// ...existing code...
function Hero() {
  const videoRef = useRef(null);

  useEffect(() => {
    // Respect user's reduced-motion preference
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches && videoRef.current) {
      try { videoRef.current.pause(); } catch (e) {}
    }
  }, []);

  return (
    <div>
      <section id="hero" className="h-screen flex items-center justify-center text-center px-4 relative ">
        {/* Background video (place public/assets/hero-bg.mp4 in your project) */}
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ zIndex:  0 }}
          src="hero2.mp4"
          poster="/assets/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />

        {/* Dark overlay so text remains legible */}
        <div className="absolute inset-0 bg-black/45" style={{ zIndex: -25 }} />

        {/* Decorative animated blobs */}
       {/*  <svg className="absolute left-[-10%] top-0 w-96 h-96 opacity-30 -z10 animate-blob" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <g transform="translate(300,300)">
            <path fill="#7C3AED" d="M120,-160C161,-121,186,-66,186,-8C186,50,161,99,120,137C79,175,22,202,-32,202C-86,202,-171,175,-202,137C-233,99,-210,50,-210,-8C-210,-66,-233,-121,-202,-160C-171,-199,-86,-220,-32,-203C22,-187,79,-152,120,-160Z"/>
          </g>
        </svg>

        <svg className="absolute right-[-5%] bottom-0 w-72 h-72 opacity-25 -z10 animate-blob animation-slow" viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <g transform="translate(300,300)">
            <path fill="#06B6D4" d="M97,-136C121,-105,125,-64,144,-25C163,14,197,52,187,88C177,124,125,158,81,175C37,191,-12,190,-61,179C-110,168,-159,148,-168,110C-177,72,-146,15,-135,-38C-124,-91,-133,-136,-107,-169C-81,-203,-41,-225,-4,-220C32,-214,65,-182,97,-136Z"/>
          </g>
        </svg> */}

        <div className="max-w-3xl mx-auto relative z-10">
          <h1
            className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-white via-indigo-300 to-cyan-200 bg-clip-text text-transparent leading-tight"
            style={{ animation: 'fadeUp .8s ease forwards', opacity: 0, animationDelay: '0.1s' }}
          >
            Yash Singhal
          </h1>

          <p
            className="text-lg md:text-xl text-brand-text-secondary mt-4 max-w-3xl mx-auto"
            style={{ animation: 'fadeUp .9s ease forwards', opacity: 0, animationDelay: '0.25s' }}
          >
            AI-driven final-year Computer Science student and Full-Stack developer — building intelligent agents and consultative solutions that solve real stakeholder problems.
          </p>

          <div className="mt-8 flex justify-center gap-4" style={{ animation: 'fadeUp 1s ease forwards', opacity: 0, animationDelay: '0.45s' }}>
            <a
              href="#projects"
              className="inline-flex items-center gap-3 btn btn-primary transform transition hover:-translate-y-1 hover:shadow-xl"
              aria-label="View my projects"
            >
              View My Work <FaArrowRight />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 btn btn-secondary transform transition hover:-translate-y-1 hover:shadow-xl"
              aria-label="Contact me"
            >
              Get In Touch
            </a>
          </div>

        
        </div>
      </section>

      {/* Component-scoped animations (no extra files or deps) */}
      <style>{`
        @keyframes blob {
          0% { transform: translateY(0) scale(1); }
          33% { transform: translateY(-20px) scale(1.05); }
          66% { transform: translateY(10px) scale(0.98); }
          100% { transform: translateY(0) scale(1); }
        }
        .animate-blob { animation: blob 8s ease-in-out infinite; transform-origin: center; }
        .animation-slow { animation-duration: 12s !important; opacity: 0.9; }

        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        /* subtle pulse for primary button */
        @keyframes pulseShadow {
          0% { box-shadow: 0 8px 20px rgba(124,58,237,0.08); }
          50% { box-shadow: 0 16px 40px rgba(124,58,237,0.12); }
          100% { box-shadow: 0 8px 20px rgba(124,58,237,0.08); }
        }
        .btn.btn-primary { animation: pulseShadow 3.5s ease-in-out infinite; }

        /* reduce motion for users who prefer it */
        @media (prefers-reduced-motion: reduce) {
          .animate-blob, .btn, .btn * { animation: none !important; transition: none !important; }
          video { display:none !important; }
        }
      `}</style>
    </div>
  )
}

export default Hero
// ...existing code...