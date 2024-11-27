import React, { useState, useRef, useEffect } from 'react';
import { FaMars, FaVenus } from 'react-icons/fa';
import { toast } from 'react-toastify';
import axios from 'axios';

const InscrireForm = ({ onClose, conferenceId , update}) => {
  const [filiere, setFiliere] = useState('');
  const [niveau, setNiveau] = useState('');
  const [sexe, setSexe] = useState('');
  const [status] = useState('EN COURS');
  const [filiereText, setFiliereText] = useState('');
  const [niveauText, setNiveauText] = useState('');  

  const filiereInputRef = useRef(null);
  const niveauInputRef = useRef(null); 

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    const userId = localStorage.getItem("userId");
  
    if (!userId) {
      toast.error("Utilisateur non connecté");
      return;
    }
  
    const formData = {
      filiere: filiere === 'Autre' ? filiereText : filiere,
      niveau: niveau === 'Autre' ? niveauText : niveau,
      sexe,
      status,
      id_utilisateur: userId,
      id_conference: conferenceId
    };
  
    try {
      const response = await axios.post('http://localhost:8000/api/participants/participants', formData, {
        headers: {
          'Content-Type': 'application/json', 
        },
      });
  
      console.log(response.data);  
      toast.success('Inscription réussie');
      update();
      onClose();
      
    } catch (error) {
      if (error.response) {
        console.error('Erreur :', error.response.data);
        toast.error('Erreur : ' + error.response.data.message);
      } else {
        console.error('Erreur lors de la soumission:', error.message);
        toast.error('Erreur lors de la soumission');
      }
    }
  };
  
  const handleCancelClick = () => {
    setFiliere('');
    setNiveau('');
    setSexe('');
    onClose();
  };

  useEffect(() => {
    if (filiere === 'Autre' && filiereInputRef.current) {
      filiereInputRef.current.focus();
    }
  }, [filiere]);

  useEffect(() => {
    if (niveau === 'Autre' && niveauInputRef.current) {
      niveauInputRef.current.focus();
    }
  }, [niveau]);

  return (
    <div className="flex items-center justify-center bg-gray-100">
      <div className="bg-white dark:bg-dark-card dark:text-white p-8 rounded-lg shadow-lg w-full max-w-md w-[70vw] mt-[-5vh]">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800 text-center">Formule d'inscription</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div >
            <label htmlFor="filiere" className="block text-sm font-medium text-gray-700 mb-1">
              Mention
            </label>
            {filiere === 'Autre' ? (
              <input
                ref={filiereInputRef} 
                type="text"
                id="filiere"
                value={filiereText}
                onChange={(e) => setFiliereText(e.target.value)}
                placeholder="Veuillez spécifier votre Mention"
                className="w-full h-12 dark:bg-dark-card p-2 border border-gray-custom rounded-lg focus:outline-none focus:border-blue-custom"
                required
              />
            ) : (
              <select
                id="filiere"
                value={filiere}
                onChange={(e) => setFiliere(e.target.value)}
                className="w-full h-[7.1vh] dark:bg-dark-card p-2  border border-gray-custom rounded-lg focus:outline-none focus:border-blue-custom"
                required
              >
                <option value="">Sélectionnez votre mention</option>
                <option value="Informatique">Informatique</option>
                <option value="Mathématiques">Mathématiques</option>
                <option value="Physique">Physique</option>
                <option value="Autre">Autre</option>
              </select>
            )}
          </div>

          <div>
            <label htmlFor="niveau" className="block text-sm font-medium text-gray-700 mb-1">
              Niveau d'études
            </label>
            {niveau === 'Autre' ? (
              <input
                ref={niveauInputRef} 
                type="text"
                id="niveau"
                value={niveauText}
                onChange={(e) => setNiveauText(e.target.value)}
                placeholder="Veuillez spécifier votre niveau"
                className="w-full dark:bg-dark-card h-12 p-2 border border-gray-custom rounded-lg focus:outline-none focus:border-blue-custom"
                required
              />
            ) : (
              <select
                id="niveau"
                value={niveau}
                onChange={(e) => setNiveau(e.target.value)}
                className="w-full h-[7.1vh] dark:bg-dark-card p-2 border border-gray-custom rounded-lg focus:outline-none focus:border-blue-custom"
                required
              >
                <option value="">Sélectionnez votre niveau d'étude</option>
                <option value="L1">L1</option>
                <option value="L2">L2</option>
                <option value="L3">L3</option>
                <option value="M1">M1</option>
                <option value="M2">M2</option>
                <option value="Doctorat">Doctorat</option>
                <option value="Autre">Autre</option>
              </select>
            )}
          </div>

          <div>
            <label htmlFor="sexe" className="block text-sm font-medium text-gray-700 mb-1">
              Sexe
            </label>
            <div className="flex justify-between bg-white p-1 rounded-lg text-gray">
              <button
                type="button"
                onClick={() => setSexe('Masculin')}
                className={`p-2 rounded-lg flex items-center justify-center w-1/2 ${sexe === 'Masculin' ? 'bg-blue-custom text-white' : 'bg-gray-300 text-gray-500'}`}
              >
                <FaMars /> &nbsp; Masculin
              </button>
              <button
                type="button"
                onClick={() => setSexe('Féminin')}
                className={`p-2 rounded-lg flex items-center justify-center w-1/2 ${sexe === 'Féminin' ? 'bg-bg-shadow text-blue-custom' : 'bg-gray-300 text-gray-500'}`}
              >
                <FaVenus /> &nbsp; Féminin
              </button>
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

export default InscrireForm;
