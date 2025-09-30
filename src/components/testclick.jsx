import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaLocationDot } from "react-icons/fa6";
import { CgDanger } from "react-icons/cg";
import { notification } from "antd";

const EventCard = ({ searchQuery }) => {
  const [conferences, setConferences] = useState([]);
  const [isInscrireVisible, setIsInscrireVisible] = useState(false);
  const [selectedConference, setSelectedConference] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [userId, setUserId] = useState(null);
  const [participants, setParticipants] = useState([]);

  // Fonction pour récupérer l'ID utilisateur depuis le localStorage
  const fetchUserId = () => {
    const storedUserId = localStorage.getItem("userId");
    setUserId(storedUserId);
  };

  // Fonction pour récupérer les conférences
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

  // Fonction pour récupérer les participants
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

  useEffect(() => {
    fetchUserId();
    fetchConferences();
    fetchParticipants();
  }, []);

  // Fonction pour afficher le modal et la conférence sélectionnée
  const handleCardClick = (conference) => {
    setSelectedConference(conference);
    setIsInscrireVisible(true);
  };

  // Fonction pour fermer le modal
  const handleCloseModal = () => {
    setSelectedConference(null);
    setIsInscrireVisible(false);
  };

  if (isLoading) {
    return <p className="text-center">Chargement...</p>;
  }

  const filteredConferences = conferences.filter((conference) =>
    conference.titre.toLowerCase().includes(searchQuery?.toLowerCase() || "")
  );

  return (
    <div className="space-y-6">
      {filteredConferences.length > 0 ? (
        filteredConferences.map((conference) => (
          <div
            key={conference._id}
            className="rounded-lg shadow p-6 bg-white w-[72.2vw] h-[60vh] mb-2 dark:bg-dark-bg dark:text-white cursor-pointer"
            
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
                  {/* Add your timeAgo function */}
                </p>
              </div>
            </div>
            <div className="flex">
              <img
                className="object-cover rounded-lg"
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
                <h2 className="text-xl font-semibold text-blue-custom ml-5">
                  {conference.titre}
                </h2>
                <p className="mt-5 ml-5">
                  {conference.description.slice(0, 260) +
                    (conference.description.length > 260 ? "..." : "")}
                </p>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="mt-[37vh]">
          <CgDanger className="text-red-custom ml-[35vw] mb-3 text-3xl text-center mb-1" />
          <p className="text-center text-red-custom">Aucune conférence trouvée.</p>
        </div>
      )}

      {isInscrireVisible && selectedConference && (
        <div className="fixed inset-0 z-[50] flex items-center justify-center bg-black bg-opacity-50">
          <div className="relative bg-white rounded-lg shadow-lg p-6 w-[80vw] h-[80vh] transition-transform transform scale-100">
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-black"
              onClick={handleCloseModal}
            >
              ✖
            </button>
            <h2 className="text-xl font-semibold">{selectedConference.titre}</h2>
            <p>{selectedConference.description}</p>
            <div className="mt-5">
              <h3 className="font-semibold">Détails de la conférence</h3>
              <p><strong>Lieu:</strong> {selectedConference.lieu}</p>
              <p><strong>Date:</strong> {selectedConference.date}</p>
              <p><strong>Heure:</strong> {selectedConference.heure}</p>
              <p><strong>Organisateur:</strong> {selectedConference.nom}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventCard;
