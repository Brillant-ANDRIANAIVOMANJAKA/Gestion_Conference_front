import React, { useState, useEffect } from "react";
import axios from "axios";
import { Pagination } from "./Pagination";
import { CgDanger } from "react-icons/cg";
import Loading from "./Loading";

const ParticipantsTable = ({ conferenceId }) => {
  const [participants, setParticipants] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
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
        console.log("Participants:", response.data);
        setParticipants(response.data.participants || []);
      } catch (error) {
        console.error("Erreur lors de la récupération des participants:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchParticipants();
  }, [conferenceId]);

  const totalPages = Math.ceil(participants.length / itemsPerPage);
  const currentParticipants = participants.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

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
              <tr key={participant.id} className="border-b">
                <td className="p-4">{participant.id_utilisateur.nom}</td>
                <td className="p-4">{participant.id_utilisateur.prenom}</td>
                <td className="p-4">{participant.id_utilisateur.email}</td>
                <td className="p-4">{participant.sexe}</td>
                <td className="p-4">{participant.filiere}</td>
                <td className="p-4">{participant.niveau}</td>
                <td className="p-4">{participant.status}</td>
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
