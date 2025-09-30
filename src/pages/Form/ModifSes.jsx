import React, { useState, useEffect } from "react";
import axios from "axios";
import { notification } from "antd";

const ModifSessForm = ({ onClose, load, sessionId }) => {
  const [titre, setTitre] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [conferences, setConferences] = useState([]);
  const [selectedConference, setSelectedConference] = useState("");
  const [conferenceDates, setConferenceDates] = useState({
    start: "",
    end: "",
  });
  const [startDateError, setStartDateError] = useState(false);
  const [endDateError, setEndDateError] = useState(false);

  const resetForm = () => {
    setTitre("");
    setDescription("");
    setStartDate("");
    setEndDate("");
    setImage(null);
    setImagePreview(null);
    setSelectedConference("");
    setConferenceDates({ start: "", end: "" });
  };

  const formatDateForInput = (date) => {
    if (!date) return "";
    const d = new Date(date);
    if (isNaN(d)) return "";

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const hours = String(d.getHours()).padStart(2, "0");
    const minutes = String(d.getMinutes()).padStart(2, "0");

    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  useEffect(() => {
    const fetchConferences = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8000/api/conferences/conferences"
        );
        const today = new Date();
        const filteredConferences = response.data.filter(
          (conf) => new Date(conf.startDate) > today
        );
        setConferences(filteredConferences);
      } catch (error) {
        notification.error({
          message: 'Erreur',
          description: 'Erreur lors du chargement des conférences.',
          placement: 'topRight',
        });
      }
    };

    fetchConferences();
  }, []);

  useEffect(() => {
    const fetchSession = async () => {
      resetForm();
      try {
        const response = await axios.get(
          `http://localhost:8000/api/sessions/sessions/${sessionId}`
        );
        console.log("Session data:", response.data);
        const session = response.data.session;
        setTitre(session.titre || "Titre manquant");
        setDescription(session.description || "Description manquante");
        setStartDate(formatDateForInput(session.startDate) || "");
        setEndDate(formatDateForInput(session.endDate) || "");
        setSelectedConference(session.id_conference || "");
        const selectedConf = conferences.find(
          (conf) => conf._id === session.id_conference
        );
        if (selectedConf) {
          setConferenceDates({
            start: formatDateForInput(selectedConf.startDate),
            end: formatDateForInput(selectedConf.endDate),
          });
        } else {
          setConferenceDates({ start: "", end: "" });
        }
      } catch (error) {
        console.error("Erreur lors du chargement de la session:", error);
        notification.error({
          message: 'Erreur',
          description: 'Erreur lors du chargement de la session',
          placement: 'topRight',
        });
      }
    };

    if (sessionId) {
      fetchSession();
    }
  }, [sessionId, conferences]);

  const handleConferenceChange = (e) => {
    const selectedConferenceId = e.target.value;
    setSelectedConference(selectedConferenceId);

    const selectedConf = conferences.find(
      (conf) => conf._id === selectedConferenceId
    );
    if (selectedConf) {
      const formattedStartDate = formatDateForInput(selectedConf.startDate);
      const formattedEndDate = formatDateForInput(selectedConf.endDate);

      setConferenceDates({
        start: formattedStartDate,
        end: formattedEndDate,
      });
      setStartDate(formattedStartDate);
      setEndDate("");
    }
  };

  const handleStartDateChange = (e) => {
    const newStartDate = e.target.value;
    if (
      newStartDate >= conferenceDates.start &&
      newStartDate <= conferenceDates.end
    ) {
      setStartDate(newStartDate);
      setStartDateError(false);
      if (newStartDate > endDate) setEndDate(newStartDate);
    } else {
      setStartDateError(true);
      notification.error({
        message: 'Erreur',
        description: 'La date de début doit être dans la plage de la conférence',
        placement: 'topRight',
      });
    }
  };

  const handleEndDateChange = (e) => {
    const newEndDate = e.target.value;
    if (newEndDate >= startDate && newEndDate <= conferenceDates.end) {
      setEndDate(newEndDate);
      setEndDateError(false);
    } else {
      setEndDateError(true);
      notification.error({
        message: 'Erreur',
        description: 'La date de fin doit être après la date de début et dans la plage de la conférence',
        placement: 'topRight',
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedConference) {
      notification.error({
        message: 'Erreur',
        description: 'Veuillez sélectionner une conférence.',
        placement: 'topRight',
      });
      return;
    }

    try {
      const formData = new FormData();
      formData.append("id_conference", selectedConference);
      formData.append("titre", titre);
      formData.append("description", description);
      formData.append("startDate", startDate);
      formData.append("endDate", endDate);
      if (image) formData.append("image", image);

      const response = await axios.put(
        `http://localhost:8000/api/sessions/sessions/${sessionId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setTitre("");
      setDescription("");
      setStartDate("");
      setEndDate("");
      setImage(null);
      setImagePreview(null);
      setSelectedConference("");
      notification.success({
        message: "Succès",
        description: "Session modifiée avec succès!",
        placement: "topRight",
      });
      onClose();
      load();
    } catch (error) {
      if (error.response) {
        notification.error({
          message: "Erreur serveur",
          description: error.response.data.message || "Erreur inconnue",
          placement: "topRight",
        });
      } else if (error.request) {
        notification.error({
          message: "Erreur",
          description:"Aucune réponse du serveur, vérifiez la connexion",
          placement: "topRight",
        });
        
      } else {
        notification.error({
          message: "Erreur",
          description: error.message,
          placement: "topRight",
        });
      }
    }
  };

  const handleCancelClick = () => {
    resetForm();
    onClose();
  };

  return (
    <div className="flex items-center justify-center bg-gray-100">
      <div className="bg-white dark:bg-dark-card dark:text-white p-8 rounded-lg shadow-lg w-[40vw] mt-[-5vh]">
        <h2 className="text-2xl font-semibold mb-6 text-blue-custom text-center">
          Modifier la Session
        </h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="conference"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Conférence associée
            </label>
            <select
              id="conference"
              value={selectedConference}
              onChange={handleConferenceChange}
              className="w-full dark:bg-dark-card text-[#669699] p-3 dark:border-blue-custom-300 border border-bg-shadow rounded-lg focus:outline-none focus:border-blue-custom"
              required
            >
              <option value="" disabled>
                -- Sélectionnez une conférence --
              </option>
              {conferences.map((conf) => (
                <option key={conf._id} value={conf._id}>
                  {conf.titre}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="titre"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Titre de la session
            </label>
            <input
              type="text"
              id="titre"
              value={titre}
              onChange={(e) => setTitre(e.target.value)}
              className="w-full dark:bg-dark-card text-[#669699] p-3 dark:border-blue-custom-300 border border-bg-shadow rounded-lg focus:outline-none focus:border-blue-custom"
              placeholder="Titre"
              required
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
             className="w-full dark:bg-dark-card text-[#669699] p-3 dark:border-blue-custom-300 border bo rder-bg-shadow rounded-lg focus:outline-none focus:border-blue-custom"
              placeholder="Description de la session"
              rows="4"
              required
            />
          </div>

          <div className="flex justify-between">
            <div>
              <label
                htmlFor="startDate"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Date de début
              </label>
              <input
                type="datetime-local"
                id="startDate"
                value={startDate || ""}
                onChange={handleStartDateChange}
                min={conferenceDates.start}
                max={conferenceDates.end}
                className="w-[17vw] dark:bg-dark-card text-[#669699] p-3 dark:border-blue-custom-300 border border-bg-shadow rounded-lg focus:outline-none focus:border-blue-custom"
                required
              />
            </div>
            <div>
              <label
                htmlFor="endDate"
                className="ml-4 block text-sm font-medium text-gray-700 mb-1"
              >
                Date de fin
              </label>
              <input
                type="datetime-local"
                id="endDate"
                value={endDate}
                onChange={handleEndDateChange}
                min={startDate}
                max={conferenceDates.end}
                className="w-[17vw] dark:bg-dark-card text-[#669699] p-3 dark:border-blue-custom-300 border border-bg-shadow rounded-lg focus:outline-none focus:border-blue-custom"
                required
              />
            </div>
          </div>

          <div className="flex justify-end items-center">
            <button
              type="button"
              onClick={handleCancelClick}
              className="bg-gray p-2 pl-8 pr-8 rounded-lg text-white hover:bg-gray-hover dark:text-gray-400 dark:hover:text-gray-200"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="ml-4 bg-blue-custom text-white px-6 py-2 rounded-lg hover:bg-vert-custom-hover focus:outline-none"
            >
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModifSessForm;