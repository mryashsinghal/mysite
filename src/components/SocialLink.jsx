import React from 'react'

const SocialLink = ({ href, icon }) => {
  return (
    <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-brand-text-secondary text-3xl hover:text-brand-accent transition-colors"
  >
    {icon}
  </a>
  )
}

export default SocialLink;
