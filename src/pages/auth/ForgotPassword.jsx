import { useState } from "react";
import { AiOutlineLeft, AiOutlineLoading, AiOutlineMail } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import VerifyCode from "./VerifyCode";
import ResetPassword from "./ResetPassword";
import Notifications from "../../components/Notifications";

const ForgotPassword = () => {
  const [currentStep, setCurrentStep] = useState("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [notification, setNotification] = useState({ message: "", type: "" });
  const navigate = useNavigate(); 
  const [loading, setLoading] = useState(false);

  const handleSendOTP = async () => {
    setLoading(true); 
    try {
      const response = await axios.get("http://localhost:8000/api/utilisateurs");
      const utilisateurs = response.data;

      const utilisateur = utilisateurs.find((user) => user.email === email);

      if (utilisateur) {
        await axios.post("http://localhost:8000/api/utilisateurs/send-otp", { email });
        setNotification({ message: "Code à 6 chiffres envoyé à votre email !", type: "success" });
        setCurrentStep("verifyOTP");
      } else {
        setNotification({ message: "Email non trouvé !", type: "error" });
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Erreur lors de l'envoi de l'OTP.";
      setNotification({ message: errorMessage, type: "error" });
    }
  };

  const handleOTPVerification = async () => {
    try {
      await axios.post("http://localhost:8000/api/utilisateurs/verify-otp", { email, otp });
      setNotification({ message: "code vérifié avec succès !", type: "success" });
      setCurrentStep("resetPassword");
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Erreur lors de la vérification de l'OTP.";
      setNotification({ message: errorMessage, type: "error" });
    }
  };

  const handlePasswordReset = async (password) => {
    try {
      await axios.post("http://localhost:8000/api/utilisateurs/set-password", { email, password });
      setNotification({ message: "Mot de passe mis à jour avec succès !", type: "success" });
      setTimeout(() => {
        navigate("/login");
      }, 3000);
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Erreur lors de la mise à jour du mot de passe.";
      setNotification({ message: errorMessage, type: "error" });
    }
    finally {
      setLoading(false); 
    }
  };

  return (
    <div
      className="relative flex items-center bg-gray justify-center w-full h-screen bg-cover bg-center"
      style={{ backgroundImage: `url('/ca2e.jpg')`, borderImage: "fill 0 linear-gradient(#0003, #000" }}
    >
      <div className="forg bg-opacity-90 w-full max-w-md p-5 bg-white rounded-lg shadow-md">
        {currentStep === "email" && (
          <div>
            <Link to="/Login" className="w-10 h-10 mb-[2vh] rounded-full flex items-center justify-center bg-bg-shadow">
              <AiOutlineLeft />
            </Link>
            <h2 className="text-2xl text-gray font-semibold text-center mb-6">Mot de passe oublié</h2>
            <div className="mb-5">
              <label className="block text-sm font-semibold text-black mb-2">Email</label>
              <div className="flex items-center border border-gray rounded-lg px-3 py-2">
                <AiOutlineMail size={20} className="text-gray-600" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Entrez votre email"
                  className="ml-2 w-full border-none outline-none text-sm bg-transparent"
                  required
                />
              </div>
            </div>
            <button
              onClick={handleSendOTP}
              className="w-full flex items-center justify-center h-12 bg-[#0198a4] text-white rounded-lg text-sm font-medium hover:bg-[#4fb1b8] transition-colors"
              disabled={loading}
            >
              {loading ? (
                <AiOutlineLoading className="animate-spin" size={20} />
              ) : (
                "Envoyer l'OTP"
              )}
            </button>
          </div>
        )}
        <div className="relative bg-gray w-[100vw] ml-[-35.5vw]">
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
        </div>

        {notification.message && (
          <Notifications
            message={notification.message}
            type={notification.type}
            onClose={() => setNotification({ message: "", type: "" })}
          />
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
