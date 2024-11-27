import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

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
      formData.append('titre', titre);
      formData.append('description', description);
      formData.append('startDate', startDate);
      formData.append('endDate', endDate);
      formData.append('creePar', userId);
      formData.append('status', 'EN COURS');
      if (image) formData.append('image', image);

      const response = await axios.post('http://localhost:8000/api/conferences/conferences', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setTitre('');
      setDescription('');
      setStartDate('');
      setEndDate('');
      setImage(null);
      setImagePreview(null);

      toast.success('Ajout conference avec succès!');
      onConferenceAdded();
      onClose();

    } catch (error) {
      if (error.response) {
        toast.error(`Erreur serveur : ${error.response.data.message || 'Erreur inconnue'}`);
      } else if (error.request) {
        toast.error("Aucune réponse du serveur, vérifiez la connexion");
      } else {
        toast.error(`Erreur : ${error.message}`);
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
      <div className="bg-white dark:bg-dark-card dark:text-white p-8 rounded-lg shadow-lg w-full max-w-md w-[70vw] mt-[-5vh]">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800 text-center">Ajouter une Conférence</h2>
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
              className="w-full dark:bg-dark-card p-3 border border-gray-custom rounded-lg focus:outline-none focus:border-blue-custom"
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
              className="w-full dark:bg-dark-card p-3 border border-gray-custom rounded-lg focus:outline-none focus:border-blue-custom"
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
              className="w-full p-3 border border-gray-custom rounded-lg focus:outline-none focus:border-blue-custom"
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
                className="dark:bg-dark-card w-[13vw] p-3 border border-gray-custom rounded-lg focus:outline-none focus:border-blue-custom"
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
                className="w-[13vw] p-3 dark:bg-dark-card border border-gray-custom rounded-lg focus:outline-none focus:border-blue-custom"
                min={startDate}
                required
              />
            </div>
          </div>

          <div className="flex w-[20vw] ml-[7.2vw] pt-[2vh]">
            <button
              type="submit"
              className="w-full p-2 bg-blue-custom text-white rounded-lg hover:bg-vert-custom-hover focus:outline-none focus:ring focus:ring-blue-300"
            >
              Ajouter
            </button>
            &nbsp;&nbsp;&nbsp;
            <button
              type="button"
              onClick={handleCancelClick}
              className="w-full p-2 bg-gray-custom text-white hover:bg-gray-hover rounded-lg focus:outline-none focus:ring focus:ring-gray-300"
            >
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AjoutConfForm;
