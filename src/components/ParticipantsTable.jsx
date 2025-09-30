import React, { useState, useEffect } from "react";
import axios from "axios";
import { Pagination } from "./Pagination";
import { CgDanger } from "react-icons/cg";
import Loading from "./Loading";
import { AiOutlineCheck, AiOutlineX } from "react-icons/ai";
import { notification, Spin } from "antd";

const ParticipantsTable = ({ conferenceId }) => {
  const [participants, setParticipants] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;
  const [isLoading, setIsLoading] = useState(false);
  const [updatingParticipants, setUpdatingParticipants] = useState({});

  const fetchParticipants = async () => {
    if (!conferenceId) {
      console.warn("Aucun ID de conférence fourni.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.get(
        `http://localhost:8000/api/participants/participants/conference/${conferenceId}`
      );
      console.log("Participants récupérés:", response.data);
      setParticipants(response.data.participants || []);
    } catch (error) {
      console.error(
        "Erreur lors de la récupération des participants:",
        error
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchParticipants();
  }, [conferenceId]);

  const totalPages = Math.ceil(participants.length / itemsPerPage);
  const currentParticipants = participants.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleStatusUpdate = async (idParticipant, newStatus) => {
    setUpdatingParticipants(prev => ({ ...prev, [idParticipant]: true }));
    try {
      await axios.put(
        `http://localhost:8000/api/participants/participants/${idParticipant}`,
        {
          status: newStatus,
        }
      );
      await fetchParticipants();
      notification.success({
        description: `Inscription ${newStatus}.`,
        placement: "topRight",
      });
    } catch (error) {
      notification.error({
        message: "Erreur",
        description: "Erreur lors de la mise à jour du statut.",
        placement: "topRight",
      });
    } finally {
      setUpdatingParticipants(prev => ({ ...prev, [idParticipant]: false }));
    }
  };

  return (
    <div className="w-full p-4 rounded-ld dark:bg-dark-bg">
      {isLoading ? (
        <div className="mt-[28vh]">
          <Loading />
        </div>
      ) : participants.length > 0 ? (
        <table className="min-w-full bg-white text-gray dark:bg-dark-card rounded-lg">
          <thead>
            <tr className="text-left border-b">
              <th className="p-4">Nom</th>
              <th className="p-4">Prénom</th>
              <th className="p-4">Email</th>
              <th className="p-4">Sexe</th>
              <th className="p-4">Filière</th>
              <th className="p-4">Niveau</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {currentParticipants.map((participant) => (
              <tr key={participant._id} className="border-b">
                <td className="p-4">{participant.id_utilisateur.nom}</td>
                <td className="p-4">{participant.id_utilisateur.prenom}</td>
                <td className="p-4">{participant.id_utilisateur.email}</td>
                <td className="p-4">{participant.sexe}</td>
                <td className="p-4">{participant.filiere}</td>
                <td className="p-4">{participant.niveau}</td>
                <td className="p-4">
                  {updatingParticipants[participant._id] ? (
                    <Spin size="small" />
                  ) : participant.status === "EN COURS" ? (
                    <div className="flex space-x-5 w-[6vw] justify-center text-xl">
                      <button
                        className="text-red-custom"
                        title="Annuler"
                        onClick={() =>
                          handleStatusUpdate(participant._id, "ANNULER")
                        }
                      >
                        <AiOutlineX />
                      </button>
                      <button
                        className="text-blue-custom hover:text-vert-custom-hover"
                        title="Confirmer"
                        onClick={() =>
                          handleStatusUpdate(participant._id, "CONFIRMER")
                        }
                      >
                        <AiOutlineCheck />
                      </button>
                    </div>
                  ) : (
                    <span
                      className={`px-3 py-2 rounded-lg ${
                        participant.status === "ANNULER"
                          ? "bg-red-100 text-xs text-red-custom p-2"
                          : participant.status === "CONFIRMER"
                          ? "bg-blue-100 text-blue-custom text-xs dark:text-white p-2"
                          : ""
                      }`}
                    >
                      {participant.status}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-center text-red-custom dark:text-gray-300 mt-[32vh]">
          <CgDanger className="text-red-custom ml-[40vw] text-3xl text-center mb-1" />
          Aucun participant trouvé pour cette conférence.
        </p>
      )}
      <div className="mt-5 fixed ml-[28vw] bottom-2 w-[25vw]">
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
          />
        )}
      </div>
    </div>
  );
};

export default ParticipantsTable;