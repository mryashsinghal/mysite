import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaLinkedin, FaGithub, FaDownload, FaArrowRight
} from 'react-icons/fa'
import { SiCodechef } from 'react-icons/si'
import { MdEmail, MdPhone, MdLocationOn, MdMenu, MdClose } from 'react-icons/md'
import { FiExternalLink } from 'react-icons/fi'
import DownloadResumeButton from './DownloadResumeButton'

const NavLink = ({ href, children }) => {
  const [isHovered, setIsHovered] = useState(false)
  
  return (
    <motion.a
      href={href}
      className="relative px-3 py-2 text-brand-text-secondary hover:text-white transition-colors"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {children}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className="absolute bottom-0 left-0 h-0.5 w-full bg-gradient-to-r from-purple-500 to-cyan-500 origin-left"
      />
    </motion.a>
  )
}

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-brand-dark/90 backdrop-blur-md shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 md:px-10 py-4">
        <div className="flex justify-between items-center">
          <motion.a
            href="#hero"
            className="text-2xl font-bold text-white"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
              Portfolio
            </span>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <NavLink href="#about">About</NavLink>
            <NavLink href="#experience">Experience</NavLink>
            <NavLink href="#projects">Projects</NavLink>
            <NavLink href="#contact">Contact</NavLink>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <DownloadResumeButton className="bg-gradient-to-r from-purple-500 to-cyan-500 text-white px-4 py-2 rounded-lg flex items-center gap-2">
                Resume <FaDownload className="text-sm" />
              </DownloadResumeButton>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <MdClose size={24} /> : <MdMenu size={24} />}
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4"
            >
              <div className="flex flex-col space-y-4 bg-brand-dark/95 backdrop-blur-lg rounded-lg p-4">
                <a href="#about" className="text-brand-text-secondary hover:text-white transition-colors">About</a>
                <a href="#experience" className="text-brand-text-secondary hover:text-white transition-colors">Experience</a>
                <a href="#projects" className="text-brand-text-secondary hover:text-white transition-colors">Projects</a>
                <a href="#contact" className="text-brand-text-secondary hover:text-white transition-colors">Contact</a>
                <DownloadResumeButton className="bg-gradient-to-r from-purple-500 to-cyan-500 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2">
                  Resume <FaDownload className="text-sm" />
                </DownloadResumeButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Background Gradient Line */}
      <motion.div 
        className="absolute bottom-0 left-0 w-full h-[1px]"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(124,58,237,0.5), rgba(6,182,212,0.5), transparent)'
        }}
        animate={{
          opacity: isScrolled ? 1 : 0
        }}
      />
    </motion.header>
  )
}