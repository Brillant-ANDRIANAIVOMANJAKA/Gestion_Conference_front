import { useState } from "react";
import { AiOutlineLeft, AiOutlineMail } from "react-icons/ai";
import { Link } from "react-router-dom";

const ForgotPassword = ({ onSubmit }) => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(email); 
  };

  return (
    <div className="relative flex items-center justify-center w-full h-screen bg-cover bg-center"
    style={{
      backgroundImage: `url('/conf.jpg')`,
      borderImage: "fill 0 linear-gradient(#0003, #000",
    }}>
      <form className=" forg bg-opacity-90 w-full max-w-md p-5 bg-white rounded-lg shadow-md" onSubmit={handleSubmit}>
        <Link to="/Login" className="w-10 h-10 mb-[2vh] rounded-full flex items-center justify-center bg-bg-shadow"><AiOutlineLeft/></Link>
        <h2 className="text-2xl text-gray font-semibold text-center mb-6  flex justify-center mt-[-2vh]">Mot de passe oublié</h2>
        <div className="mb-5">
          <label className="block text-sm font-semibold text-black">Email</label>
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
        </div>

        <button className="w-full h-12 bg-[#0198a4] mb-5 text-white rounded-lg text-sm font-medium hover:bg-[#4fb1b8] transition-colors">
          Envoyer le lien de réinitialisation
        </button>
      </form>
    </div>
  );
};

export default ForgotPassword;
