import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CgDanger } from "react-icons/cg";

const ConfirmDelete = ({ isOpen, onConfirm, onCancel, ContenuName }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className="bg-white dark:bg-dark-card p-4 rounded-lg shadow-lg text-center p-5"
          >
            <h2 className="text-lg text-gray dark:text-white font-semibold mb-6">
              Confirmer la suppression
            </h2>
            <p className="text-gray dark:text-white mb-4 flex items-center">
              <CgDanger className="text-2xl text-red-custom" />
              &nbsp; Êtes-vous sûr de vouloir supprimer {ContenuName} ?
            </p>
            <motion.div
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex justify-end space-x-4 mt-8"
            >
              <button
                onClick={onCancel}
                className="bg-gray-custom px-4 py-2 bg-gray-300 text-white rounded-lg"
              >
                Annuler
              </button>
              <button
                onClick={onConfirm}
                className="px-4 py-2 bg-red-custom text-white rounded-lg"
              >
                Oui, Supprimer
              </button>
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ConfirmDelete;
