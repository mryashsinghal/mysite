import React from 'react'

import SectionWrapper from './SectionWrapper';

import {
   FaArrowRight
} from 'react-icons/fa';


const accomplishmentsData =[
  { value: "1000+", label: "DSA problems solved" }, // [1]
  { value: "365", label: "Day coding streak on LeetCode" }, // [1]
  { value: "1693", label: "CodeChef Rating (3-star)" },
  { value: "HackerRank", label: "Problem Solving Intermediate Certificate" },
  { value: "RedHat", label: "Semi-Finalist in WoodPecker Hackathon" }

];

const certificatesData =[
  "Career Essentials in Generative AI by Microsoft", // [1]
  "Web Development with Node.js and MongoDB", // [1]
  "Fundamentals of Machine Learning", // [1]
  "HackerRank Problem Solving (Intermediate) Certification", // [1]
  "Global Rank 149 in CodeChef Starters (173)", // [1]
  "Semi-finalist in a national-level hackathon by RedHat"]; // [1];

const Accomplishments = () => {
  return (
   <SectionWrapper id="accomplishments" title="Accomplishments">
    {/* Stats Grid */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
      {accomplishmentsData.map((stat) => (
        <div key={stat.label} className="bg-brand-light-dark p-6 rounded-lg text-center">
          <p className="text-4xl font-bold text-brand-accent mb-2">{stat.value}</p>
          <p className="text-brand-text-secondary">{stat.label}</p>
        </div>
      ))}
    </div>
    {/* Certificates List */}
    <div className="bg-brand-light-dark p-8 rounded-lg">
      <h3 className="text-2xl font-semibold text-white mb-6 text-center">Certificates & Achievements</h3>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
        {certificatesData.map((cert) => (
          <li key={cert} className="flex items-center gap-3 text-brand-text-secondary">
            <span className="text-brand-accent"><FaArrowRight /></span>
            {cert}
          </li>
        ))}
      </ul>
    </div>
  </SectionWrapper>
  )
}

export default Accomplishments;
