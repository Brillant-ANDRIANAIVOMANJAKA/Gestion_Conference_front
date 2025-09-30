import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import {
  FaChartBar,
  FaUser,
  FaRegStar,
  FaCalendarAlt,
  FaUsers,
} from "react-icons/fa";
import { Pagination } from "../../components/Pagination";
import { CgDanger } from "react-icons/cg";
import Sidebar from "../../components/Sidebar";
import { UserContext } from "../../components/UserProvider";
import { AiOutlineLeft, AiOutlinePrinter, AiOutlineSearch, AiOutlineX } from "react-icons/ai";
import { FaLocationDot } from "react-icons/fa6";
import Loading from "../../components/Loading";
import VoirConf from "../Form/VoirConference";
import ParticipantsTable from "../../components/ParticipantsTable";
import { generatePDF } from "../../components/PDF";

const Participant = () => {
  const { user } = useContext(UserContext);
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;
  const [filteredConferences, setFilteredConferences] = useState([]);
  const [conferences, setConferences] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isViewConfVisible, setIsViewConfVisible] = useState(false);
  const [conferenceId, setConferenceId] = useState(null);
  const [viewMode, setViewMode] = useState("AllParticipant");
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const fetchConferences = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(
          "http://localhost:8000/api/conferences/conferences"
        );
        const userId = user?.id || localStorage.getItem("userId");
        const userConferences = response.data.filter(
          (conference) => conference.creePar === userId
        );
        const sortedConferences = userConferences.sort((a, b) => {
          return new Date(b.createdAt) - new Date(a.createdAt);
        });

        setConferences(sortedConferences);
        setFilteredConferences(sortedConferences);
      } catch (error) {
        console.error(
          "Erreur lors de la récupération des conférences :",
          error
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchConferences();
  }, [user]);

  const userRole = user?.role || "Moderateur";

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

  const totalPages = Math.ceil(filteredConferences.length / itemsPerPage);
  const currentConferences = filteredConferences.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const formatDate = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const options = { day: "2-digit", month: "long" };
    const startFormatted = start.toLocaleDateString("fr-FR", options);
    const endFormatted = end.toLocaleDateString("fr-FR", options);
    const year = end.getFullYear();
    return `Du : ${startFormatted} - ${endFormatted} ${year}`;
  };

  const handleResetFilter = () => {
    setStartDate("");
    setEndDate("");
    setFilteredConferences(conferences);
    setIsSearching(false);
  };

  const handleFilter = () => {
    const start = new Date(startDate);
    const end = new Date(endDate);

    const filtered = conferences.filter((conference) => {
      const conferenceStartDate = new Date(conference.startDate);
      const conferenceEndDate = new Date(conference.endDate);

      return (
        (startDate ? conferenceStartDate >= start : true) &&
        (endDate ? conferenceEndDate <= end : true)
      );
    });

    setFilteredConferences(filtered);
    setCurrentPage(1);
    setIsSearching(true);
  };

  const handleViewConfToggle = (conferenceId) => {
    setIsViewConfVisible(!isViewConfVisible);
    setConferenceId(conferenceId);
  };

  const handleShadowClick = () => {
    setIsViewConfVisible(false);
  };

  return (
    <div className={`${theme === "dark" ? "dark" : ""} flex`}>
      {isViewConfVisible && (
        <div
          className="fixed inset-0 z-[11] bg-bg-shadow backdrop-blur-sm"
          onClick={handleShadowClick}
        ></div>
      )}
      <Sidebar
        menuItems={moderateurMenuItems}
        userName={user?.nom || "Utilisateur"}
        theme={theme}
        userRole={userRole}
        setTheme={setTheme}
      />
      <div
        className={`fixed z-[44] right-1/2 transform translate-x-1/2 transition-all duration-300 ${
          isViewConfVisible ? "top-10" : "-top-[120vh]"
        }`}
      >
        {console.log("Conference ID à passer:", conferenceId)}
        <VoirConf conferenceId={conferenceId} onClose={handleShadowClick} />
      </div>

      <div className="corps dark:bg-dark-bg">
        {viewMode === "VoirParticipant" && (
          <div
            id="VoirParticipant "
            className="z-[44] w-[83.4vw] h-[96.1vh] absolute mt-[2vh] rounded-3xl top-0 dark:bg-dark-bg"
          >
            <h1>Liste des participants</h1>
            <p
              style={{
                color: "gray",
                marginLeft: "20px",
                marginTop: "-20px",
                fontSize: "14px",
              }}
            >
              Voir liste des participants dans une conférence
            </p>

            <div className="float-right mr-4 mt-[-7vh]">
                <button onClick={() => generatePDFyyy(conferenceId)} className="bg-blue-custom text-white flex justify-center items-center p-2 rounded-lg hover:bg-vert-custom-hover">
                <AiOutlinePrinter className="text-xl"/>&nbsp; Telecharger
                </button>
                </div>

            <ParticipantsTable conferenceId={conferenceId} />
            <button
              id="Retour"
              onClick={() => setViewMode("AllParticipant")}
              className="flex items-center justify-center bg-bg-shadow bottom-0 w-10 h-10 rounded-full absolute ml-2 mb-2 text-gray dark:text-white dark:bg-blue-custom-300"
            >
              <AiOutlineLeft />
            </button>
          </div>
        )}
        {isLoading ? (
          <div className="mt-[45vh]">
            <Loading />
          </div>
        ) : (
          <>
            {viewMode === "AllParticipant" && (
              <div id="AllParticipant" className="dark:bg-dark-bg w-full rounded-3xl">
                <h1>Participants</h1>
                <p
                  style={{
                    color: "gray",
                    marginLeft: "20px",
                    marginTop: "-20px",
                    fontSize: "14px",
                  }}
                >
                  Voir toutes les informations sur les participants dans une
                  conférence
                </p>

                <div className="mb-5 flex gap-4 justify-end w-[40vw] ml-[42.2vw] dark:bg-dark-bg">
                  <div className="flex flex-row items-center">
                    <label
                      htmlFor="startDate"
                      className="text-sm text-gray font-bold"
                    >
                      Date Début :
                    </label>
                    <input
                      id="startDate"
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="ml-2 border p-2 rounded-md border-gray focus:outline-none focus:ring-blue-custom dark:bg-dark-card dark:text-white"
                    />
                  </div>

                  <div className="flex flex-row ml-2 items-center">
                    <label
                      htmlFor="endDate"
                      className="text-sm text-gray font-bold"
                    >
                      Date Fin :
                    </label>
                    <input
                      id="endDate"
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="border p-2 ml-2 rounded-md focus:outline-none border-gray focus:ring-blue-custom dark:bg-dark-card dark:text-white"
                    />
                  </div>

                  {isSearching ? (
                    <button
                      onClick={handleResetFilter}
                      className="bg-red-custom text-white p-2 rounded-md"
                    >
                      <AiOutlineX className="text-white text-xl" />
                    </button>
                  ) : (
                    <button
                      onClick={handleFilter}
                      disabled={!startDate && !endDate}
                      className={`p-2 rounded-md ${
                        !startDate && !endDate
                          ? "bg-blue-custom text-white cursor-not-allowed"
                          : "bg-vert-custom-hover text-white"
                      }`}
                    >
                      <AiOutlineSearch className="text-xl" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-4 p-5 ">
                  {currentConferences.length > 0 ? (
                    currentConferences.map((conference) => (
                      <div
                        key={conference.id}
                        className="bg-white dark:bg-dark-card rounded-lg shadow-lg p-2 flex items-center justify-between"
                      >
                        <img
                          src={`http://localhost:8000/${conference.image}`}
                          alt="conference"
                          className="w-20 h-20 object-cover rounded-md"
                        />
                        <div className="flex flex-col ml-1 mr-2">
                          <div className="flex-1 w-[17vw]">
                            <h2 className="text-sm font-bold text-blue-custom">
                            {conference.titre
                              .split(" ")
                              .slice(0, 3)
                              .join(" ")}
                              ...
                            </h2>
                            <p className="text-sm text-gray dark:text-gray">
                              {conference.description
                                .split(" ")
                                .slice(0, 3)
                                .join(" ")}
                              ...
                            </p>
                            <p className="mt-2 text-xs font-bold text-gray">
                              {formatDate(
                                conference.startDate,
                                conference.endDate
                              )}
                            </p>
                            <p className="flex mt-2 text-xs font-bold text-black dark:text-white">
                              <FaLocationDot className="text-blue-custom" />
                              &nbsp;&nbsp; Lieu : CA2E Andrainjato Fianarantsoa
                            </p>
                          </div>
                          <div className="flex justify-between ml-14">
                            <button
                              onClick={() => {
                                setConferenceId(conference._id);
                                setViewMode("VoirParticipant");
                              }}
                              className="bg-blue-custom text-xs h-6 text-white mt-2 rounded-lg w-[7vw]"
                            >
                              Voir participant
                            </button>
                            <button
                              onClick={() =>
                                handleViewConfToggle(conference._id)
                              }
                              className="bg-dark-bg text-xs h-6 text-white mt-2 rounded-lg w-[5.2vw]"
                            >
                              Voir détails
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray w-[20vw] font-bold dark:text-white text-center ml-[30vw] mt-[30vh] dark:text-gray-300">
                      <CgDanger className="text-red-custom ml-[9vw] text-3xl text-center mb-1" />
                      Aucune donnée
                    </p>
                  )}
                </div>

                {currentConferences.length > 0 && (
                  <div className="mt-5 ml-4 fixed bottom-2 w-[81vw]">
                    <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={setCurrentPage}
                    />
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Participant;
