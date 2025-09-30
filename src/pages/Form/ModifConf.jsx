import React, { useState, useEffect } from "react";
import axios from "axios";
import { notification } from "antd";

const ModifConf = ({ conferenceId, onClose, onConferenceUpdated }) => {
  const [titre, setTitre] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [existingImage, setExistingImage] = useState(null);

  useEffect(() => {
    const fetchConferenceDetails = async () => {
      if (!conferenceId) return;

      try {
        const response = await axios.get(
          `http://localhost:8000/api/conferences/conferences/${conferenceId}`
        );
        const conference = response.data;
        setTitre(conference.titre);
        setDescription(conference.description);
        setStartDate(conference.startDate.substring(0, 16));
        setEndDate(conference.endDate.substring(0, 16));
        setExistingImage(conference.image);
        setImagePreview(`http://localhost:8000/${conference.image}`);
      } catch (error) {
        console.error(
          "Erreur lors de la récupération des détails de la conférence",
          error
        );
        notification.error({
          message: "Erreur",
          description: "Erreur lors de la récupération des données",
          placement: "topRight",
        });
      }
    };

    fetchConferenceDetails();
  }, [conferenceId]);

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

      if (image) {
        formData.append("image", image);
      } else {
        formData.append("existingImage", existingImage);
      }

      await axios.put(
        `http://localhost:8000/api/conferences/conferences/${conferenceId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      notification.success({
        message: "Success!",
        description: "Conférence mise à jour avec succès !",
        placement: "topRight",
      });
      onConferenceUpdated();
      onClose();
    } catch (error) {
      console.error("Erreur lors de la mise à jour de la conférence", error);
      notification.error({
        message: "Erreur",
        description: "Erreur lors de la mise à jour",
        placement: "topRight",
      });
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
      <div className="bg-white dark:bg-dark-card dark:text-white p-8 rounded-lg shadow-lg w-[80vw] h-[90vh] mt-[-5vh] ">
        <h2 className="text-2xl flex font-semibold mb-6 text-blue-custom text-center">
          Modifier une conférence
        </h2>
        <div className="flex">
          <div className=" w-[35vw]">
            {imagePreview && (
              <div className="relative ">
                <img
                  src={imagePreview}
                  alt="Image de la conférence"
                  className="w-full h-[62vh] object-cover rounded-lg"
                />
              </div>
            )}
            <div className="mt-4">
              <label
                htmlFor="image"
                className="block text-sm font-medium text-gray mb-1"
              >
                Modifier l'image
              </label>
              <input
                type="file"
                id="image"
                onChange={handleImageChange}
                accept="image/*"
                className="w-full text-gray-700 text-[#669699]"
              />
            </div>
          </div>
          <div className=" ml-5 w-[38vw]">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="titre"
                  className="block text-sm font-medium text-gray ml-1 mb-1"
                >
                  Titre de la conférence
                </label>
                <input
                  type="text"
                  id="titre"
                  value={titre}
                  onChange={(e) => setTitre(e.target.value)}
                  className="w-full dark:bg-dark-card p-3 border text-[#669699]  dark:border-blue-custom-300 border-bg-shadow rounded-lg focus:outline-none focus:border-blue-custom"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray ml-1 mb-1"
                >
                  Description
                </label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full dark:bg-dark-card p-3 h-[30vh] border text-[#669699]  dark:border-blue-custom-300 border-bg-shadow rounded-lg focus:outline-none focus:border-blue-custom"
                  rows="4"
                  required
                />
              </div>

              <div className="flex justify-between">
                <div>
                  <label
                    htmlFor="startDate"
                    className="block text-sm font-medium ml-1 text-gray mb-1"
                  >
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
                  <label
                    htmlFor="endDate"
                    className="block text-sm font-medium text-gray mb-1 ml-1"
                  >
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

              <div className="flex w-[20vw] ml-[7.2vw] pt-[2vh] float-right">
                <button
                  type="button"
                  onClick={handleCancelClick}
                  className="w-full p-2 bg-gray-custom text-white hover:bg-gray-hover rounded-lg focus:outline-none focus:ring focus:ring-gray-300"
                >
                  Annuler
                </button>
                &nbsp;&nbsp;&nbsp;
                <button
                  type="submit"
                  className="w-full p-2 bg-blue-custom text-white rounded-lg hover:bg-vert-custom-hover focus:outline-none focus:ring focus:ring-blue-300"
                >
                  Modifier
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModifConf;
