import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const VoirSessForm = ({ sessionId, onClose, load }) => {
  const [sessions, setSessions] = useState([]);
  const [filteredSessions, setFilteredSessions] = useState([]);
  const [selectedSessionIndex, setSelectedSessionIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSessionDetails = async () => {
      try {
        setIsLoading(true);

        // Récupérer les détails de la session par son ID
        const response = await axios.get(
          `http://localhost:8000/api/sessions/sessions/${sessionId}`
        );
        const sessionData = response.data.session;

        // Simuler les données des sessions locales
        const localSessions = [
          {
            id: 1,
            id_conferrence: "123456",
            titre: "Session 1",
            description: "Description de la session 1",
            startDate: "2024-11-30T10:00",
            endDate: "2024-11-30T12:00",
          },
          {
            id: 2,
            id_conferrence: "123456",
            titre: "Session 2",
            description: "Description de la session 2",
            startDate: "2024-12-01T14:00",
            endDate: "2024-12-01T16:00",
          },
          {
            id: 3,
            id_conferrence: "789101",
            titre: "Session 3",
            description: "Description de la session 3",
            startDate: "2024-12-02T09:00",
            endDate: "2024-12-02T11:00",
          },
        ];

        // Filtrer les sessions ayant le même ID de conférence
        const conferenceId = sessionData.id_conference;
        const filtered = localSessions.filter(
          (session) => session.id_conferrence === conferenceId
        );

        setSessions(localSessions); // Facultatif, pour afficher toutes les sessions si nécessaire
        setFilteredSessions(filtered);
        setIsLoading(false);
      } catch (error) {
        console.error("Erreur lors du chargement des détails de la session :", error);
        setIsLoading(false);
      }
    };

    if (sessionId) {
      fetchSessionDetails();
    }
  }, [sessionId]);

  const handleSessionChange = (direction) => {
    if (direction === "next") {
      setSelectedSessionIndex((prevIndex) =>
        prevIndex < filteredSessions.length - 1 ? prevIndex + 1 : prevIndex
      );
    } else if (direction === "prev") {
      setSelectedSessionIndex((prevIndex) =>
        prevIndex > 0 ? prevIndex - 1 : prevIndex
      );
    }
  };

  const currentSession = filteredSessions[selectedSessionIndex];

  return (
    <div className="flex items-center justify-center bg-gray-100">
      <div className="bg-white dark:bg-dark-card dark:text-white p-8 rounded-lg shadow-lg w-full max-w-md w-[80vw] mt-[-5vh]">
        {isLoading ? (
          <p>Chargement des sessions...</p>
        ) : filteredSessions.length === 0 ? (
          <p>Aucune session trouvée pour cette conférence.</p>
        ) : (
          <>
            <h2 className="text-xl font-semibold mb-6 text-gray-800 text-center">
              Voir Session - {currentSession?.titre}
            </h2>
            <h2>ID Conférence : {currentSession?.id_conferrence}</h2>
            <hr />
            <div className="overflow-hidden m-5 mt-10">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${selectedSessionIndex * 100}%)`,
                }}
              >
                {filteredSessions.map((session, index) => (
                  <div
                    key={session.id}
                    className="w-full flex-shrink-0 px-4"
                    style={{ minWidth: "100%" }}
                  >
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold">
                          Titre: {session.titre}
                        </h3>
                      </div>
                      <div>
                        <p className="text-sm text-gray-700">
                          Description: {session.description}
                        </p>
                      </div>
                      <div className="flex justify-between">
                        <p className="text-sm text-gray-700">
                          Date de début: {session.startDate}
                        </p>
                        <p className="text-sm text-gray-700">
                          Date de fin: {session.endDate}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-between mt-6">
              <button
                type="button"
                onClick={() => handleSessionChange("prev")}
                style={{
                  visibility: selectedSessionIndex > 0 ? "visible" : "hidden",
                }}
                className="px-4 py-2 bg-bg-shadow w-10 dark:text-white flex items-center h-10 mt-[-13vh] ml-[-2vw] m-5 rounded-full text-black hover:bg-gray-400"
              >
                <FaChevronLeft />
              </button>
              <button
                type="button"
                onClick={() => handleSessionChange("next")}
                style={{
                  visibility:
                    selectedSessionIndex < filteredSessions.length - 1
                      ? "visible"
                      : "hidden",
                }}
                className="px-4 py-2 bg-bg-shadow dark:text-white flex items-center w-10 h-10 mt-[-13vh] mr-[-2vw] m-5 rounded-full text-black hover:bg-gray-400"
              >
                <FaChevronRight />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default VoirSessForm;
