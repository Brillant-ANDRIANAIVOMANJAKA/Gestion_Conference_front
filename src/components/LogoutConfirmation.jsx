import React from 'react';

const LogoutConfirmation = ({ onConfirm, onCancel }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-20">

      <div className="fixed inset-0 bg-bg-shadow backdrop-blur-sm z-10" />

      <div
        className="bg-white dark:bg-dark-card rounded-lg shadow-lg p-4 z-20"
        style={{
          backdropFilter: "blur(5px)",
        }}
      >
        <h2 className="text-lg font-semibold dark:text-white text-gray">Confirmation de déconnexion</h2>
        <p className='dark:text-white text-gray'>Êtes-vous sûr de vouloir vous déconnecter ?</p>
        <div className="mt-4 flex justify-end">
          <button
            onClick={onConfirm}
            className="bg-red-custom text-white px-4 py-2 rounded-md hover:bg-red-700 mr-2"
          >
            Déconnexion
          </button>
          <button
            onClick={onCancel}
            className="bg-gray-custom text-white px-4 py-2 rounded-md hover:bg-gray-400 "
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoutConfirmation;
