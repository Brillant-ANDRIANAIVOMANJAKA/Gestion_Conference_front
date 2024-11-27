import { useState, useContext, useEffect } from "react";
import React from "react";
import {
  FaCalendarAlt,
  FaStar,
  FaSignOutAlt,
  FaUser,
  FaSearch,
  FaHome,
  FaRegStar,
  FaBell,
  FaChartBar,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import LineC from "./chart1";
import { HiCheck, HiOutlineInformationCircle, HiX } from "react-icons/hi";
import ThemeToggle from "./darkLight";
import { AiOutlineLeft } from "react-icons/ai";
import DetUser from "./DetUser";
import { UserContext } from "./UserProvider";
import LogoutConfirmation from "./LogoutConfirmation";

const UserDashboard = ({ children, initialActiveLink }) => {
  const {user} = useContext(UserContext);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [activeLink, setActiveLink] = useState(initialActiveLink);
  const [previousActiveLink, setPreviousActiveLink] = useState(initialActiveLink);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [showStatU, setShowStatU] = useState(true);
  const [showDetProfU, setShowDetProfU] = useState(false);
  const [isConfirmLogoutOpen, setIsConfirmLogoutOpen] = useState(false);
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

const handleSearchChange = (e) => {
  setSearchQuery(e.target.value);
};
  
  useEffect(() => {
    if (user) {
      console.log("User data:", user);
    }
  }, [user]);

  const handleLogouteClick = () => {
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

  const handleLinkClick = (linkId) => {
    if (linkId === "a3") {
      setPreviousActiveLink(activeLink);
      setActiveLink("a3");
      setIsNotificationOpen(true);
    } else {
      setActiveLink(linkId);
    }
  };

  const handleShadowClick = () => {
    setIsNotificationOpen(false);
    setActiveLink(previousActiveLink);
  };
  

  function ProfUt() {
    setShowDetProfU(true);
    setShowStatU(false);
  }
  
  function ProfUtBack() {
    setShowStatU(true);
    setShowDetProfU(false);
  }


  return (
    <>
    {isConfirmLogoutOpen && (
      <LogoutConfirmation onConfirm={confirmLogout} onCancel={cancelLogout} />
      )}
      
      {isNotificationOpen && (
        <div
          className="absolute z-[11] w-[100%] h-[100%] bg-bg-shadow l-0 r-0 "
          style={{
            backdropFilter:"blur(2px)"
          }}
          onClick={handleShadowClick}
        ></div>
      )}

      <div className="flex flex-col min-h-screen bg-gray-200">
        <header className="bg-white text-gray p-4 shadow-md flex justify-between items-center dark:bg-dark-bg dark:text-white">
          <div className="flex items-center w-[10vw] justify-between">
            <img src="meet_logo.png" alt="Logo" className="w-17 h-12 mr-2" />
            <h1 className="text-xl font-bold hidden md:block">CA2E</h1>
          </div>
          <div className="hidden md:block ml-[-14vw] mt-[-1rem] ">
            <div className="relative left-[1rem] top-7 w-[1.2vw]">
              <FaSearch className="text-gray" />
            </div>
            <input
              type="text"
              placeholder="Recherche conférence"
              className="bg-bg-shadow px-4 py-2 pl-10 rounded-full focus:outline-none focus:ring-1 focus:ring-blue-custom  dark:bg-dark-card dark:text-white"
              value={searchQuery}
              onChange={handleSearchChange}
            />
          </div>
          <div className="flex items-center space-x-6">
            <div className="md:hidden flex space-x-4 ">
              <Link
                id="a1"
                to="/user_dashboard"
                onClick={() => handleLinkClick("a1")}
                className={`menus flex items-center ${
                  activeLink === "a1" ? "active" : ""
                }`}
              >
                <FaHome className="text-xl" />
              </Link>
              <Link
                id="a2"
                to="/conference_utilisateur"
                onClick={() => handleLinkClick("a2")}
                className={`menus flex items-center ${
                  activeLink === "a2" ? "active" : ""
                }`}
              >
                <FaRegStar className="text-xl" />
              </Link>
              <Link
                id="a3"
                onClick={() => handleLinkClick("a3")}
                className={`menus flex items-center ${
                  activeLink === "a3" ? "active" : ""
                }`}
              >
                <FaBell className="text-xl" />
              </Link>
              <Link
                id="a1"
                to="/user_dashboard"
                onClick={() => handleLinkClick("a4")}
                className={`menus flex items-center ${
                  activeLink === "a4" ? "active" : ""
                }`}
              >
                <FaChartBar className="text-xl" />
              </Link>
            </div>
            <div className="hidden md:flex space-x-4 pr-[10vw]">
              <Link
                id="a1"
                to="/user_dashboard"
                onClick={() => handleLinkClick("a1")}
                className={`menus flex items-center ${
                  activeLink === "a1" ? "active" : ""
                }`}
              >
                <FaHome className="text-xl" /> &nbsp; Accueil
              </Link>
              <Link
                id="a2"
                to="/conference_utilisateur"
                onClick={() => handleLinkClick("a2")}
                className={`menus flex items-center ${
                  activeLink === "a2" ? "active" : ""
                }`}
              >
                <FaRegStar className="text-xl" /> &nbsp; Conférences
              </Link>
              <Link
                id="a3"
                onClick={() => handleLinkClick("a3")}
                className={`menus flex items-center ${
                  activeLink === "a3" ? "active" : ""
                }`}
              >
                <FaBell className="text-xl" /> &nbsp; Notifications
              </Link>
            </div>
            <div className="relative">
              <img
                src={user?.profil}
                alt="Profil"
                className="w-10 h-10 rounded-full cursor-pointer mr-5"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              />
              {isDropdownOpen && (
                <div className="absolute z-1 mr-[-5vw] right-0 mt-2 w-50 bg-white rounded-md shadow-lg py-2 p-2  dark:bg-dark-bg dark:text-white">
                  <div className="px-4 py-2 text-gray-800">
                    <span>{user?.nom}</span>
                    <p className="text-sm text-gray-500">
                    {user?.email}
                    </p>
                  </div>
                  <hr className="my-1" />
                  <a id="ProfU"
                    onClick={() => {
                      ProfUt();
                      setIsDropdownOpen(false);
                    }}
                    className="cursor-pointer block px-4 mt-4 hover:text-blue-custom py-2 rounded-lg text-gray-700 hover:bg-bg-shadow dark:hover:bg-dark-card flex items-center"
                  >
                    <FaUser className="mr-2" /> Profil
                  </a>
                  <a
                    href="#"
                    onClick={() => {
                      setIsDropdownOpen(false); 
                      handleLogouteClick(); 
                    }}
                    className="block px-4 py-2 hover:text-blue-custom rounded-lg text-gray-700 mb-2 hover:bg-bg-shadow dark:hover:bg-dark-card flex items-center"
                  >
                    <FaSignOutAlt className="mr-2" /> Déconnexion
                  </a>
                </div>
              )}
            </div>
            <ThemeToggle />
          </div>
        </header>

        <div className="flex flex-1">
          <aside className="hidden md:block w-1/4 p-4 bg-blue-custom shadow-lg m-2 mr-[-0.1vw] rounded-lg">
            <div className="flex flex-start p-2">
              <img
                src={user?.profil}
                alt="Profile"
                className="w-12 h-12 rounded-full mr-2"
              />
              <div className="flex flex-col items-start justify-center">
                <h2 className="text-white text-l font-semibold">{user?.nom}</h2>
                <p className="text-white">{user?.email}</p>
              </div>
            </div>
            <hr className="border-tsipika dark:border-dark-card" />

            <div id="DetProfU" className={`prof ${showDetProfU ? 'block' : 'hidden'} bg-blue-custom mt-[-10vh] absolute `}>
              <div onClick={ProfUtBack} className="mt-5 cursor-pointer w-10 h-10 mb-[2vh] rounded-full flex items-center justify-center text-white bg-bg-shadow"><AiOutlineLeft/></div>
              <DetUser/>
            </div>

            <div id="statU" className={`${showStatU ? 'block' : 'hidden'}`}>
              <div className="mt-6 space-y-4">
                <div className="bg-bg-card p-4 rounded-lg flex items-center">
                  <div className="mr-5 flex items-center text-white justify-center w-12 h-12 bg-blue-custom rounded-full">
                    <FaCalendarAlt className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-white">Sessions déjà assistées</p>
                    <p className="text-gray-custom text-xl font-bold">35</p>
                  </div>
                </div>
                <div className="bg-bg-card p-4 rounded-lg flex items-center">
                  <div className="mr-5 flex items-center text-white justify-center w-12 h-12 bg-blue-custom rounded-full">
                    <FaStar className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-white">
                      Conference déjà assistées
                    </p>
                    <p className="text-gray-custom text-xl font-bold">15</p>
                  </div>
                </div>
              </div>
              <h1
                style={{
                  color: "white",
                  marginTop: "15px",
                  fontSize: "18px",
                  fontWeight: "bold",
                }}
              >
                Statistiques
              </h1>
              <div className="w-[22.7vw] mt-[2vh] h-[35vh]  bg-bg-card p-2 rounded-lg">
                <LineC />
              </div>
            </div>
          </aside>

          <main className="flex-1 m-2 mr-[-0.1vw] rounded-lg overflow-y-scroll overflow-x-hidden h-[86.7vh]">
          {React.cloneElement(children, { searchQuery })}
          </main>

          {isNotificationOpen && (
            <div
              id="notify"
              className="w-full md:w-[22vw] h-[86vh] rounded-l-lg bg-white-custom absolute top-[86px] right-0 z-[2] p-4 dark:bg-dark-bg dark:text-white z-[44]"
            >
              <h1 className="text-xl text-gray font-semibold mb-4">
                Notifications
              </h1>
              <div className="space-y-4 overflow-y-auto">
                <div className="cursor-pointer bg-white p-4 rounded-md hover:bg-bg-shadow dark:hover:bg-dark-card flex items-center dark:bg-dark-bg dark:text-white">
                  <div className="flex-shrink-0 bg-blue-custom text-white p-2 rounded-full">
                    <HiOutlineInformationCircle className="w-5 h-5" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium">
                      Nouvelle conférence ajoutée
                    </p>
                    <p className="text-xs text-gray-500">Il y a 10 minutes</p>
                  </div>
                </div>

                <div className="cursor-pointer bg-white p-4 rounded-md flex hover:bg-bg-shadow items-center dark:hover:bg-dark-card dark:bg-dark-bg dark:text-white">
                  <div className="flex-shrink-0 bg-green-500 text-white p-2 rounded-full">
                    <HiCheck className="w-5 h-5" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium">Session confirmée</p>
                    <p className="text-xs text-gray-500">Il y a 1 heure</p>
                  </div>
                </div>

                <div className="cursor-pointer bg-white p-4 rounded-md flex hover:bg-bg-shadow items-center dark:hover:bg-dark-card dark:bg-dark-bg dark:text-white">
                  <div className="flex-shrink-0 bg-red-500 text-white p-2 rounded-full">
                    <HiX className="w-5 h-5" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium">
                      Problème avec l'inscription
                    </p>
                    <p className="text-xs text-gray-500">Il y a 2 heures</p>
                  </div>
                </div>
              </div>
              <button className="w-full mt-4 py-2 bg-blue-custom text-white rounded-md hover:bg-bg-card">
                Marquer toutes comme lues
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default UserDashboard;