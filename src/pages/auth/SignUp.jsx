import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import AuthForm from "../../components/AuthForm";
import Notifications from "../../components/Notifications";
import VerifyCode from "./VerifyCode";
import ResetPassword from "./ResetPassword";

const SignUp = () => {
  const navigate = useNavigate();
  const defaultAvatar = "avatar.jpg";

  const [notification, setNotification] = useState({ message: "", type: "" });
  const [currentStep, setCurrentStep] = useState("signUp"); 
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  

  const handleSignUp = async ({ email, mdp, nom, prenom }) => {
    try {
      const response = await axios.post("http://localhost:8000/api/utilisateurs", {
        email,
        mdp,
        nom,
        prenom,
        profil: defaultAvatar,
      });

      console.log("Utilisateur enregistré avec succès", response.data);
      setNotification({
        message: "Un code a 6 chiffres été envoyé à votre adresse email.",
        type: "success",
      });
      setEmail(email);
      setCurrentStep("verifyOTP");
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Erreur lors de l'inscription !";
      console.error("Erreur lors de l'inscription", error.response?.data);
      setNotification({ message: errorMessage, type: "error" });
    }
  };

  const handleOTPVerification = async () => {
    try {
      const response = await axios.post("http://localhost:8000/api/utilisateurs/verify-otp", {
        email,
        otp,
      });

      console.log("code vérifié avec succès", response.data);
      setNotification({ message: "Compte vérifié avec succès !", type: "success" });
      setCurrentStep("resetPassword");
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Erreur lors de la vérification de l'OTP !";
      console.error("Erreur lors de la vérification de l'OTP", error.response?.data);
      setNotification({ message: errorMessage, type: "error" });
    }
  };

  const handlePasswordReset = async (password) => {
    try {
      const response = await axios.post("http://localhost:8000/api/utilisateurs/set-password", {
        email,
        password,
      });

      console.log("Mot de passe créé avec succès", response.data);
      setNotification({
        message: "Mot de passe créé avec succès !",
        type: "success",
      });

      setTimeout(() => {
        navigate("/login");
      }, 3000);
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Erreur lors de la création du mot de passe !";
      console.error("Erreur lors de la création du mot de passe", error.response?.data);
      setNotification({ message: errorMessage, type: "error" });
    }
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gray-100">
      {currentStep === "signUp" && <AuthForm onSubmit={handleSignUp} isSignUp={true} />}
      {currentStep === "verifyOTP" && (
        <VerifyCode
          onVerify={handleOTPVerification}
          otp={otp}
          setOtp={setOtp}
        />
      )}
      {currentStep === "resetPassword" && (
        <ResetPassword
          onSubmit={handlePasswordReset}
        />
      )}

      {notification.message && (
        <Notifications
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification({ message: "", type: "" })}
        />
      )}
    </div>
  );
};

export default SignUp;
