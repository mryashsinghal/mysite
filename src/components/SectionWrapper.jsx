import React from 'react'

const SectionWrapper = ({ id, title, children }) => {
  return (
    <section id={id} className="py-20 px-4 md:px-10 max-w-6xl mx-auto">
    <h2 className="text-3xl font-bold mb-12 text-center text-white">
      {title}
    </h2>
    {children}
  </section>
  )
}

export default SectionWrapper;
