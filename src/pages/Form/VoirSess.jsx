import React, { useState, useEffect } from "react";
import axios from "axios";
import { notification } from "antd";

const VoirSessForm = ({ onClose, load, sessionId }) => {
  const [titre, setTitre] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedConference, setSelectedConference] = useState("");
  const [conferenceTitle, setConferenceTitle] = useState("");
  const [loading, setLoading] = useState(true);

  const formatDate = (start, end) => {
    if (!start || !end) return "Dates non spécifiées";
    const optionsStart = { month: "long", day: "numeric" };
    const startFormatted = new Date(start).toLocaleDateString("fr-FR", optionsStart);
    const optionsEnd = { year: "numeric", month: "long", day: "numeric" };
    const endFormatted = new Date(end).toLocaleDateString("fr-FR", optionsEnd);
    return `${startFormatted} - ${endFormatted}`;
  };

  useEffect(() => {
    const fetchSessionAndConference = async () => {
      try {
        const sessionResponse = await axios.get(
          `http://localhost:8000/api/sessions/sessions/${sessionId}`
        );
        const session = sessionResponse.data.session;

        setTitre(session.titre || "Titre non spécifié");
        setDescription(session.description || "Description non spécifiée");
        setStartDate(session.startDate || "");
        setEndDate(session.endDate || "");
        setSelectedConference(session.id_conference || "");

        if (session.id_conference) {
          const conferenceResponse = await axios.get(
            `http://localhost:8000/api/conferences/conferences/${session.id_conference}`
          );
          setConferenceTitle(conferenceResponse.data.titre || "Conférence non spécifiée");
        } else {
          setConferenceTitle("Conférence non spécifiée");
        }
      } catch (error) {
        notification.error({
          message: "Erreur",
          description:"Erreur lors du chargement des données.",
          placement: "topRight",
        });
      } finally {
        setLoading(false);
      }
    };

    if (sessionId) {
      fetchSessionAndConference();
    }
  }, [sessionId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100 dark:bg-gray-800">
        <div className="text-center text-gray-600 dark:text-gray-300">
          Chargement des données...
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-800">
      <div className="relative bg-white mt-[-15vh] dark:bg-gray-900 dark:text-white p-8 rounded-lg shadow-lg w-full max-w-lg">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 dark:hover:text-gray-200"
        >
          ✕
        </button>
        <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white text-center">
          Détails de la Session
        </h2>
        <div className="space-y-4 text-lg">
          <p>
            <span className="font-semibold text-blue-custom">Conference sur {conferenceTitle}</span> 
          </p>
          <p>
            <span className="font-semibold">Thème du session :</span> {titre}
          </p>
          <p className="text-gray">
         {description}
          </p>
          <p className="text-sm">
            <span className="font-semibold">Du : {startDate && endDate && formatDate(startDate, endDate)}</span> 
          </p>
        </div>
      </div>
    </div>
  );
};

export default VoirSessForm;
