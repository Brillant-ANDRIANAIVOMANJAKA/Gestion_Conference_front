import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { FaChartBar, FaRegStar, FaCalendarAlt, FaUsers } from "react-icons/fa";
import { Pagination } from "../../components/Pagination";
import { AiOutlineCheck, AiOutlineEdit, AiOutlineEye, AiOutlinePlus, AiOutlineX } from "react-icons/ai";
import Sidebar from "../../components/Sidebar";
import AjoutConfForm from "../Form/AjoutConf";
import { UserContext } from "../../components/UserProvider";
import { FaLocationDot } from "react-icons/fa6";
import { CgDanger } from "react-icons/cg";
import Loading from "../../components/Loading";
import ModifConf from "../Form/ModifConf";
import VoirConf from "../Form/VoirConference";

const Conference = () => {
  const { user } = useContext(UserContext);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });
  const [isAjoutConfVisible, setIsAjoutConfVisible] = useState(false);
  const [isModifConfVisible, setIsModifConfVisible] = useState(false);
  const [isViewConfVisible, setIsViewConfVisible] = useState(false);
  const [conferences, setConferences] = useState([]);
  const [ongoingConference, setOngoingConference] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [conferenceId, setConferenceId] = useState(null);
  const itemsPerPage = 3;

  const handleAjoutConfToggle = () => {
    setIsAjoutConfVisible(!isAjoutConfVisible);
  };

  const handleModifConfToggle = (conferenceId) => {
    setIsModifConfVisible(!isModifConfVisible);
    setConferenceId(conferenceId);
  };

  const handleViewConfToggle = (conferenceId) => {
    setIsViewConfVisible(!isViewConfVisible);
    setConferenceId(conferenceId);
  };

  const handleShadowClick = () => {
    setIsAjoutConfVisible(false);
    setIsModifConfVisible(false);
    setIsViewConfVisible(false);
  };

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const userRole = user.role || "Moderateur";

  const moderateurMenuItems = [
    {
      name: "Tableau de bord",
      icon: <FaChartBar />,
      path: "/moderateur_dashboard",
    },
    { name: "Conférences", icon: <FaRegStar />, path: "/conferences" },
    { name: "Sessions", icon: <FaCalendarAlt />, path: "/sessions" },
    { name: "Participants", icon: <FaUsers />, path: "/participants" },
  ];

  const fetchConferences = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(
        "http://localhost:8000/api/conferences/conferences"
      );
      const userId = user.id || localStorage.getItem("userId");
      const filteredConferences = response.data.filter(
        (conference) => conference.creePar === userId
      );
      setConferences(filteredConferences);

      const ongoing = filteredConferences.filter(
        (conference) => new Date(conference.endDate) >= new Date()
      );
      const passed = filteredConferences.filter(
        (conference) => new Date(conference.endDate) < new Date()
      );
      setOngoingConference(ongoing);
      setConferences(passed);
    } catch (error) {
      console.error("Erreur lors de la récupération des conférences:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchConferences();
  }, [user.id]);


  const totalPages = Math.ceil(conferences.length / itemsPerPage);

  const currentConferences = conferences.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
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

  return (
    <div className={`${theme === "dark" ? "dark" : ""} flex`}>
      {isAjoutConfVisible && (
        <div
          className="fixed inset-0 z-[11] bg-bg-shadow backdrop-blur-sm"
          onClick={handleShadowClick}
        ></div>
      )}
      {isModifConfVisible && (
        <div
          className="fixed inset-0 z-[11] bg-bg-shadow backdrop-blur-sm"
          onClick={handleShadowClick}
        ></div>
      )}
      {isViewConfVisible && (
        <div
          className="fixed inset-0 z-[11] bg-bg-shadow backdrop-blur-sm"
          onClick={handleShadowClick}
        ></div>
      )}
      <Sidebar
        menuItems={moderateurMenuItems}
        userRole={userRole}
        theme={theme}
        setTheme={setTheme}
      />
      <div className="corps dark:bg-dark-bg">
        {isLoading ? (
          <div className="mt-[45vh]">
            <Loading />
          </div>
        ) : (
          <div className="flex w-full h-full overflow-hidden px-4">
            <div className="w-[50%] pr-4">
              <div className="flex justify-between items-center mb-4">
                <h1 className="text-lg font-semibold text-gray dark:text-white-custom">
                  Conférences déjà passées
                </h1>
              </div>
              <div className="space-y-4">
                {currentConferences.length > 0 ? (
                  currentConferences.map((conference) => (
                    <div
                      key={conference.id}
                      className="bg-white dark:bg-dark-card rounded-lg shadow-lg p-4 flex items-center justify-between"
                    >
                      <img
                        src={`http://localhost:8000/${conference.image}`}
                        alt="conference"
                        className="w-20 h-20 object-cover rounded-md"
                      />
                      <div className="flex-1 mx-4">
                        <h2 className="text-sm font-bold text-blue-500 text-blue-custom">
                          {conference.titre}
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-white">
                          {conference.description.slice(0, 150) +
                            (conference.description.length > 150 ? "..." : "")}
                        </p>
                        <p className="mt-2 text-xs font-bold text-gray dark:text-gray">
                          {formatDate(conference.startDate, conference.endDate)}
                        </p>
                        <p className="flex mt-2 text-xs font-bold text-black dark:text-white">
                          <FaLocationDot className="text-blue-custom" />
                          &nbsp;&nbsp; Lieu : CA2E andrainjato Fianarantsoa
                        </p>
                      </div>
                      <div className="mt-[-10vh] relative">
                        <button 
                        onClick={() => handleViewConfToggle(conference._id)}
                        className="text-blue-custom w-6 mr-2 text-xl">
                          <AiOutlineEye />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="flex justify-center items-center mt-[40vh] text-sm text-red-custom dark:text-gray-300">
                    <CgDanger className=" text-xl" />
                    &nbsp; Aucune conférence déjà passée.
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
            <div className="w-[1px] bg-bg-shadow dark:bg-gray-700"></div>
            <div className="w-[50%] pl-4">
              <h1 className="text-lg font-semibold mb-4 text-gray dark:text-white-custom">
                Conférences en cours
              </h1>
              <div className="absolute flex items-center justify-center  fixed mt-[-9vh] ml-[32.2vw]">
                <button
                  onClick={handleAjoutConfToggle}
                  className="text-sm bg-blue-custom text-white w-[7vw] h-8 flex items-center justify-center rounded-lg"
                >
                  <AiOutlinePlus />
                  &nbsp; Nouveau
                </button>
              </div>

              <div className="space-y-4">
                {ongoingConference.length > 0 ? (
                  ongoingConference.map((conference) => (
                    <div
                      key={conference.id}
                      className="bg-white dark:bg-dark-card rounded-lg shadow-lg p-4 flex items-center justify-between"
                    >
                      <img
                        src={`http://localhost:8000/${conference.image}`}
                        alt="conference"
                        className="w-20 h-20 object-cover rounded-md"
                      />
                      <div className="flex-1 mx-4">
                        <h2 className="text-sm font-bold text-blue-custom">
                          {conference.titre}
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-white">
                          {conference.description.slice(0, 120) +
                            (conference.description.length > 120 ? "..." : "")}
                        </p>
                        <p className="mt-2 text-xs font-bold text-gray">
                          {formatDate(conference.startDate, conference.endDate)}
                        </p>
                        <p className="flex mt-2 text-xs font-bold text-black dark:text-white">
                          <FaLocationDot className="text-blue-custom" />
                          &nbsp;&nbsp; Lieu : CA2E andrainjato Fianarantsoa
                        </p>
                      </div>
                      <div className="flex items-center mt-[-12vh]">
                        <button 
                        onClick={() => handleModifConfToggle(conference._id)}
                        className="text-blue-custom w-6 mr-2 text-xl">
                          <AiOutlineEdit title="Modifier conference"/>
                        </button>
                        {conference.status === "EN COURS" ? (
                        <button className="cursor-default dark:text-white text-gray border w-16 p-1 text-xs rounded-lg">
                          En cours
                        </button>
                      ) : conference.status === "CONFIRMER" ? (
                        <AiOutlineCheck title="Conférence Confirmée" className="text-vert-custom text-xl" />
                      ) : (
                        <AiOutlineX title="Conférence Annulée" className="text-red-custom text-xl" />
                      )}
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="flex justify-center items-center mt-[40vh] text-sm text-red-custom dark:text-gray-300">
                    <CgDanger className=" text-xl" />
                    &nbsp; Aucune conférence en cours.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
      <div
        className={`fixed z-[44] right-1/2 transform translate-x-1/2 transition-all duration-300 ${
          isAjoutConfVisible ? "top-10" : "-top-[120vh]"
        }`}
      >
        <AjoutConfForm
          onClose={handleShadowClick}
          onConferenceAdded={fetchConferences}
          handleAjoutConfToggle={handleAjoutConfToggle}
        />
      </div>
      <div
          className={`fixed z-[44] right-1/2 transform translate-x-1/2 transition-all duration-300 ${
            isModifConfVisible ? "top-10" : "-top-[120vh]"
          }`}
        >
          {console.log("Conference ID à passer:", conferenceId)}
          <ModifConf
            conferenceId={conferenceId}
            onClose={handleShadowClick}
            onConferenceUpdated={fetchConferences}
          />
        </div>
        <div
          className={`fixed z-[44] right-1/2 transform translate-x-1/2 transition-all duration-300 ${
            isViewConfVisible ? "top-10" : "-top-[120vh]"
          }`}
        >
          {console.log("Conference ID à passer:", conferenceId)}
          <VoirConf
            conferenceId={conferenceId}
            onClose={handleShadowClick}
          />
        </div>
    </div>
  );
};

export default Conference;