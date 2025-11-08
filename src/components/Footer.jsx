import React from 'react'

import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';
import {
  FaLinkedin, FaGithub, FaDownload, FaArrowRight
} from 'react-icons/fa';
import { SiCodechef , SiLeetcode} from "react-icons/si";
const SocialLink = ({ href, icon }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-brand-text-secondary text-3xl hover:text-brand-accent transition-colors"
  >
    {icon}
  </a>
);

const Footer = () => {
  return (
   <footer className="bg-brand-light-dark py-8">
    <div className="max-w-6xl mx-auto px-4 md:px-10 text-center text-brand-text-secondary">
      <div className="flex justify-center gap-6 mb-4">
        <SocialLink href="https://linkedin.com/in/yash-singhal" icon={<FaLinkedin />} />
        <SocialLink href="https://github.com/mryashsinghal" icon={<FaGithub />} />
        <SocialLink href="https://leetcode.com/dpyashsinghal" icon={<SiLeetcode />} />
        <SocialLink href="https://www.codechef.com/users/dpyash" icon={<SiCodechef />} />
      </div>
      <p>&copy; {new Date().getFullYear()} Yash Singhal. All rights reserved.</p>
    </div>
  </footer>
  )
}

export default Footer;
