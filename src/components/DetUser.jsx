import React, { useContext, useState } from 'react';
import { AiOutlineEdit } from 'react-icons/ai';
import { UserContext } from './UserProvider';
import ModifUser from '../pages/Form/ModifUser';

const DetUser = () => {
  const {user} = useContext(UserContext);
  const [isEditing, setIsEditing] = useState(false); 

  const handleEdit = () => {
    setIsEditing(true); 
  };

  const handleClose = () => {
    setIsEditing(false); 
  };
  
  return (
    <div className="w-[22.8vw] h-[70vh] mt-[-2vh] flex flex-col items-center">
      <div className="w-[10vw] h-[20vh] rounded-full overflow-hidden border-4 border-white mb-10">
        <img src={user.profil} alt="Profile"  className="w-[10vw] h-[20vh] rounded-full" />
      </div>  
      <div className="flex flex-col justify-center items-center p-2 w-[22vw] h-[40vh] mt-5">
      
      <h2 className="text-xl text-white font-semibold mb-10 mt-[-6vh]">Informations de Profil</h2>

      <div className="w-full mb-4 ml-5">
        <p className="text-white">
          <strong>Nom :</strong> {user.nom}
        </p>
      </div>

      <div className="w-full mb-4 ml-5">
        <p className="text-white">
          <strong>Prénom :</strong> {user.prenom}
        </p>
      </div>

      <div className="w-full mb-4 ml-5">
        <p className="text-white">
          <strong>Email :</strong> {user.email}
        </p>
      </div>

      <button
        onClick={handleEdit}
        className="flex items-center mt-[8vh] bg-gray text-white px-6 py-2 rounded-lg mt-4 hover:bg-gray-hover"
      >
        <AiOutlineEdit/>&nbsp; Modifier le Profil
      </button>
      </div>

      <ModifUser isEditing={isEditing} handleClose={handleClose} />
    </div>
  );
};

export default DetUser;
