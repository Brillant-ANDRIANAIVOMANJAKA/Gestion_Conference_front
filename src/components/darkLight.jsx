import { useState, useEffect } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

const ThemeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "dark"; 
  });

  useEffect(() => {
    
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]); 

  const toggleDarkMode = () => {
    setIsDarkMode((prevMode) => !prevMode); 
    localStorage.setItem("theme", !isDarkMode ? "dark" : "light"); 
  };

  return (
    <div className="p-2 flex items-center w-10 h-10 justify-center rounded-full dark:bg-dark-card bg-bg-shadow">
      <button
        onClick={toggleDarkMode}
        className="text-xl dark:text-white focus:outline-none"
      >
        {isDarkMode ? <FaSun /> : <FaMoon />}
      </button>
    </div>
  );
};

export default ThemeToggle;
