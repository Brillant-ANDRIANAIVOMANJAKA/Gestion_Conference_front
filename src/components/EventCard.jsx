import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaLocationDot } from "react-icons/fa6";
import InscrireForm from "../pages/Form/Inscrire";
import { CgDanger } from "react-icons/cg";
import { notification } from "antd";
import EventCardSkeleton from "./Skeleton";
import { motion} from "framer-motion";
import { FaCheckCircle, FaLock, FaRegCalendarTimes } from "react-icons/fa";

const EventCard = ({ searchQuery }) => {
  const [conferences, setConferences] = useState([]);
  const [isInscrireVisible, setIsInscrireVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedConferenceId, setSelectedConferenceId] = useState(null);
  const [selectedConference, setSelectedConference] = useState(null);
  const [userId, setUserId] = useState(null);
  const [participants, setParticipants] = useState([]);

  const handleCancelInscription = async (conferenceId) => {
    try {
      const participant = participants.find(
        (part) =>
          part.id_conference === conferenceId && part.id_utilisateur === userId
      );

      if (participant) {
        await axios.delete(
          `http://localhost:8000/api/participants/participants/${participant._id}`
        );
        notification.success({
          message: "Inscription annulée",
          description: "Vous avez annulé votre inscription à cette conférence.",
          placement: "topRight",
        });
        fetchParticipants();
      } else {
        console.log("Aucune inscription trouvée pour cette conférence");
      }
    } catch (error) {
      console.error("Erreur lors de l'annulation de l'inscription:", error);
    }
  };

  const handleInscrireToggle = () => {
    setIsInscrireVisible(!isInscrireVisible);
  };

  const handleCardClick = (conference) => {
    setSelectedConference(conference);
  };

  const handleCloseModal = () => {
    setSelectedConference(null);
  };

  const handleShadowClick = () => {
    setIsInscrireVisible(false);
  };

  const getParticipantStatus = (conferenceId) => {
    const participant = participants.find(
      (part) =>
        part.id_conference === conferenceId && part.id_utilisateur === userId
    );
    return participant ? participant.status : null;
  };

  const fetchUserId = () => {
    const storedUserId = localStorage.getItem("userId");
    setUserId(storedUserId);
  };

  const fetchConferences = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8000/api/conferences/conferences"
      );
      const sortedConferences = response.data
        .filter((conference) => conference.status === "CONFIRMER")
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setConferences(sortedConferences);
    } catch (error) {
      console.error("Erreur lors de la récupération des conférences:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchParticipants = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8000/api/participants/participants"
      );
      setParticipants(response.data.participants);
    } catch (error) {
      console.error("Erreur lors de la récupération des participants:", error);
    }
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

  useEffect(() => {
    fetchUserId();
    fetchConferences();
    fetchParticipants();
  }, []);

  const filteredConferences = conferences.filter((conference) =>
    conference.titre.toLowerCase().includes(searchQuery?.toLowerCase() || "")
  );

  const timeAgo = (date) => {
    const now = new Date();
    const creationDate = new Date(date);
    const diff = now - creationDate;

    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const months = Math.floor(days / 30);

    if (days > 6) {
      const options = { day: "2-digit", month: "short", year: "numeric" };
      return creationDate.toLocaleDateString("fr-FR", options);
    }

    if (months > 0) return `il y a ${months} mois`;
    if (days > 0) return `il y a ${days} j`;
    if (hours > 0) return `il y a ${hours} h`;
    if (minutes > 0) return `il y a ${minutes} min`;
    return `il y a quelques secondes`;
  };

  const handleInscrireClick = (conferenceId) => {
    setSelectedConferenceId(conferenceId);
    setIsInscrireVisible(true);
  };

  const isUserInscribed = (conferenceId) => {
    return participants.some(
      (participant) =>
        participant.id_utilisateur === userId &&
        participant.id_conference === conferenceId
    );
  };

  const isInscriptionClosed = (startDate) => {
    const today = new Date();
    const closingDate = new Date(startDate);
    closingDate.setDate(closingDate.getDate() - 1);
    return today >= closingDate;
  };

  

  if (isLoading) {
   return <EventCardSkeleton/>
  }

  return (
    <div className="space-y-6">
      {isInscrireVisible && (
        <div
          className="fixed inset-0 z-[11] bg-bg-shadow backdrop-blur-sm"
          onClick={handleShadowClick}
        ></div>
      )}

      {filteredConferences.length > 0 ? (
        filteredConferences.map((conference) => (
          <div
            key={conference._id}
            className="rounded-lg shadow p-6 bg-white w-[72.2vw] h-[60vh] mb-2 dark:bg-dark-bg dark:text-white"
          >
            <div className="flex items-center space-x-4 mb-4">
              <img
                className="w-12 h-12 rounded-full"
                src={conference.profil}
                alt="user profile"
              />
              <div>
                <p className="text-sm font-medium text-gray-900 font-semibold">
                  {conference.nom || "Organisateur"}{" "}
                  {conference.prenom || "inconnu"}
                </p>
                <p className="text-xs text-gray-500">
                  {timeAgo(conference.createdAt)}
                </p>
              </div>
            </div>

            <div className="flex">
              <img
                className="object-cover rounded-lg cursor-pointer"
                src={`http://localhost:8000/${conference.image}`}
                onClick={() => handleCardClick(conference)}
                alt="event"
                style={{ width: "30vw", height: "40vh", borderRadius: "10px" }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "conf.jpg";
                }}
              />
              <div className="bg-white text-gray-300 dark:bg-dark-bg dark:text-white flex-1 ml-4">
                <div className="mb-4">
                  <h2 className="text-xl font-semibold text-blue-custom ml-5">
                    {conference.titre}
                  </h2>
                  <p className="mt-5 ml-5 text-ellipsis overflow-hidden -webkit-line-clamp-5 -webkit-box -webkit-box-orient-vertical">
                    {conference.description.slice(0, 260) +
                      (conference.description.length > 260 ? "..." : "")}
                  </p>
                </div>

                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-300 ml-5">
                    <span className="font-semibold">
                      {formatDate(conference.startDate, conference.endDate)}
                    </span>
                  </p>
                </div>

                <div className="mb-4">
                  <p className="flex mt-2 ml-4 text-xs font-bold text-black dark:text-white">
                    <FaLocationDot className="text-blue-custom" />
                    &nbsp;&nbsp; Lieu : CA2E andrainjato Fianarantsoa
                  </p>
                </div>

                <div className="flex items-center justify-between w-[38vw] h-[5vh] mt-10">
                  <p className="ml-5">
                    📌 Inscrivez-vous maintenant et découvrez <br />
                    &nbsp;&nbsp; &nbsp; &nbsp; les innovations du secteur !
                  </p>

                  <div className="flex justify-center items-center">
                    {new Date(conference.endDate) < new Date() ? (
                       <span className="text-gray mr-5">
                       <FaRegCalendarTimes className="inline-block mr-2" />
                       Terminé
                     </span>
                    ) : isUserInscribed(conference._id) ? (
                      getParticipantStatus(conference._id) === "CONFIRMER" ? (
                        <span className="text-blue-custom mr-5">
                          <FaCheckCircle className="inline-block mr-2" />
                          Déjà inscrit
                        </span>
                      ) : (
                        <button
                          onClick={() =>
                            handleCancelInscription(conference._id)
                          }
                          className="bg-blue-custom text-white px-4 py-2 rounded-lg mr-5"
                        >
                          Annuler inscription
                        </button>
                      )
                    ) : isInscriptionClosed(conference.startDate) ? (
                      <span className="text-gray-500 mr-5">
                      <FaLock className="inline-block mr-2" />
                      Inscription fermée
                    </span>
                    ) : (
                      <button
                        onClick={() => handleInscrireClick(conference._id)}
                        className="bg-blue-custom text-white px-4 py-2 rounded-lg mr-5"
                      >
                        S'inscrire
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="mt-[37vh]">
          <CgDanger className="text-red-custom ml-[35vw] mb-3 text-3xl text-center mb-1" />
          <p className="text-center text-red-custom">
            Aucune conférence trouvée.
          </p>
        </div>
      )}

      {selectedConference && (
        <div className="fixed inset-0 z-[50] flex items-center top-[-5vh] justify-center bg-black bg-opacity-50 ">
          <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3 }}>
          <div 
          className="relative bg-white dark:bg-dark-bg rounded-lg shadow-lg p-6 w-[80vw] mt-2 h-[85vh] transition-transform transform scale-100">
            <button
              className="absolute top-4 right-4 text-gray-500"
              onClick={handleCloseModal}
            >
              ✖
            </button>

            <div className="flex items-center space-x-4 mb-4">
              <img
                className="w-12 h-12 rounded-full"
                src={selectedConference.profil}
                alt="user profile"
              />
              <div>
                <p className="text-sm font-medium text-gray-900 font-semibold">
                  {selectedConference.nom || "Organisateur"}{" "}
                  {selectedConference.prenom || "inconnu"}
                </p>
                <p className="text-xs text-gray-500">
                  {timeAgo(selectedConference.createdAt)}
                </p>
              </div>
            </div>

            <div className="flex">
              <img
                className="object-cover rounded-lg cursor-pointer"
                src={`http://localhost:8000/${selectedConference.image}`}
                alt="event"
                style={{ width: "35vw", height: "65vh", borderRadius: "10px" }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "conf.jpg";
                }}
              />
              <div className="text-gray-300 dark:bg-dark-bg dark:text-white flex-1 ml-4 bg-white">
                <div className="mb-4">
                  <h2 className="text-xl font-semibold text-blue-custom ml-5">
                    {selectedConference.titre}
                  </h2>
                  <p className="mt-5 ml-5 text-ellipsis overflow-hidden -webkit-line-clamp-5 -webkit-box -webkit-box-orient-vertical">
                    {selectedConference.description}
                  </p>
                </div>

                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-300 ml-5">
                    <span className="font-semibold">
                      {formatDate(
                        selectedConference.startDate,
                        selectedConference.endDate
                      )}
                    </span>
                  </p>
                </div>

                <div className="mb-4">
                  <p className="flex mt-2 ml-4 text-xs font-bold text-black dark:text-white">
                    <FaLocationDot className="text-blue-custom" />
                    &nbsp;&nbsp; Lieu : CA2E andrainjato Fianarantsoa
                  </p>
                </div>

                <div className="flex items-center justify-between w-[38vw] h-[5vh] mt-10">
                  <p className="ml-5">
                    📌 Inscrivez-vous maintenant et découvrez <br />
                    &nbsp;&nbsp; &nbsp; &nbsp; les innovations du secteur !
                  </p>
                </div>
              </div>
            </div>
          </div>
          </motion.div>
        </div>
      )}

      <div
        className={`fixed z-[44] right-1/2 transform translate-x-1/2 transition-all duration-300 ${
          isInscrireVisible ? "top-10" : "-top-[120vh]"
        }`}
      >
        <InscrireForm
          onClose={handleShadowClick}
          handleInscrirefToggle={handleInscrireToggle}
          conferenceId={selectedConferenceId}
          update={fetchParticipants}
        />
      </div>
    </div>
  );
};

export default EventCard;
