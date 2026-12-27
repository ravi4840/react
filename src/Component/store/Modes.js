import './Modes.css'
import React, { useState } from 'react'

function Modes() {
    const [darkMode, setDarkMode] = useState(false)
  return (
    <div className={darkMode ? "container dark" : "container light"}>
      <div className="theme-card">
        <h1>{darkMode ? "🌙 Dark Mode" : "☀️ Light Mode"}</h1>

        <p>
          Click the button below to switch between Light and Dark themes.
        </p>

        <button
          className="toggle-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️ Switch to Light" : "🌙 Switch to Dark"}
        </button>
      </div>
    </div>
  );
}


export default Modes
