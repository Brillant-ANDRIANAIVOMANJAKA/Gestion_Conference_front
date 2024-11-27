import React, { useState, useContext, useEffect, useRef } from 'react';
import { AiOutlineEdit } from 'react-icons/ai';
import { UserContext } from '../../components/UserProvider';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const VoirProfil = ({ isVoirProfilOpen, handleCloseVoirProfil }) => {
  const { user, setUser } = useContext(UserContext);

  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [profileImage, setProfileImage] = useState('');

  const [isEditing, setIsEditing] = useState(false);

  const nomInputRef = useRef(null);

  useEffect(() => {
    if (user) {
      setNom(user?.nom || '');
      setPrenom(user?.prenom || '');
      setEmail(user?.email || '');
      setProfileImage(user?.profil || '');
    }
  }, [user]);

  useEffect(() => {
    if (isEditing && nomInputRef.current) {
      nomInputRef.current.focus();
    }
  }, [isEditing]);

  const handleSave = async () => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      toast.error("L'ID utilisateur est manquant dans le stockage local.");
      return;
    }

    const formData = {
      nom,
      prenom,
      email,
      profil: profileImage,
    };

    try {
      const response = await axios.put(`http://localhost:8000/api/utilisateurs/${userId}`, formData);
      setUser({
        ...user,
        nom,
        prenom,
        email,
        profil: profileImage,
      });

      handleCloseVoirProfil();
      toast.success("Profil mis à jour avec succès !");
      console.log("Réponse de l'API :", response.data);
      setIsEditing(false);
    } catch (error) {
      console.error("Erreur lors de la mise à jour du profil :", error);
      toast.error("Erreur lors de la mise à jour du profil !");
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setNom(user?.nom || '');
    setPrenom(user?.prenom || '');
    setEmail(user?.email || '');
  };

  return (
    <>
      {isVoirProfilOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm z-40" onClick={handleCloseVoirProfil}></div>
      )}

      <div
        className={`fixed left-1/2 transform -translate-x-1/2 bg-white text-black rounded-lg shadow-lg p-6
          w-[30vw] h-[70vh] z-50 dark:bg-dark-card transition-all duration-500
          ${isVoirProfilOpen ? 'top-1/2 -translate-y-1/2' : 'top-[120vh]'}`}
      >
        <h2 className="text-xl text-gray mb-4 dark:text-white text-center mb-2">Détails Profil</h2>

        <div className="relative w-[8vw] h-[16vh] mx-auto mb-10 mt-10">
          <img src={profileImage} alt="Profile" className="w-full h-full rounded-full border-2 border-gray dark:border-gray" />
          {isEditing && (
            <label htmlFor="profile-image" className="absolute bottom-0 right-0 bg-blue-custom rounded-full p-1 cursor-pointer">
              <AiOutlineEdit className="text-white" />
            </label>
          )}
          {isEditing && (
            <input
              id="profile-image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          )}
        </div>

        <div className="mb-4 flex items-center">
          <label className="block text-gray dark:text-white">Nom :</label>
          <input
            type="text"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            disabled={!isEditing}
            ref={nomInputRef}
            className={`w-[23vw] dark:bg-dark-card bg-transparent p-2 border border-none rounded-lg focus:outline-none focus:border-blue-custom dark:text-white ${!isEditing ? 'bg-gray-100' : ''}`}
          />
        </div>

        <div className="mb-4 flex items-center">
          <label className="block text-gray dark:text-white">Prénom :</label>
          <input
            type="text"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
            disabled={!isEditing}
            className={`w-[22vw] dark:bg-dark-card bg-transparent p-2 border border-none rounded-lg focus:outline-none focus:border-blue-custom dark:text-white ${!isEditing ? 'bg-gray-100' : ''}`}
          />
        </div>

        <div className="mb-4 flex items-center">
          <label className="block text-gray dark:text-white">Email :</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={!isEditing}
            className={`w-[23vw] dark:bg-dark-card p-2 bg-transparent border border-none rounded-lg focus:outline-none focus:border-blue-custom dark:text-white ${!isEditing ? 'bg-gray-100' : ''}`}
          />
        </div>

        <div className="flex justify-end pt-4">
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                className="bg-blue-custom text-white px-4 py-2 rounded-lg hover:bg-vert-custom-hover"
              >
                Enregistrer
              </button>
              <button
                onClick={handleCancel}
                className="ml-2 bg-gray text-white px-4 py-2 rounded-lg hover:bg-gray-hover"
              >
                Annuler
              </button>
            </>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-custom text-white px-4 py-2 rounded-lg hover:bg-vert-custom-hover"
            >
              Modifier
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default VoirProfil;