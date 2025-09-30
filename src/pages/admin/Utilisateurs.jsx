import React, { useState, useEffect, useContext } from "react";
import {
  FaChartBar,
  FaUser,
  FaRegStar,
  FaCalendarAlt,
  FaUsers,
  FaSearch,
} from "react-icons/fa";
import { Pagination } from "../../components/Pagination";
import { AiOutlineEye } from "react-icons/ai";
import { CgDanger } from "react-icons/cg";
import Sidebar from "../../components/Sidebar";
import axios from "axios";
import Loading from "../../components/Loading";
import VoirUser from "../Form/VoirUser";
import { UserContext } from "../../components/UserProvider";

const Utilisateurs = () => {
  const {user} = useContext(UserContext);
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;
  const [userType, setUserType] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [loading, setLoading] = useState(true);  
  const [isVoir, setIsVoir] = useState(false); 
  const [selectedUser, setSelectedUser] = useState(null); 

  const handleVoir = (user) => {
    setSelectedUser(user); 
    setIsVoir(true); 
  };

  const handleClose = () => {
    setIsVoir(false); 
  };
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const updateUserList = (updatedUser) => {
    console.log("Utilisateur mis à jour :", updatedUser);
    setUtilisateurs((prevUsers) =>
      prevUsers.map((user) => (user._id === updatedUser._id ? updatedUser : user))
    );
  };

  const fetchUtilisateurs = async () => {
      setLoading(true);
      try {
        const response = await axios.get("http://localhost:8000/api/utilisateurs");
        const sortedData = response.data.sort((a, b) => new Date(b.cree_le) - new Date(a.cree_le));
        setUtilisateurs(sortedData);
      } catch (error) {
        console.error("Erreur lors de la récupération des utilisateurs:", error);
      } finally {
        setLoading(false);
      }
    };

    useEffect(() => {
    fetchUtilisateurs();
     }, []);

  useEffect(() => {
    console.log("Liste des utilisateurs mise à jour :", utilisateurs);
  }, [utilisateurs]);

  const userRole = user.role || "Administrateur";

  const adminMenuItems = [
    { name: "Tableau de bord", icon: <FaChartBar />, path: "/admin_dashboard" },
    { name: "Utilisateurs", icon: <FaUser />, path: "/utilisateur" },
    { name: "Conférences", icon: <FaRegStar />, path: "/conference" },
    { name: "Sessions", icon: <FaCalendarAlt />, path: "/session" },
    { name: "Participants", icon: <FaUsers />, path: "/participant" },
  ];

  const tableHead = [
    "Profil",
    "Nom",
    "Prénom",
    "Email",
    "Role",
    "Creer le :",
    "Modifier le :",
    "Actions",
  ];
  const defaultAvatar = "avatar.jpg";

  const filteredRows = utilisateurs
    .filter((row) => userType === "all" || row.role === userType)
    .filter(
      (row) =>
        row.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        row.prenom.toLowerCase().includes(searchTerm.toLowerCase())
    );

  useEffect(() => {
    setCurrentPage(1);
  }, [userType, searchTerm]);

  const totalPages = Math.ceil(filteredRows.length / rowsPerPage);
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = filteredRows.slice(indexOfFirstRow, indexOfLastRow);

  return (
    <div className={`${theme === "dark" ? "dark" : ""} flex`}>
      <Sidebar menuItems={adminMenuItems} theme={theme} userRole={userRole} setTheme={setTheme} />

      <VoirUser key={selectedUser?._id + selectedUser?.role} isVoir={isVoir} updateUserList={fetchUtilisateurs} handleClose={handleClose} user={selectedUser} />
      <div className="corps dark:bg-dark-bg">
        <h1>Utilisateurs</h1>
        <p
          style={{
            color: "gray",
            marginLeft: "20px",
            marginTop: "-20px",
            fontSize: "14px",
          }}
        >
          Voir tous les informations des utilisateurs
        </p>
        <select
          value={userType}
          onChange={(e) => setUserType(e.target.value)}
          className="rounded-lg p-2 mb-4 h-10 bg-bg-shadow dark:bg-dark-card dark:text-white focus:outline-none"
          style={{ position: "absolute", top: "6.5vh", right: "23vw" }}
        >
          <option value="all">Afficher par</option>
          <option value="utilisateur">Utilisateur</option>
          <option value="moderateur">moderateur</option>
          <option value="administrateur">administrateur</option>
        </select>

        <div
          className="rounded-lg p-2 mb-4 h-10 bg-bg-shadow dark:bg-dark-card dark:text-white flex items-center"
          style={{
            position: "absolute",
            top: "6.5vh",
            right: "2vw",
            width: "20vw",
          }}
        >
          <FaSearch className="text-gray absolute left-3 dark:text-white" />
          <input
            type="text"
            placeholder="Rechercher par nom ou prénom"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="rounded-lg bg-transparent focus:outline-none dark:bg-dark-card h-9 dark:text-white w-[17vw] ml-[2vw]"
          />
        </div>

        <div style={{ marginTop: "50px" }}>
          <div className="overflow-x-auto p-4">
          {loading ? ( 
              <div className="mt-[28vh]">
              <Loading />
            </div>
            ) : (
              <table className="min-w-full table-auto border-collapse dark:text-dark-text bg-white shadow rounded-xl dark:bg-dark-card dark:text-white">
                <thead>
                  <tr className="bg-gray-100 text-left">
                    {tableHead.map((head, index) => (
                      <th
                        key={index}
                        className="px-6 py-3 text-xs font-medium text-gray-600 uppercase tracking-wider border-b"
                      >
                        {head}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {currentRows.length > 0 ? (
                    currentRows.map((row, index) => (
                      <tr key={index} className="hover:bg-gray-50 text-gray ">
                        <td className="px-6 py-4 whitespace-nowrap border-b">
                          <img
                            src={row.profil || defaultAvatar}
                            alt="Avatar"
                            className="rounded-full w-10 h-10"
                            style={{objectFit:"cover"}}
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap border-b">
                          {row.nom.slice(0, 10) +
                            (row.nom.length > 10 ? "..." : "")}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap border-b">
                          {row.prenom.slice(0, 12) +
                            (row.prenom.length > 12 ? "..." : "")}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap border-b">
                          {row.email.slice(0, 10) +
                            (row.email.length > 10 ? "..." : "")}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap border-b">
                          {row.role}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap border-b">
                          <div>
                            <div>
                              {new Date(row.cree_le).toLocaleDateString("fr-FR")}
                            </div>
                            <div>
                              {new Date(row.cree_le).toLocaleTimeString("fr-FR", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap border-b">
                          <div>
                            <div>
                              {new Date(row.maj_le).toLocaleDateString(
                                "fr-FR"
                              )}
                            </div>
                            <div>
                              {new Date(row.maj_le).toLocaleTimeString(
                                "fr-FR",
                                {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap border-b ">
                        <div className="flex space-x-2 justify-center items-center text-xl">
                          <button onClick={() => handleVoir(row)} className="text-gray">
                            <AiOutlineEye />
                          </button>
                        </div>
                      </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={tableHead.length}
                        className="px-6 py-4 text-center pt-[29vh]"
                      >
                        <CgDanger className="text-red-custom ml-[38vw] text-3xl text-center mb-1" />
                        Aucune donnée
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
            <div className="mt-5 fixed bottom-2 w-[81.2vw]">
              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={(page) => setCurrentPage(page)}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Utilisateurs;