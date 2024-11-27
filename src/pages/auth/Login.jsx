import { useContext, useState } from 'react';
import { UserContext } from '../../components/UserProvider';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Notifications from '../../components/Notifications';
import Loading from "../../components/Loading";
import AuthForm from "../../components/AuthForm";

const Login = () => {
  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [notification, setNotification] = useState({ message: '', type: '' });

  const handleLogin = async ({ email, mdp }) => {
    setLoading(true);
    setErrors({});
    try {
      const response = await axios.post('http://localhost:8000/api/utilisateurs/login', { email, mdp });

      if (response.data.token) {
        const { id, role, token } = response.data;
        localStorage.setItem("userId", id);
        localStorage.setItem("userToken", token);

        const userResponse = await axios.get(`http://localhost:8000/api/utilisateurs/${id}`);
        const { nom, prenom, email, profil, status } = userResponse.data;
        setUser({ id, nom, prenom, email, profil, status, role, token });

        navigate(role === "administrateur" ? "/admin_dashboard" : role === "moderateur" ? "/moderateur_dashboard" : "/user_dashboard");
        setNotification({ message: 'Connexion réussie !', type: 'success' });
      }
    } catch (error) {
      const errorMsg = error.response?.data?.message || "Erreur lors de la connexion";
      if (errorMsg.includes("email")) {
        setErrors({ email: errorMsg });
      } else if (errorMsg.includes("mot de passe")) {
        setErrors({ mdp: errorMsg });
      } else {
        setNotification({ message: errorMsg, type: 'error' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gray-100">
      {loading ? <Loading /> : <AuthForm onSubmit={handleLogin} errors={errors} />}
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

export default Login;