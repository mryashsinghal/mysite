import React from 'react'
import SectionWrapper from './SectionWrapper';
import SocialLink from './SocialLink';
import InfoItem from './InfoItem';

import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';
import {
  FaLinkedin, FaGithub, FaDownload,
} from 'react-icons/fa';
import { SiCodechef , SiLeetcode} from "react-icons/si";

const About = () => {
  return (
    <SectionWrapper id="about" title="  ">
      
      <div className="relative">
        
        {/* Subtle decorative background shape */}
        <div className="absolute -left-24 -top-10 w-72 h-72 rounded-2xl bg-gradient-to-br from-indigo-700/20 to-cyan-500/10 blur-3xl -z-10 animate-floating-slow" aria-hidden />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          {/* Profile/avatar block */}
          <div className="md:col-span-1 flex justify-center">
            <div className="relative w-64 h-64">
              {/* Glass frame with animated ring */}
              <div className="absolute inset-0 rounded-full bg-white/6 border border-white/6 shadow-2xl backdrop-blur-sm flex items-center justify-center p-3 transform transition hover:-translate-y-2 hover:scale-105 will-change-transform">
                <div className="relative w-full h-full rounded-full overflow-hidden ring-4 ring-white/6">
                  <img
                    src="profile.png"
                    alt="Yash Singhal — profile"
                    className="w-full h-full object-cover"
                  />
                  {/* subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent mix-blend-overlay" />
                </div>
              </div>

              {/* Floating mini cards (stats / quick links) */}
              <div className="absolute -right-6 bottom-0 w-40 p-3 bg-brand-light-dark/90 rounded-xl border border-white/6 shadow-lg animate-pop">
                <p className="text-sm text-brand-text-secondary">DSA Solved</p>
                <p className="text-xl font-semibold text-white">1000+</p>
              </div>

              <div className="absolute -left-6 top-0 w-36 p-2 bg-gradient-to-r from-indigo-600 to-cyan-400 text-white rounded-lg shadow-md transform rotate-3 animate-wiggle hidden md:block">
                <p className="text-xs">AI · Full-Stack</p>
              </div>
            </div>
          </div>

          {/* Content block */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-semibold text-white mb-4 relative overflow-hidden">
              <span className="inline-block mr-3 text-brand-accent animate-underline">Who I Am</span>
              {/* animated underline accent */}
              <span className="absolute left-0 -bottom-1 w-full h-1 bg-gradient-to-r from-indigo-400 to-cyan-300 opacity-20 animate-underline-slide" />
            </h3>

            <p className="text-brand-text-secondary mb-6 max-w-prose animate-fade-up">
              I'm a final-year Computer Science student at AKGEC with a passion for complex problem-solving and building intelligent, scalable systems. I work at the intersection of full-stack development and AI — transforming stakeholder needs into robust, production-ready solutions. I enjoy optimizing systems, building reliable products, and mentoring contributors to ship high-quality software.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-lg bg-gradient-to-br from-white/3 to-white/2 border border-white/6 shadow-sm animate-card">
                <InfoItem icon={<MdEmail />} text="dpyashsinghal@gmail.com" />
              </div>
              <div className="p-4 rounded-lg bg-gradient-to-br from-white/3 to-white/2 border border-white/6 shadow-sm animate-card delay-1">
                <InfoItem icon={<MdPhone />} text="+91 7302675959" />
              </div>
              <div className="p-4 rounded-lg bg-gradient-to-br from-white/3 to-white/2 border border-white/6 shadow-sm animate-card delay-2">
                <InfoItem icon={<MdLocationOn />} text="Ghaziabad, UP" />
              </div>
              <div className="p-4 rounded-lg bg-gradient-to-br from-white/3 to-white/2 border border-white/6 shadow-sm animate-card delay-3">
                <InfoItem icon={<FaDownload />} text={<a href="https://drive.google.com/file/d/1Q7foIOiUwx2hF72mPcypn0DASGp-qm5n/view?usp=drive_link" className="underline">Download Resume</a>} />
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <SocialLink href="https://linkedin.com/in/yash-singhal" icon={<FaLinkedin />} className="animate-social" aria-label="LinkedIn" />
              <SocialLink href="https://github.com/mryashsinghal" icon={<FaGithub />} className="animate-social delay-1" aria-label="GitHub" />
              <SocialLink href="https://leetcode.com/dpyashsinghal" icon={<SiLeetcode />} className="animate-social delay-2" aria-label="LeetCode" />
              <SocialLink href="https://www.codechef.com/users/dpyash" icon={<SiCodechef />} className="animate-social delay-3" aria-label="CodeChef" />
            </div>
          </div>
        </div>
      </div>

      {/* Local component animations (keeps code self-contained) */}
      <style>{`
        /* Floating/decorative animations */
        @keyframes floating {
          0%{ transform: translateY(0px); }
          50%{ transform: translateY(-12px); }
          100%{ transform: translateY(0px); }
        }
        .animate-floating-slow { animation: floating 9s ease-in-out infinite; }

        @keyframes pop {
          0% { transform: translateY(12px) scale(.98); opacity: 0; }
          60% { transform: translateY(-6px) scale(1.02); opacity: 1; }
          100% { transform: translateY(0) scale(1); opacity: 1; }
        }
        .animate-pop { animation: pop 900ms cubic-bezier(.16,.84,.3,1) both; }

        @keyframes wiggle {
          0% { transform: rotate(3deg); }
          50% { transform: rotate(-3deg); }
          100% { transform: rotate(3deg); }
        }
        .animate-wiggle { animation: wiggle 6s ease-in-out infinite; transform-origin: center; }

        /* card entrance */
        @keyframes cardIn {
          0% { opacity: 0; transform: translateY(18px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-card { animation: cardIn 600ms ease forwards; }
        .animate-card.delay-1 { animation-delay: 80ms; }
        .animate-card.delay-2 { animation-delay: 160ms; }
        .animate-card.delay-3 { animation-delay: 240ms; }

        /* heading underline slide */
        @keyframes underlineSlide {
          0% { transform: translateX(-100%); opacity: 0; }
          100% { transform: translateX(0); opacity: 1; }
        }
        .animate-underline-slide { animation: underlineSlide 1s ease forwards; }

        /* fade up for paragraph */
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up, .animate-fade-up { animation: fadeUp 700ms ease forwards; }
        .animate-fade-up { animation-delay: 120ms; }

        /* social icon subtle pop */
        @keyframes socialPop {
          0% { transform: translateY(6px) scale(.98); opacity: 0; }
          60% { transform: translateY(-2px) scale(1.03); opacity: 1; }
          100% { transform: translateY(0) scale(1); opacity: 1; }
        }
        .animate-social { display:inline-flex; align-items:center; justify-content:center; border-radius:9999px; padding:.5rem; background:transparent; transition:transform .18s ease, box-shadow .18s ease; animation: socialPop .6s both; }
        .animate-social.delay-1 { animation-delay: 70ms; }
        .animate-social.delay-2 { animation-delay: 140ms; }
        .animate-social.delay-3 { animation-delay: 210ms; }
        .animate-social:hover { transform: translateY(-6px) scale(1.05); box-shadow: 0 8px 30px rgba(2,6,23,0.6); }

        /* reduce motion preference */
        @media (prefers-reduced-motion: reduce) {
          .animate-floating-slow, .animate-pop, .animate-wiggle, .animate-card, .animate-underline-slide, .animate-fade-up, .animate-social { animation: none !important; transition:none !important; }
        }
      `}</style>
    </SectionWrapper>
  )
}

export default About;