import { useState } from "react";
import {
  AiOutlineMail,
  AiOutlineLock,
  AiOutlineUser,
  AiOutlineEye,
  AiOutlineEyeInvisible,
} from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const AuthForm = ({ isSignUp = false, onSubmit, errors = {} }) => {
  const [email, setEmail] = useState("");
  const [mdp, setMdp] = useState("");
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ email, mdp, nom, prenom });
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div
      className="relative flex items-center justify-center w-full h-screen bg-cover bg-center sm:bg-none md:bg-[url('/ca2e.jpg')]"
      style={{
        borderImage: "fill 0 linear-gradient(#0003, #000)",
      }}
    >
      <div
        className="flex flex-col hidden md:flex"
        style={{ height: "200px", width: "40vw", marginLeft: "50px" }}
      >
        <h1 style={{ fontSize: "40px", color: "#4FB1B8" }}>
          {isSignUp ? "INSCRIVEZ-VOUS" : "BIENVENUE"}
        </h1>
        <p style={{ fontSize: "18px", color: "#D9D8D7" }}>
          {isSignUp
            ? "Veuillez créer un compte pour profiter de nos services"
            : "Nous sommes ravis de vous accueillir sur notre plateforme. Connectez-vous pour accéder à votre compte et profiter de nos services."}
        </p>
      </div>
      <div
        className="bg-white bg-opacity-90 p-10 shadow-md w-full log_mob "
        style={{ width: "40vw", marginLeft: "225px", height: "100vh" }}
      >
        <img
          style={{
            width: "12vw",
            textAlign: "center",
            marginBottom: "-70px",
            marginLeft: "12vw",
          }}
          src="meet_logo.png"
          alt=""
        />

        <div className="bg-opacity-90 p-10 rounded-lg w-full mt-20">
          {isSignUp && (
            <div className="mb-5">
              <label className="block text-sm font-semibold text-black">
                Nom
              </label>
              <div className="mb-5  flex items-center border border-gray-custom rounded-lg px-3 py-2 focus-within:border-[#4fb1b8] transition-colors">
                <AiOutlineUser size={20} className="text-gray-custom" />
                <input
                  type="text"
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  placeholder="Entrez votre nom"
                  className="ml-2 w-full border-none outline-none text-sm bg-transparent"
                  required={isSignUp}
                />
              </div>
              <label className="block text-sm font-semibold text-black">
                Prenom
              </label>
              <div className="flex items-center border border-gray-custom rounded-lg px-3 py-2 focus-within:border-[#4fb1b8] transition-colors">
                <AiOutlineUser size={20} className="text-gray-custom" />
                <input
                  type="text"
                  value={prenom}
                  onChange={(e) => setPrenom(e.target.value)}
                  placeholder="Entrez votre prenom"
                  className="ml-2 w-full border-none outline-none text-sm bg-transparent"
                  required={isSignUp}
                />
              </div>
            </div>
          )}

          <div className="mb-5">
            <label className="block text-sm font-semibold text-black ">
              Email
            </label>
            <div className="flex items-center border border-gray rounded-lg px-3 py-2 focus-within:border-[#4fb1b8] transition-colors">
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
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>
          {!isSignUp && (
            <div className="mb-5">
              <label className="block text-sm font-semibold text-black">
                Mot de passe
              </label>
              <div className="flex items-center border border-gray rounded-lg px-3 py-2 focus-within:border-[#4fb1b8] transition-colors">
                <AiOutlineLock size={20} className="text-gray-600" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={mdp}
                  onChange={(e) => setMdp(e.target.value)}
                  placeholder="Entrez votre mot de passe"
                  className="ml-2 w-full border-none outline-none text-sm bg-transparent"
                  required
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="ml-2"
                >
                  {showPassword ? (
                    <AiOutlineEyeInvisible
                      size={20}
                      className="text-gray-600"
                    />
                  ) : (
                    <AiOutlineEye size={20} className="text-gray-600" />
                  )}
                </button>
              </div>
              {errors.mdp && (
                <p className="text-red-500 text-xs mt-1">{errors.mdp}</p>
              )}
            </div>
          )}
          {!isSignUp && (
            <>
              <button
                onClick={handleSubmit}
                className="w-full h-12 bg-[#0198a4] text-white rounded-lg text-sm font-medium hover:bg-[#4fb1b8] transition-colors"
              >
                {isSignUp ? "S'inscrire" : "Se connecter"}
              </button>
              <div
                className=" flex justify-between items-center w-full max-w-md mb-5"
                style={{ width: "100%", marginTop: "20px" }}
              >
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-gray-600"
                    checked={rememberMe}
                    onChange={() => setRememberMe(!rememberMe)}
                  />
                  <label className="ml-2 text-black text-sm">
                    Se souvenir de moi
                  </label>
                </div>
                <span
                  className="text-sm text-blue-custom cursor-pointer"
                  onClick={() => navigate("/forgot-password")}
                >
                  Mot de passe oublié ?
                </span>
              </div>

              <p className="signup-text text-sm flex justify-center mt-3">
                Vous n'avez pas de compte?
                <span
                  className="signup-link text-[#0198a4] cursor-pointer ml-1"
                  onClick={() => navigate("/signup")}
                >
                  S'inscrire
                </span>
              </p>

              {/* <p className="separator text-sm flex justify-center mt-3">Ou</p> */}

              {/* <div className="oauth-buttons mt-3 flex justify-center gap-4">
                <button 
                className="oauth-button google-button flex items-center justify-center border border-gray-300 rounded-lg px-4 py-2">
                  <FcGoogle size={24} />
                  <span className="ml-2 text-sm font-medium">Google</span>
                </button>

                <button className="oauth-button apple-button flex items-center justify-center border border-gray-300 rounded-lg px-4 py-2">
                  <FaApple size={24} />
                  <span className="ml-2 text-sm font-medium">Apple</span>
                </button>
              </div> */}
            </>
          )}

          {isSignUp && (
            <p className="text-sm" style={{ marginTop: "-20px" }}>
              <button
                onClick={handleSubmit}
                className="w-full h-12 bg-[#0198a4] text-white rounded-lg text-sm font-medium hover:bg-[#4fb1b8] transition-colors mt-5"
              >
                {isSignUp ? "S'inscrire" : "Se connecter"}
              </button>
              <p style={{ marginTop: "20px" }}>
                Vous avez déjà un compte?
                <span
                  className="text-[#0198a4] cursor-pointer ml-1"
                  onClick={() => navigate("/login")}
                >
                  Se connecter
                </span>
              </p>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
