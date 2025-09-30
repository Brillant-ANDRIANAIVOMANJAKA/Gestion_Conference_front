import React, { useState } from 'react';
import axios from 'axios';
import { notification } from "antd";

const AjoutConfForm = ({ onClose, onConferenceAdded }) => {
  const [titre, setTitre] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const userId = localStorage.getItem("userId");
  
    try {
      const formData = new FormData();
      formData.append("titre", titre);
      formData.append("description", description);
      formData.append("startDate", startDate);
      formData.append("endDate", endDate);
      formData.append("creePar", userId);
      formData.append("status", "EN COURS");
      if (image) formData.append("image", image);
  
      const conferenceResponse = await axios.post(
        "http://localhost:8000/api/conferences/conferences",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
  
      setTitre("");
      setDescription("");
      setStartDate("");
      setEndDate("");
      setImage(null);
      setImagePreview(null);

      onConferenceAdded();
      onClose();

      notification.success({
        message: "Succès",
        description: "La conférence ont été ajoutées avec succès !",
        placement: "topRight",
      });
  
      console.log("Tentative de récupération des utilisateurs...");
      const usersResponse = await axios.get(
        "http://localhost:8000/api/utilisateurs",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
  
      if (Array.isArray(usersResponse.data)) {
        const users = usersResponse.data; 
        console.log("Utilisateurs récupérés :", users);
  
        const notificationPromises = users.map((user) => {
          console.log(`Envoi notification à l'utilisateur : ${user._id}`); 
          return axios.post(
            "http://localhost:8000/api/notifications/notifications",
            {
              userId: user._id,
              title: "Nouvelle Conférence",
              message: `Une nouvelle conférence intitulée "${titre}" a été créée.`,
              type: "conference",
              link: `/conference-details/${conferenceResponse.data.conference._id}`,
            },
            {
              headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
              },
            }
          );
        });

        await Promise.all(notificationPromises);  
        
      } else {
        console.error("Structure inattendue pour les utilisateurs :", usersResponse.data); 
        throw new Error("Impossible de récupérer les utilisateurs");
      }
    } catch (error) {
      if (error.response) {
        notification.error({
          message: "Erreur serveur",
          description: error.response.data.message || "Erreur inconnue",
          placement: "topRight",
        });
      } else if (error.request) {
        notification.error({
          message: "Erreur de connexion",
          description: "Aucune réponse du serveur, vérifiez la connexion.",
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
  
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    setImage(null);
    setImagePreview(null);
  };

  const handleCancelClick = () => {
    onClose();
  };

  return (
    <div className="flex items-center justify-center bg-gray-100">
      <div className="bg-white dark:bg-dark-card dark:text-white p-8 rounded-lg relative shadow-lg  w-[40vw]  mt-[-5vh]">
        <h2 className="text-2xl font-semibold mb-6 text-blue-custom text-center">Ajouter une nouvelle Conférence</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="titre" className="block text-sm font-medium text-gray-700 mb-1">
              Titre de la conférence
            </label>
            <input
              type="text"
              id="titre"
              value={titre}
              onChange={(e) => setTitre(e.target.value)}
              className="w-full dark:bg-dark-card p-3 border text-[#669699]  dark:border-blue-custom-300 border-bg-shadow rounded-lg focus:outline-none focus:border-blue-custom"
              placeholder="Titre"
              required
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full dark:bg-dark-card p-3 border text-[#669699]  dark:border-blue-custom-300 border-bg-shadow rounded-lg focus:outline-none focus:border-blue-custom"
              placeholder="Description de la conférence"
              rows="4"
              required
            />
          </div>

          <div>
            <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-1">
              Ajouter une image
            </label>
            <input
              type="file"
              id="image"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full dark:bg-dark-card p-3 border text-[#669699]  dark:border-blue-custom-300 border-bg-shadow rounded-lg focus:outline-none focus:border-blue-custom"
            />
            {imagePreview && (
              <div className="relative mt-4 flex justify-between mr-4">
                <p className="text-sm text-gray-600">Aperçu de l'image :</p>
                <div className="relative inline-block">
                  <img src={imagePreview} alt="Prévisualisation" className="rounded-md max-h-10 mr-3" />
                  <button
                    onClick={removeImage}
                    className="text-gray border absolute top-0 right-0 bg-gray-600 rounded-full w-6 h-6 flex items-center justify-center transform -translate-y-1/2 translate-x-1/2"
                  >
                    &times;
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-between">
            <div>
              <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-1">
                Date de début
              </label>
              <input
                type="datetime-local"
                id="startDate"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-[17vw] dark:bg-dark-card p-3 border text-[#669699]  dark:border-blue-custom-300 border-bg-shadow rounded-lg focus:outline-none focus:border-blue-custom"
                required
              />
            </div>

            <div>
              <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-1">
                Date de fin
              </label>
              <input
                type="datetime-local"
                id="endDate"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-[17vw] dark:bg-dark-card p-3 border text-[#669699]  dark:border-blue-custom-300 border-bg-shadow rounded-lg focus:outline-none focus:border-blue-custom"
                min={startDate}
                required
              />
            </div>
          </div>

          <div className="flex w-[20vw] float-right pt-[2vh]">
            <button
              type="button"
              onClick={handleCancelClick}
              className="w-full p-2 bg-gray-custom text-white hover:bg-gray-hover rounded-lg focus:outline-none focus:ring focus:ring-gray-300"
            >
              Annuler
            </button>&nbsp;&nbsp;&nbsp;
            <button
              type="submit"
              className="w-full p-2 bg-blue-custom text-white rounded-lg hover:bg-vert-custom-hover focus:outline-none focus:ring focus:ring-blue-300"
            >
              Ajouter
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AjoutConfForm;
