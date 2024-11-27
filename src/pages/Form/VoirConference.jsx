import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaLocationDot } from 'react-icons/fa6';

const VoirConf = ({ conferenceId }) => {
  if (!conferenceId) return null; 
  const [titre, setTitre] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const [existingImage, setExistingImage] = useState(null);

  useEffect(() => {
    const fetchConferenceDetails = async () => {
      if (!conferenceId) return null;

      try {
        const response = await axios.get(`http://localhost:8000/api/conferences/conferences/${conferenceId}`);
        const conference = response.data;
        setTitre(conference.titre);
        setDescription(conference.description);
        setStartDate(conference.startDate);
        setEndDate(conference.endDate);
        setExistingImage(conference.image);
        setImagePreview(`http://localhost:8000/${conference.image}`);
      } catch (error) {
        console.error("Erreur lors de la récupération des détails de la conférence", error);
        toast.error("Erreur lors de la récupération des données");
      }
    };

    fetchConferenceDetails();
  }, [conferenceId]);

  const formatDate = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const options = { day: "2-digit", month: "long" };
    const startFormatted = start.toLocaleDateString("fr-FR", options);
    const endFormatted = end.toLocaleDateString("fr-FR", options);
    const year = end.getFullYear();
    return `Du ${startFormatted} - ${endFormatted} ${year}`;
  };

  return (
    <div className="flex items-center justify-center bg-gray-100">
      <div className="bg-white dark:bg-dark-card dark:text-white p-8 rounded-lg shadow-lg w-full max-w-md w-[80vw] mt-[-5vh]">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800 text-center">Détails de la Conférence</h2>

        {imagePreview && (
          <div className="relative mb-6">
            <img
              src={imagePreview}
              alt="Image de la conférence"
              className="w-full h-[200px] object-cover rounded-lg mb-4"
            />
          </div>
        )}

        <div className="space-y-5">
          <p className="text-sm text-blue-custom text-xl">
            <strong>{titre}</strong> 
          </p>

          <p className="text-sm text-gray-700">
           {description}
          </p>

          <p className="mt-2 text-xs font-bold text-gray">
            {startDate && endDate && formatDate(startDate, endDate)}
          </p>

          <p className="flex mt-2 text-xs font-bold text-black dark:text-white">
            <FaLocationDot className="text-blue-custom" />
            &nbsp;&nbsp; Lieu : CA2E Andrainjato, Fianarantsoa
          </p>
        </div>
      </div>
    </div>
  );
};

export default VoirConf;
