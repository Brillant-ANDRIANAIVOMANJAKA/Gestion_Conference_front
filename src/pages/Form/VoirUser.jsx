import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaEdit } from 'react-icons/fa';
import { notification } from 'antd';
import { AiOutlineMail, AiOutlineStar, AiOutlineUser } from 'react-icons/ai';

const VoirUser = ({ isVoir, handleClose, user, updateUserList }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [showEditSection, setShowEditSection] = useState(false);
  const [selectedRole, setSelectedRole] = useState(user?.role || '');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setSelectedRole(user?.role || '');
  }, [user]);

  if (!user) return null;

  const handleSaveRole = async () => {
    if (selectedRole && selectedRole !== user.role) {
      setIsLoading(true);
      try {
        const formData = { role: selectedRole };
        const response = await axios.put(`http://localhost:8000/api/utilisateurs/${user._id}`, formData);
  
        if (response.status === 200) {
          notification.success({
            message: 'Succès',
            description: 'Role mis à jour avec succès.',
            placement: 'topRight',
          });
          updateUserList(response.data);
          closePopup();
        } else {
          notification.error({
            message: 'Erreur',
            description: 'Erreur lors de la mise à jour du role.',
            placement: 'topRight',
          });
        }
      } catch (error) {
        console.error('Erreur API:', error);
        notification.error({
          message: 'Erreur',
          description: 'Erreur lors de la mise à jour du role.',
          placement: 'topRight',
        });
      } finally {
        setIsLoading(false);
      }
    }
    setIsEditing(false);
    setShowEditSection(false);
  };         

  const handleEditClick = () => {
    setIsEditing(true);
    setTimeout(() => {
      setShowEditSection(true);
    }, 300);
  };

  const closePopup = () => {
    setIsEditing(false);
    setShowEditSection(false);
    handleClose();
  };

  const closeEditSection = () => {
    setIsEditing(false);
    setShowEditSection(false);
  };

  return (
    <>
      {isVoir && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm z-40"
          onClick={closePopup}
        ></div>
      )}

      <div
        className={`fixed left-1/2 transform -translate-x-1/2 bg-white dark:bg-dark-card text-gray-800 dark:text-white rounded-lg shadow-lg p-6
          w-[90vw] sm:w-[55vw] lg:w-[35vw] ${isEditing ? 'h-[82vh]' : 'h-[55vh]'} z-50 transition-all duration-500
          ${isVoir ? 'top-1/2 -translate-y-1/2' : 'top-[120vh]'}`}
      >
        <h2 className="text-2xl text-blue-custom font-semibold mb-4 text-center">Détails de l'utilisateur</h2>

        <div className="flex items-center justify-center mb-6">
          <div className="w-24 h-24 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
            <img
              src={user.profil || '/default-avatar.png'}
              alt="Profil"
              className="object-cover w-full h-full"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className='flex text-[#669699] items-center'>
          <AiOutlineUser className='text-gray'/>&nbsp;&nbsp;
            <p className="text-lg text-[#669699] ">
              <span className="font-semibold text-gray">Nom :</span> {user.nom}
            </p>
          </div>
          <div className='flex text-[#669699] items-center'>
          <AiOutlineUser className='text-gray'/>&nbsp;&nbsp;
            <p className="text-lg text-[#669699] ">
              <span className="font-semibold text-gray">Prénom :</span> {user.prenom}
            </p>
          </div>
          <div className='flex text-[#669699] items-center'>
            <AiOutlineMail className='text-gray'/>&nbsp;&nbsp;
            <p className="text-lg ">
              <span className="font-semibold text-gray">Email :</span> {user.email}
            </p>
          </div>

          <div className="flex text-lg items-center text-[#669699]  mb-4">
            <AiOutlineStar className='text-gray'/>&nbsp;&nbsp;
            <p className="text-lg font-semibold text-gray">Role :</p>
            <span className="ml-2">{user.role}</span>
            <button
              onClick={handleEditClick}
              className="ml-3 text-blue-custom hover:text-vert-custom-hover"
            >
              <FaEdit />
            </button>
          </div>

          {showEditSection && (
            <div className="mt-4 pt-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <h3 className="text-xl  mb-2 text-gray">Nouveau role :</h3>
              <select
                className="w-full dark:bg-dark-card p-3 border text-[#669699]  dark:border-blue-custom-300 border-bg-shadow rounded-lg focus:outline-none focus:border-blue-custom"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
              >
                <option value="utilisateur">Utilisateur</option>
                <option value="moderateur">Modérateur</option>
                <option value="administrateur">Administrateur</option>
              </select>

              <div className="flex justify-end mt-4 space-x-4">
                <button
                  onClick={closeEditSection}
                  className="px-4 py-2 bg-gray-custom hover:bg-gray-hover text-white rounded-lg"
                >
                  Annuler
                </button>
                <button
                  onClick={handleSaveRole}
                  className="px-4 py-2 bg-blue-custom hover:bg-vert-custom-hover text-white rounded-lg"
                  disabled={isLoading}
                >
                  {isLoading ? 'Enregistrer' : 'Enregistrer'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default VoirUser;