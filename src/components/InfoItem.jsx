import React from 'react'

const InfoItem = ({ icon, text }) => {
  return (
    <div className="flex items-center gap-3">
    <span className="text-brand-accent text-xl">{icon}</span>
    <span className="text-brand-text-secondary">{text}</span>
  </div>
  )
}

export default InfoItem
