/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "white-custom": "#ffffff",
        "white-bg":"#fdfdfdfb",
        "gray":'#666666',
        "gray-hover":"#868686",
        "tsipika":'#e7e5e5fb',
        "red-custom":'#B73F23',
        "blue-custom": "#0198A4",
        "blue-custom-300": "#3d4d68",
        "vert-custom": "#227B1B",
        "vert-custom-hover": "#03C1D0",
        "bg-annuler":"rgb(228, 154, 154)",
        "bg-encour":'rgba(248, 246, 135, 0.685)',
        "gray-custom": "#585555",
        "vert-matt-custom": "#0199a41f",
        "dark-bg": "#1a202c", 
        "dark-text": "#e2e8f0", 
        "dark-card": "#2d3748",
        'dark-calendar:':'#0522241f',
        'bg-border':'#fdfdfd',
        'bg-shadow':"rgba(0,0,0,0.07)",
        'bg-card':'#68ACB1',
        "text-encour":'rgb(252, 249, 62)',
      },
    },
  },
  plugins: [],
  darkMode:'class',
};
