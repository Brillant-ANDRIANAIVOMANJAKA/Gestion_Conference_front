import React, { useState, useContext, useEffect } from 'react';
import { AiOutlineEdit } from 'react-icons/ai';
import { UserContext } from '../../components/UserProvider';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ModifUser = ({ isEditing, handleClose }) => {
  const { user, setUser } = useContext(UserContext); 
  
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [profileImage, setProfileImage] = useState('');

  useEffect(() => {
    if (user) {
      setNom(user?.nom || ''); 
      setPrenom(user?.prenom || '');
      setEmail(user?.email || '');
      setProfileImage(user?.profil || ''); 
    }
  }, [user]);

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

      toast.success("Profil mis à jour avec succès !");
      console.log("Réponse de l'API :", response.data);
      handleClose();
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

  return (
    <>
      <ToastContainer />
      {isEditing && (
        <div className="fixed inset-0 bg-bg-shadow backdrop-blur-sm z-40" onClick={handleClose}></div>
      )}

      <div
        className={`fixed left-1/2 transform -translate-x-1/2 bg-white text-black rounded-lg shadow-lg p-6
          w-[30vw] h-[73vh] z-50 dark:bg-dark-card transition-all duration-500
          ${isEditing ? 'top-1/2 -translate-y-1/2' : 'top-[120vh]'}`}
      >
        <h2 className="text-xl text-gray mb-4 dark:text-white">Modifier le Profil</h2>

        <div className="relative w-[8vw] h-[16vh] mx-auto mb-4">
          <img src={profileImage} alt="Profile" className="w-full h-full rounded-full border-2 border-gray dark:border-gray" />
          <label htmlFor="profile-image" className="absolute bottom-0 right-0 bg-blue-custom rounded-full p-1 cursor-pointer">
            <AiOutlineEdit className="text-white" />
          </label>
          <input
            id="profile-image"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray dark:text-white">Nom :</label>
          <input
            type="text"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            className="w-full dark:bg-dark-card p-2 border border-gray-custom rounded-lg focus:outline-none focus:border-blue-custom dark:text-white"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray dark:text-white">Prénom :</label>
          <input
            type="text"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
            className="w-full dark:bg-dark-card p-2 border border-gray-custom rounded-lg focus:outline-none focus:border-blue-custom dark:text-white"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray dark:text-white">Email :</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full dark:bg-dark-card p-2 border border-gray-custom rounded-lg focus:outline-none focus:border-blue-custom dark:text-white"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={handleSave}
            className="bg-blue-custom text-white px-4 py-2 rounded-lg hover:bg-vert-custom-hover"
          >
            Modifier
          </button>
          <button
            onClick={handleClose}
            className="ml-2 bg-gray text-white px-4 py-2 rounded-lg hover:bg-gray-hover"
          >
            Annuler
          </button>
        </div>
      </div>
    </>
  );
};

export default ModifUser;
