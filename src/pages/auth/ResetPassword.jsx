import { useState } from 'react';
import { AiOutlineLeft } from 'react-icons/ai';
import { FaEye, FaEyeSlash } from 'react-icons/fa6';
import { Link } from 'react-router-dom';

const ResetPassword = ({ onSubmit }) => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }
    if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }
    onSubmit(password); 
  };

  return (
    <div
      className="relative flex items-center bg-gray justify-center w-full h-screen bg-cover bg-center"
      style={{
        backgroundImage: `url('/ca2e.jpg')`,
        borderImage: "fill 0 linear-gradient(#0003, #000",
      }}
    >
      <form
        className="bg-white bg-opacity-90 w-full max-w-md p-5 rounded-lg shadow-md"
        onSubmit={handleSubmit}
      >
        <Link
          to="/verify-code"
          className="w-10 h-10 mb-5 rounded-full flex items-center justify-center bg-bg-shadow"
        >
          <AiOutlineLeft />
        </Link>
        <h2 className="text-2xl text-gray font-semibold text-center mb-6  flex justify-center mt-[-2vh]">
          Créer un Nouveau Mot de Passe
        </h2>
        <div className="mb-5 relative">
          <label className="block text-sm font-semibold text-black mb-2">
            Nouveau mot de passe
          </label>
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Entrez un nouveau mot de passe"
            className="w-full bg-transparent border border-gray rounded-lg px-3 py-2 text-sm outline-none focus:border-[#4fb1b8] transition-colors"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-9 text-gray-500 focus:outline-none"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
        <div className="mb-5 relative">
          <label className="block text-sm font-semibold text-black mb-2">
            Confirmer le mot de passe
          </label>
          <input
            type={showConfirmPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirmez le mot de passe"
            className="w-full border bg-transparent border-gray rounded-lg px-3 py-2 text-sm outline-none focus:border-[#4fb1b8] transition-colors"
            required
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-9 text-gray-500 focus:outline-none"
          >
            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
        {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
        <button className="w-full h-12 bg-[#0198a4] text-white rounded-lg text-sm font-medium hover:bg-[#4fb1b8] transition-colors">
          Enregistrer
        </button>
      </form>
    </div>
  );
};

export default ResetPassword;
