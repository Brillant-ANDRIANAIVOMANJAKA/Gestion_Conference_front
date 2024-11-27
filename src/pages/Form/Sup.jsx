import React from "react";
import { CgDanger } from "react-icons/cg";

const ConfirmDelete = ({ isOpen, onConfirm, onCancel, ContenuName }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-dark-card p-4 rounded-lg shadow-lg text-center p-5">
        <h2 className="text-lg text-gray dark:text-white font-semibold mb-2">Confirmer la suppression</h2>
        <p className="text-gray dark:text-white mb-4 flex items-center"><CgDanger className="text-2xl text-red-custom"/>&nbsp; Êtes-vous sûr de vouloir supprimer {ContenuName} ?</p>
        <div className="flex justify-end space-x-4 mt-10">
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-red-500 text-white rounded-lg"
          >
            Oui, Supprimer
          </button>
          <button
            onClick={onCancel}
            className="bg-gray-custom px-4 py-2 bg-gray-300 text-white rounded-lg"
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDelete;
