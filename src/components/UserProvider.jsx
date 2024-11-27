import React, { createContext, useState, useEffect } from "react";
import axios from 'axios';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("userToken");
    const id = localStorage.getItem("userId");
    return token && id ? { token, id } : null;
  });

  useEffect(() => {
    const token = localStorage.getItem("userToken");
    const id = localStorage.getItem("userId");

    if (token && id) {
      const fetchUserData = async () => {
        try {
          const response = await axios.get(`http://localhost:8000/api/utilisateurs/${id}`);
          const { nom, prenom, email, profil, status } = response.data; 
          console.log("Données utilisateurs:", { nom, prenom, email, profil, status }); 
          setUser({ nom, prenom, email, profil, status, token });

        } catch (error) {
          console.error("Erreur lors de la récupération des données utilisateur", error);
          setUser(null);
        }
      };
      fetchUserData();
    }
  }, []); 

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};
