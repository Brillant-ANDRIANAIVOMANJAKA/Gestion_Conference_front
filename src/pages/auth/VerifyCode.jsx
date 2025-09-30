import { useState, useRef } from "react";
import { AiOutlineLeft } from "react-icons/ai";

const VerifyCode = ({ onVerify, onResend, otp, setOtp }) => {
  const [error, setError] = useState("");
  const inputsRef = useRef([]);

  const handleChange = (value, index) => {
    if (isNaN(value)) return;
    const newOtp = otp.split('');
    newOtp[index] = value;
    setOtp(newOtp.join(''));

    if (value !== "" && index < 5) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (otp.length === 6) {
      onVerify();
    } else {
      setError("Veuillez entrer un code OTP valide.");
    }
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
        <button 
          type="button"
          to="/forgot-password"
          className="w-10 h-10 mb-5 rounded-full flex items-center justify-center bg-bg-shadow"
        >
          <AiOutlineLeft />
        </button>
        <h2 className="text-2xl text-gray font-semibold text-center mb-6">
          Vérification du Code
        </h2>
        <div className="mb-5">
          <label className="block text-sm font-semibold text-black mb-2">
            Entrez le code à 6 chiffres dans votre e-mail
          </label>
          <div className="flex justify-between">
            {Array.from({ length: 6 }).map((_, index) => (
              <input
                key={index}
                ref={(el) => (inputsRef.current[index] = el)}
                type="text"
                maxLength="1"
                value={otp[index] || ""}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="w-12 h-12 text-center border bg-transparent border-gray rounded-lg text-lg outline-none focus:border-[#4fb1b8] transition-colors"
              />
            ))}
          </div>
          {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        </div>
        <button className="w-full h-12 bg-[#0198a4] text-white rounded-lg text-sm font-medium hover:bg-[#4fb1b8] transition-colors">
          Vérifier
        </button>
        <button
          type="button"
          onClick={onResend}
          className="mt-4 w-full hover:text-blue-custom"
        >
          Renvoyer le code
        </button>
      </form>
    </div>
  );
};

export default VerifyCode;
