import React from 'react'

import { FaDownload } from "react-icons/fa";

const DownloadResumeButton = ({ children }) => {

  <a
    href="/Yash Singhal Latest CV.pdf" // [1]
    download="Yash Singhal Latest CV.pdf"
    className="btn btn-primary inline-flex items-center gap-2"
  >
    {children} <FaDownload />
  </a>
}

export default DownloadResumeButton
