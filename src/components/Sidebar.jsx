import React, { useState, useContext } from "react";
import {
  FaSun,
  FaMoon,
  FaSignOutAlt,
  FaUser,
  FaCaretDown,
  FaCaretUp,
} from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { UserContext } from "./UserProvider";
import LogoutConfirmation from "./LogoutConfirmation";
import VoirProfil from "../pages/Form/VoirProfil";

const Sidebar = ({ menuItems = [], theme, setTheme, userRole }) => {
  const {user} = useContext(UserContext);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isConfirmLogoutOpen, setIsConfirmLogoutOpen] = useState(false);
  const [isVoirProfilOpen, setIsVoirProfilOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    setIsConfirmLogoutOpen(true);
  };

  const confirmLogout = () => {
    console.log("Déconnexion confirmée");
    setIsConfirmLogoutOpen(false);
    localStorage.clear(); 
    navigate('/login', { replace: true });

    window.history.pushState(null, '', window.location.href);
    window.addEventListener('popstate', () => {
    navigate('/login', { replace: true });
    });
  };

  const cancelLogout = () => {
    setIsConfirmLogoutOpen(false);
  };

  const handleVoirProfilClick = () => {
    setIsVoirProfilOpen(true);
  };

  const handleCloseVoirProfil = () => {
    setIsVoirProfilOpen(false);
  };

  return (
    <div
    className={`h-screen ${
      theme === "dark" ? "bg-dark-900" : "bg-light-900"
    } text-white flex flex-col justify-between p-4 w-64 relative hidden md:flex`}
    >
      
      {isConfirmLogoutOpen && (
          <LogoutConfirmation onConfirm={confirmLogout} onCancel={cancelLogout} />
        )}

      <div>
        <div className="flex items-center space-x-2 mb-8">
          <div className="bg-white p-2 rounded-full">
            <img src="meet_logo.png" alt="Logo" className="h-8 w-12" />
          </div>
          <span className="text-xl font-bold">CA2E</span>
        </div>

        <nav className="flex flex-col space-y-4">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center space-x-2 p-2 rounded-lg ${
                location.pathname === item.path
                  ? "bg-blue-custom"
                  : "hover:bg-blue-custom-300"
              }`}
              onClick={() => setIsDropdownOpen(false)}
            >
              {item.icon}
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>
      </div>

      {isVoirProfilOpen && (
        <VoirProfil
        isVoirProfilOpen={isVoirProfilOpen}
        handleCloseVoirProfil={handleCloseVoirProfil}
        />
      )}

      <div className="mt-8 relative">
        <div
          className="flex items-center space-x-2 p-2 bg-dark-bg rounded-lg"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <img style={{objectFit: "cover"}} src={user.profil} alt="profil" className="h-10 w-12 rounded-full" />
          <div className="flex flex-col">
          <span style={{ fontSize: "13px" }}>
  {user.nom.length > 12 ? user.nom.slice(0, 12) + ".." : user.nom} ({userRole})
</span>
            <div className="flex items-center">
              <span className="h-2 w-2 bg-green-400 rounded-full mr-1"></span>
              <span style={{ fontSize: "13px" }} className="text-green-400">
                &nbsp; Active
              </span>
            </div>
          </div>
          {isDropdownOpen ? (
            <FaCaretUp className="ml-2" />
          ) : (
            <FaCaretDown className="ml-2" />
          )}
        </div>

        {isDropdownOpen && (
          <div
            style={{ zIndex: "1000" }}
            className="absolute left-48 bottom-7 mt-2 bg-dark-bg rounded-lg p-2 shadow-lg"
          >
            <Link
               onClick={() => {
                setIsDropdownOpen(false);
                handleVoirProfilClick();
              }}
              className="block p-2 hover:bg-blue-custom-300 rounded-lg flex items-center"
            >
              <FaUser /> <span className="ml-2">Voir profil</span>
            </Link>
            <button
              onClick={() => {
                setIsDropdownOpen(false);
                handleLogoutClick();
              }}
              className="block p-2 hover:bg-blue-custom-300 rounded-lg flex items-center"
            >
              <FaSignOutAlt /> <span className="ml-2">Déconnexion</span>
            </button>
          </div>
        )}

        <div className="flex justify-between mt-4 bg-dark-bg p-2 rounded-lg">
          <button
            onClick={() => setTheme("light")}
            style={{ fontSize: "14px" }}
            className={`p-2 rounded-lg flex items-center ${
              theme === "light" ? "bg-blue-custom" : ""
            }`}
          >
            <FaSun /> &nbsp; Claire
          </button>
          <button
            onClick={() => setTheme("dark")}
            style={{ fontSize: "14px" }}
            className={`p-2 rounded-lg flex items-center ${
              theme === "dark" ? "bg-blue-custom-300" : ""
            }`}
          >
            <FaMoon /> &nbsp; Sombre
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
