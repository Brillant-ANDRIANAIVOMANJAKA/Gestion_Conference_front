import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import {
  FaChartBar,
  FaRegStar,
  FaCalendarAlt,
  FaUsers,
} from "react-icons/fa";
import { Pagination } from "../../components/Pagination";
import { AiOutlineDelete, AiOutlineEdit, AiOutlineEye, AiOutlinePlus } from "react-icons/ai";
import Sidebar from "../../components/Sidebar";
import { UserContext } from "../../components/UserProvider";
import AjoutSessForm from "../Form/AjoutSess";
import { CgDanger } from "react-icons/cg";
import ModifSessForm from "../Form/ModifSes";
import VoirSessForm from "../Form/VoirSess";

const Session = () => {
  const { user } = useContext(UserContext);
  const [isAjoutSessVisible, setIsAjoutSessVisible] = useState(false);
  const [isModifSessVisible, setIsModifSessVisible] = useState(false);
  const [isViewSessVisible, setIsViewSessVisible] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });
  const [sessions, setSessions] = useState([]);
  const [ongoingSession, setOngoingSession] = useState([]);
  const [pastSession, setPastSession] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const fetchSessions = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get("http://localhost:8000/api/sessions/sessions");
      console.log("session valiny :", response.data);

      const userId = user.id || localStorage.getItem("userId");
      const filteredSessions = response.data.sessions.filter(
        (session) => session.orateur === userId
      );

      setSessions(filteredSessions);

      const ongoing = filteredSessions.filter(
        (session) => new Date(session.endDate) >= new Date()
      );
      const passed = filteredSessions.filter(
        (session) => new Date(session.endDate) < new Date()
      );

      console.log("Sessions avant filtrage :", filteredSessions);
      console.log("Sessions en cours :", ongoing);
      console.log("Sessions passées :", passed);

      setOngoingSession(ongoing);
      setPastSession(passed);
    } catch (error) {
      console.error("Erreur lors de la récupération des sessions:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, [user.id]);

  const handleAjoutSessToggle = () => {
    setIsAjoutSessVisible(!isAjoutSessVisible);
  };

  const handleModifSessToggle = (sessionId) => {
    setIsModifSessVisible(!isModifSessVisible);
    setSessionId(sessionId);
  };

  const handleViewSessToggle = (sessionId) => {
    setIsViewSessVisible(!isViewSessVisible);
    setSessionId(sessionId);
  };

  const handleShadowClick = () => {
    setIsAjoutSessVisible(false);
    setIsModifSessVisible(false);
    setIsViewSessVisible(false);
  };

  const formatDate = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const options = { day: "2-digit", month: "long" };
    const startFormatted = start.toLocaleDateString("fr-FR", options);
    const endFormatted = end.toLocaleDateString("fr-FR", options);
    const year = end.getFullYear();
    return `Du : ${startFormatted} - ${endFormatted} ${year}`;
  };

  const userRole = user.role || "Moderateur";

  const moderateurMenuItems = [
    { name: "Tableau de bord", icon: <FaChartBar />, path: "/moderateur_dashboard" },
    { name: "Conférences", icon: <FaRegStar />, path: "/conferences" },
    { name: "Sessions", icon: <FaCalendarAlt />, path: "/sessions" },
    { name: "Participants", icon: <FaUsers />, path: "/participants" },
  ];

  const totalPages = Math.ceil(pastSession.length / itemsPerPage);

  const currentSessions = pastSession.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  return (
    <div className={`${theme === "dark" ? "dark" : ""} flex`}>
      {isAjoutSessVisible && (
        <div
          className="fixed inset-0 z-[11] bg-bg-shadow backdrop-blur-sm"
          onClick={handleShadowClick}
        ></div>
      )}
      {isModifSessVisible && (
        <div
          className="fixed inset-0 z-[11] bg-bg-shadow backdrop-blur-sm"
          onClick={handleShadowClick}
        ></div>
      )}
      {isViewSessVisible && (
        <div
          className="fixed inset-0 z-[11] bg-bg-shadow backdrop-blur-sm"
          onClick={handleShadowClick}
        ></div>
      )}
      <div
        className={`fixed z-[44] right-1/2 transform translate-x-1/2 transition-all duration-300 ${
          isAjoutSessVisible ? "top-10" : "-top-[120vh]"
        }`}
      >
        <AjoutSessForm load={fetchSessions} onClose={handleShadowClick} />
      </div>
      <div
          className={`fixed z-[44] right-1/2 transform translate-x-1/2 transition-all duration-300 ${
            isModifSessVisible ? "top-10" : "-top-[120vh]"
          }`}
        >
          {console.log("Session ID est passer:", sessionId)}
          <ModifSessForm
            sessionId={sessionId}
            onClose={handleShadowClick}
            load={fetchSessions}
          />
        </div>
        <div
          className={`fixed z-[44] right-1/2 transform translate-x-1/2 transition-all duration-300 ${
            isViewSessVisible ? "top-10" : "-top-[120vh]"
          }`}
        >
          {console.log("Session ID à passer:", sessionId)}
          <VoirSessForm
            sessionId={sessionId}
            onClose={handleShadowClick}
          />
        </div>
      <Sidebar
        menuItems={moderateurMenuItems}
        userRole={userRole}
        theme={theme}
        setTheme={setTheme}
      />
      <div className="corps dark:bg-dark-bg">
        <div className="flex w-full h-full overflow-hidden px-4">
          <div className="w-[50%] pr-4">
            <h1 className="text-lg font-semibold mb-4 text-gray dark:text-white-custom">
              Sessions déjà passées
            </h1>
            <div className="space-y-4">
              {currentSessions.length > 0 ? (
                currentSessions.map((session) => (
                  <div
                    key={session._id}
                    className="bg-white dark:bg-dark-card rounded-lg shadow-lg p-4 flex items-center justify-between"
                  >
                    <div className="flex-1 mx-4">
                      <h2 className="text-sm font-bold text-blue-custom">
                      {session.conferenceTitle.slice(0, 100) +
                      (session.conferenceTitle.length > 100 ? "..." : "")}
                      </h2>
                      <h2 className="text-sm font-bold text-gray">
                      {session.titre.slice(0, 100) +
                      (session.titre.length > 100 ? "..." : "")}
                      </h2>
                      <p className="text-sm text-gray-600 dark:text-white">
                      {session.description.slice(0, 120) +
                      (session.description.length > 120 ? "..." : "")}
                      </p>
                      <p className="mt-2 text-xs font-bold text-gray">
                          {formatDate(session.startDate, session.endDate)}
                      </p>
                    </div>
                    <div className="flex mt-[15vh]">
                    <button 
                    onClick={() => handleViewSessToggle(session._id)}
                    className="text-gray-custom w-6 mr-2 text-xl">
                      <AiOutlineEye />
                    </button>
                    </div>
                  </div>
                ))
              ) : (

                <p className="flex justify-center items-center mt-[40vh] text-sm text-red-custom dark:text-gray-300">
                    <CgDanger className=" text-xl" />
                    &nbsp; Aucune historique sur Sessions déjà passées.
                  </p>
              )}
            </div>
          </div>

          <div className="pagmod w-[200vw] mt-[87.2vh]">
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </div>

          <div className="w-[1px] bg-gray dark:bg-gray-700"></div>

          <div className="w-[50%] pl-4">
            <h1 className="text-lg font-semibold mb-4 text-gray dark:text-white-custom">
              Sessions en cours
            </h1>
            <div className="absolute flex items-center justify-center fixed mt-[-9vh] ml-[32.2vw]">
              <button
                onClick={handleAjoutSessToggle}
                className="text-sm bg-blue-custom text-white w-[7vw] h-8 flex items-center justify-center rounded-lg"
              >
                <AiOutlinePlus /> &nbsp; Nouveau
              </button>
            </div>
            <div className="space-y-4">
              {ongoingSession.length > 0 ? (
                ongoingSession.map((session) => (
                  <div
                    key={session._id}
                    className="bg-white dark:bg-dark-card rounded-lg shadow-lg p-4 flex items-center justify-between"
                  >
                    <div className="flex-1 mx-4">
                      <h2 className="text-sm font-bold text-blue-custom">
                      {session.conferenceTitle.slice(0, 100) +
                      (session.conferenceTitle.length > 100 ? "..." : "")}
                      </h2>
                      <h2 className="text-sm font-bold text-gray">
                      {session.titre.slice(0, 100) +
                      (session.titre.length > 100 ? "..." : "")}
                      </h2>
                      <p className="text-sm text-gray-600 dark:text-white">
                      {session.description.slice(0, 120) +
                      (session.description.length > 120 ? "..." : "")}
                      </p>
                      <p className="mt-2 text-xs font-bold text-gray">
                          {formatDate(session.startDate, session.endDate)}
                      </p>
                    </div>
                    <div className="flex mt-[15vh]">
                    <button 
                    onClick={() => handleViewSessToggle(session._id)}
                    className="text-gray-custom w-6 mr-2 text-xl">
                      <AiOutlineEye />
                    </button>
                    <button 
                    onClick={() => handleModifSessToggle(session._id)}
                    className="text-blue-custom w-6 mr-2 text-xl">
                    <AiOutlineEdit />
                    </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="flex justify-center items-center mt-[40vh] text-sm text-red-custom dark:text-gray-300">
                    <CgDanger className=" text-xl" />
                    &nbsp; Aucune Sessions en cours.
                  </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Session;