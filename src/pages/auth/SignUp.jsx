import AuthForm from "../../components/AuthForm";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import { useState } from 'react';
import Notifications from '../../components/Notifications';

const SignUp = () => {
  const navigate = useNavigate();
  const defaultAvatar = "avatar.jpg";
  
  const [notification, setNotification] = useState({ message: '', type: '' });

  const handleSignUp = async ({ email, mdp, nom, prenom }) => {
    try {
      const response = await axios.post('http://localhost:8000/api/utilisateurs', {
        email,
        mdp,
        nom,
        prenom,
        profil: defaultAvatar
      });

      console.log("Utilisateur enregistré avec succès", response.data);

      setNotification({ message: 'Utilisateur créé avec succès !', type: 'success' });

      setTimeout(() => {
        navigate('/login');
      }, 3000);
      
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Erreur lors de l'inscription !";
      console.error("Erreur lors de l'inscription", error.response.data);

      setNotification({ message: errorMessage, type: 'error' });
    }
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gray-100">
      <AuthForm onSubmit={handleSignUp} isSignUp={true} />
      
      {notification.message && (
        <Notifications
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification({ message: '', type: '' })}
        />
      )}
    </div>
  );
};

export default SignUp;