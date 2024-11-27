import React, { useState, useEffect } from "react";
import axios from "axios";
import UserDashboard from "../../components/UserDash";
import { AiOutlineCheck, AiOutlineEye, AiOutlineLoading3Quarters } from "react-icons/ai";
import { Pagination } from "../../components/Pagination";
import { FaLocationDot } from "react-icons/fa6";
import Loading from "../../components/Loading";
import VoirConf from "../Form/VoirConference";

const ConferenceUser = () => {
  const [conferences, setConferences] = useState([]);
  const [isViewConfVisible, setIsViewConfVisible] = useState(false);
  const [conferenceId, setConferenceId] = useState(null);
  const [ongoingConference, setOngoingConference] = useState([]);
  const [pastConference, setPastConference] = useState([]);
  const [upcomingConference, setUpcomingConference] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  const fetchParticipants = async () => {
    setIsLoading(true);
    try {
      const userId = localStorage.getItem("userId");

      if (!userId) {
        throw new Error("Utilisateur non trouvé dans localStorage.");
      }

      const response = await axios.get(
        `http://localhost:8000/api/participants/utilisateur/${userId}`
      );
      console.log("valiniiiiiiii :", response.data);

      if (!response.data || typeof response.data !== "object") {
        throw new Error("Les données reçues ne sont pas valides.");
      }

      const participants = Array.isArray(response.data)
        ? response.data
        : response.data.participants || [];

      console.log("Données récupérées : ", participants);

      const filteredConferences = participants.filter(
        (participant) => participant.id_utilisateur === userId
      );

      console.log(
        "Conférences filtrées pour l'utilisateur : ",
        filteredConferences,

      );

      const ongoing = filteredConferences.filter((conference) => {
        const today = new Date();
        const startDate = new Date(conference.conferenceDetails?.startDate);
        const endDate = new Date(conference.conferenceDetails?.endDate);
        return today >= startDate && today <= endDate;
      });

      const past = filteredConferences.filter((conference) => {
        const today = new Date();
        const endDate = new Date(conference.conferenceDetails?.endDate);
        return today > endDate;
      });

      const upcoming = filteredConferences.filter((conference) => {
        const today = new Date();
        const startDate = new Date(conference.conferenceDetails?.startDate);
        return today < startDate;
      });    

      setOngoingConference(ongoing);
      setPastConference(past);
      setUpcomingConference(upcoming);

      console.log("Conférences en cours : ", ongoing);
      console.log("Conférences passées : ", past);
      console.log("Conférences à venir : ", upcoming);
    } catch (error) {
      console.error(
        "Erreur lors de la récupération des participants :",
        error.message
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchParticipants();
  }, []);

  const totalPages = Math.ceil(pastConference.length / itemsPerPage);
  const currentPastConferences = pastConference.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleViewConfToggle = (conferenceId) => {
    console.log("ID de la conférence sélectionnée est : ", conferenceId); // Afficher l'ID dans la console
    setIsViewConfVisible(!isViewConfVisible);
    setConferenceId(conferenceId);
  };

  const handleShadowClick = () => {
    setIsViewConfVisible(false);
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
    <div className="bg-white-bg dark:bg-dark-card dark:text-white min-h-screen">
      <UserDashboard initialActiveLink="a2">
        {isLoading ? (
          <div className="mt-[45vh]">
            <Loading />
          </div>
        ) : (
          <div className="flex w-full h-full overflow-hidden px-4">
             {isViewConfVisible && (
              <div
                className="fixed inset-0 z-[11] bg-bg-shadow backdrop-blur-sm"
                onClick={handleShadowClick}
              ></div>
            )}
            <div className="w-[33%] pr-4">
              <h1 className="text-lg font-semibold mb-4 text-gray dark:text-white-custom">
                Conférences passées
              </h1>
              <div className="space-y-4">
                {currentPastConferences.length > 0 ? (
                  currentPastConferences.map((conf) => (
                    <div
                      key={conf._id}
                      className="bg-white dark:bg-dark-card rounded-lg shadow-lg p-2 pl-4 flex items-center justify-between"
                    >
                     <div className="abdsolute mt-[20vh]">
                        <div className="mt-[-20vh] flex mb-2 ">
                          <button
                            onClick={() => handleViewConfToggle(conf.id_conference)}
                            title="Détails de la conférence"
                            className="text-gray-custom hover:text-vert-custom-hover w-6 mr-2 text-xl ml-[-1vh]"
                          >
                            <AiOutlineEye />
                          </button>
                          <button
                            onClick={() => handleViewConfToggle(conf.id_conference)}
                            className="text-white hover:bg-vert-custom-hover p-2 text-xs rounded-lg bg-blue-custom mr-[-1vh]"
                          >
                            Voir session
                          </button>
                        </div>
                        <img
                          src={`http://localhost:8000/${conf.conferenceDetails.image}`}
                          alt="conference"
                          className="w-[7.5vw] h-20 object-cover rounded-md"
                        />
                      </div>
                      <div className="flex-1 mx-4">
                      <h2 className="text-sm font-bold text-blue-custom">
                        {conf.conferenceDetails.titre.slice(0, 15) +
                            (conf.conferenceDetails.titre.length > 15
                              ? "..."
                              : "")}
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-white">
                          {conf.conferenceDetails.description.slice(0, 15) +
                            (conf.conferenceDetails.description.length > 15
                              ? "..."
                              : "")}
                        </p>
                        <p className="mt-2 text-xs font-bold text-gray">
                          {formatDate(
                            conf.conferenceDetails.startDate,
                            conf.conferenceDetails.endDate
                          )}
                        </p>
                        <p className="flex mt-2 text-xs font-bold text-black dark:text-white">
                          <FaLocationDot className="text-blue-custom" />
                          &nbsp;&nbsp; Lieu : CA2E
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-blue-custom dark:text-gray-300">
                    Aucune conférence passée.
                  </p>
                )}
              </div>
            </div>
              <div className="pagmo mt-[77vh]">
              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              )}
            </div>

            <div className="w-[1px] bg-gray dark:bg-gray-700"></div>

            <div className="w-[33%] pl-2 pr-2">
              <h1 className="text-lg font-semibold mb-4 text-gray dark:text-white-custom">
                Conférences en cours
              </h1>
              <div className="space-y-4">
                {ongoingConference.length > 0 ? (
                  ongoingConference.map((conf) => (
                    <div
                      key={conf._id}
                      className="bg-white dark:bg-dark-card rounded-lg shadow-lg p-2 pl-4 flex items-center justify-between"
                    >
                      <div className="abdsolute mt-[20vh]">
                        <div className="mt-[-20vh] flex mb-2 ">
                          <button
                            onClick={() => handleViewConfToggle(conf.id_conference)}
                            title="Détails de la conférence"
                            className="text-gray-custom hover:text-vert-custom-hover w-6 mr-2 text-xl ml-[-1vh]"
                          >
                            <AiOutlineEye />
                          </button>
                          <button
                            onClick={() => handleViewConfToggle(conf.id_conference)}
                            className="text-white hover:bg-vert-custom-hover p-2 text-xs rounded-lg bg-blue-custom mr-[-1vh]"
                          >
                            Voir session
                          </button>
                        </div>
                        <img
                          src={`http://localhost:8000/${conf.conferenceDetails.image}`}
                          alt="conference"
                          className="w-[7.5vw] h-20 object-cover rounded-md"
                        />
                      </div>
                      <div className="flex-1 mx-4">
                      <h2 className="text-sm font-bold text-blue-custom">
                        {conf.conferenceDetails.titre.slice(0, 15) +
                            (conf.conferenceDetails.titre.length > 15
                              ? "..."
                              : "")}
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-white">
                          {conf.conferenceDetails.description.slice(0, 15) +
                            (conf.conferenceDetails.description.length > 15
                              ? "..."
                              : "")}
                        </p>
                        <p className="mt-2 text-xs font-bold text-gray">
                          {formatDate(
                            conf.conferenceDetails.startDate,
                            conf.conferenceDetails.endDate
                          )}
                        </p>
                        <p className="flex mt-2 text-xs font-bold text-black dark:text-white">
                          <FaLocationDot className="text-blue-custom" />
                          &nbsp;&nbsp; Lieu : CA2E 
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-blue-custom dark:text-gray-300">
                    Aucune conférence en cours.
                  </p>
                )}
              </div>
            </div>

            <div className="w-[1px] bg-gray dark:bg-gray-700"></div>

            <div className="w-[33%] pl-4">
              <h1 className="text-lg font-semibold mb-4 text-gray dark:text-white-custom">
                Conférences à venir
              </h1>
              <div className="space-y-4">
                {upcomingConference.length > 0 ? (
                  upcomingConference.map((conf) => (
                    <div
                      key={conf._id}
                      className="bg-white dark:bg-dark-card rounded-lg shadow-lg p-2 pb-[-4vh] pl-4 flex items-center justify-between"
                    >
                      <div className="abdsolute mt-[20vh]">
                        <div className="mt-[-20vh] flex mb-2 ">
                          <button
                            onClick={() => handleViewConfToggle(conf.id_conference)}
                            title="Détails de la conférence"
                            className="text-gray-custom hover:text-vert-custom-hover w-6 mr-2 text-xl ml-[-1vh]"
                          >
                            <AiOutlineEye />
                          </button>
                          <button
                            onClick={() => handleViewConfToggle(conf.id_conference)}
                            className="text-white hover:bg-vert-custom-hover p-2 text-xs rounded-lg bg-blue-custom mr-[-1vh]"
                          >
                            Voir session
                          </button>
                        </div>
                        <img
                          src={`http://localhost:8000/${conf.conferenceDetails.image}`}
                          alt="conference"
                          className="w-[7.5vw] h-20 object-cover rounded-md"
                        />
                      </div>
                      <div className="flex-1 mx-4">
                        <h2 className="text-sm font-bold text-blue-custom">
                        {conf.conferenceDetails.titre.slice(0, 15) +
                            (conf.conferenceDetails.titre.length > 15
                              ? "..."
                              : "")}
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-white">
                          {conf.conferenceDetails.description.slice(0, 15) +
                            (conf.conferenceDetails.description.length > 15
                              ? "..."
                              : "")}
                        </p>
                        <p className="mt-2 text-xs font-bold text-gray">
                          {formatDate(
                            conf.conferenceDetails.startDate,
                            conf.conferenceDetails.endDate
                          )}
                        </p>
                        <p className="flex mt-2 text-xs font-bold text-black dark:text-white">
                          <FaLocationDot className="text-blue-custom" />
                          &nbsp;&nbsp; Lieu : CA2E
                        </p>

                        <div className="flex mr-[-2vh] items-center justify-end mt-[-3vh]">
                        {conf.statusparticipant === "CONFIRMER" && (
                          <AiOutlineCheck
                            title="Conférence Confirmée"
                            className="text-vert-custom text-xl"
                          />
                        )}
                        {conf.statusparticipant === "EN COURS" && (
                          <AiOutlineLoading3Quarters
                            title="Conférence En cours"
                            className="text-blue-custom text-xl"
                          />
                        )}
                      </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-blue-custom dark:text-gray-300">
                    Aucune conférence à venir.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </UserDashboard>
      <div
          className={`fixed z-[44] right-1/2 transform translate-x-1/2 transition-all duration-300 ${
            isViewConfVisible ? "top-10" : "-top-[120vh]"
          }`}
        >
          {console.log("Conference ID à passer aonaaa:", conferenceId)}
          <VoirConf
            conferenceId={conferenceId}
            onClose={handleShadowClick}
          />
        </div>
    </div>
  );
};

export default ConferenceUser;
