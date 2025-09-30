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
import {
  AiOutlineDelete,
  AiOutlineEdit,
  AiOutlineEye,
  AiOutlinePlus,
} from "react-icons/ai";
import { CgDanger } from "react-icons/cg";
import Sidebar from "../../components/Sidebar";
import { UserContext } from "../../components/UserProvider";
import AjoutSessForm from "../Form/AjoutSes";
import axios from "axios";
import Loading from "../../components/Loading";
import ModifSessForm from "../Form/ModifSes";
import ConfirmDelete from "../Form/Sup";
import VoirSessForm from "../Form/VoirSess";
import { notification } from "antd";

const Sessions = () => {
  const { user } = useContext(UserContext);
  const [isAjoutSessVisible, setIsAjoutSessVisible] = useState(false);
  const [isModifSessVisible, setIsModifSessVisible] = useState(false);
  const [isVoirSessVisible, setIsVoirSessVisible] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [rowToDelete, setRowToDelete] = useState(null);
  const [tableRows, setTableRows] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [sessionId, setSessionId] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleDeleteMultiple = async () => {
    if (selectedRows.length === 0) {
      return;
    }
    const sessionsToDeleteIds = selectedRows.map(
      (index) => currentRows[index]._id
    );

    try {
      await Promise.all(
        sessionsToDeleteIds.map((sessionId) =>
          axios.delete(
            `http://localhost:8000/api/sessions/sessions/${sessionId}`
          )
        )
      );
      const updatedSessions = sessions.filter(
        (session) => !sessionsToDeleteIds.includes(session._id)
      );
      setSessions(updatedSessions);
      setSelectedRows([]);
      notification.success({
        message: 'Succès',
        description: 'Sessions supprimées avec succès',
        placement: 'topRight',
      });
    } catch (error) {
      console.error("Erreur lors de la suppression des sessions:", error);
      notification.error({
        message: 'Erreur',
        description: 'Erreur lors de la suppression des sessions.',
        placement: 'topRight',
      });
    }
  };

  const handleAjoutSessToggle = () => {
    setIsAjoutSessVisible(!isAjoutSessVisible);
  };

  const handleVoirSessToggle = (sessionId) => {
    setIsVoirSessVisible(!isVoirSessVisible);
    setSessionId(sessionId);
  };

  const handleModifSessToggle = (sessionId) => {
    setIsModifSessVisible(!isModifSessVisible);
    setSessionId(sessionId);
    console.log("ID de la session sélectionnée:", sessionId);
  };

  const handleShadowClick = () => {
    setIsAjoutSessVisible(false);
    setIsModifSessVisible(false);
    setIsVoirSessVisible(false);
  };

  const handleDeleteClick = (row) => {
    setRowToDelete(row);
    setIsDeleteConfirmOpen(true);
  };

  const handleCancelDelete = () => {
    setSelectedRows([]);
    setIsDeleteConfirmOpen(false);
  };

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;
  const [userType] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const userRole = user.role || "Administrateur";

  const adminMenuItems = [
    { name: "Tableau de bord", icon: <FaChartBar />, path: "/admin_dashboard" },
    { name: "Utilisateurs", icon: <FaUser />, path: "/utilisateur" },
    { name: "Conférences", icon: <FaRegStar />, path: "/conference" },
    { name: "Sessions", icon: <FaCalendarAlt />, path: "/session" },
    { name: "Participants", icon: <FaUsers />, path: "/participant" },
  ];

  const tableHead = [
    "",
    "Conference en :",
    "Titre de la Session :",
    "Description :",
    "Orateur :",
    "Commence le :",
    "Termine le",
    "Actions",
  ];

  const fetchSessions = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8000/api/sessions/sessions"
      );

      const sortedSessions = response.data.sessions.sort((a, b) => {
        const dateA = new Date(a.startDate);
        const dateB = new Date(b.endDate);
        return dateB - dateA;
      });
      setSessions(sortedSessions);
      setLoading(false);
    } catch (error) {
      console.error("Erreur lors de la récupération des sessions :", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const filteredRows = sessions.filter(
    (row) =>
      (userType === "all" || row.status === userType) &&
      row.titre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleConfirmDelete = async () => {
    await handleDeleteMultiple();
    setIsDeleteConfirmOpen(false);

    try {
      await axios.delete(
        `http://localhost:8000/api/sessions/sessions/${rowToDelete._id}`
      );
      setTableRows(tableRows.filter((row) => row._id !== rowToDelete._id));
      setIsDeleteConfirmOpen(false);

      fetchSessions();
      notification.success({
        message: 'Succès',
        description: 'Session supprimée avec succès',
        placement: 'topRight',
      });
    } catch (error) {
      console.error("Erreur lors de la suppression de la session:", error);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [userType, searchTerm]);

  const totalPages = Math.ceil(filteredRows.length / rowsPerPage);
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = filteredRows.slice(indexOfFirstRow, indexOfLastRow);

  const toggleSelectRow = (index) => {
    setSelectedRows((prevSelected) => {
      if (prevSelected.includes(index)) {
        return prevSelected.filter((rowIndex) => rowIndex !== index);
      } else {
        return [...prevSelected, index];
      }
    });
  };

  return (
    <div className={`${theme === "dark" ? "dark" : ""} flex`}>
      {isAjoutSessVisible && (
        <div
          className="fixed inset-0 z-[11] bg-bg-shadow backdrop-blur-sm"
          onClick={handleShadowClick}
        ></div>
      )}
      {isModifSessVisible && (
        <div
          className="fixed inset-0 z-[11] bg-bg-shadow backdrop-blur-sm"
          onClick={handleShadowClick}
        ></div>
      )}
      {isVoirSessVisible && (
        <div
          className="fixed inset-0 z-[11] bg-bg-shadow backdrop-blur-sm"
          onClick={handleShadowClick}
        ></div>
      )}
      <Sidebar
        menuItems={adminMenuItems}
        theme={theme}
        userRole={userRole}
        setTheme={setTheme}
      />
      <div className="corps dark:bg-dark-bg">
        <h1>Sessions</h1>
        <p
          style={{
            color: "gray",
            marginLeft: "20px",
            marginTop: "-20px",
            fontSize: "14px",
          }}
        >
          Voir toutes les informations sur les Sessions
        </p>
        <div
          className="flex justify-between ml-2"
          style={{
            position: "absolute",
            top: "6.5vh",
            right: "2vw",
            width: "19vw",
          }}
        >
          <button
            disabled={selectedRows.length === 0}
            onClick={handleDeleteClick}
            className={`px-4 py-2 ${
              selectedRows.length === 0
                ? "bg-bg-shadow  text-gray cursor-not-allowed"
                : "bg-red-custom text-white"
            } rounded-lg text-xs font-medium transition flex items-center`}
          >
            <AiOutlineDelete className="text-sm" />
            &nbsp; Supression multiple
          </button>
          <button
            onClick={handleAjoutSessToggle}
            className={`px-4 py-2 bg-blue-custom text-white rounded-lg text-xs font-medium transition flex items-center`}
          >
            <AiOutlinePlus className="text-sm" />
            &nbsp; Nouveau
          </button>
        </div>
        <div
          className={`fixed z-[44] right-1/2 transform translate-x-1/2 transition-all duration-300 ${
            isAjoutSessVisible ? "top-10" : "-top-[120vh]"
          }`}
        >
          <AjoutSessForm load={fetchSessions} onClose={handleShadowClick} />
        </div>
        <div
          className={`fixed z-[44] right-1/2 transform translate-x-1/2 transition-all duration-300 ${
            isModifSessVisible ? "top-10" : "-top-[120vh]"
          }`}
        >
          {console.log("SEss ID à passer:", sessionId)}
          <ModifSessForm
            sessionId={sessionId}
            onClose={handleShadowClick}
            load={fetchSessions}
          />
        </div>
        <div
          className={`fixed z-[44] right-1/2 transform translate-x-1/2 transition-all duration-300 ${
            isVoirSessVisible ? "top-10" : "-top-[120vh]"
          }`}
        >
          {console.log("SEss ID à passer:", sessionId)}
          <VoirSessForm
            sessionId={sessionId}
            onClose={handleShadowClick}
            load={fetchSessions}
          />
        </div>
        <div
          className="rounded-lg p-2 mb-4 h-10 bg-bg-shadow dark:bg-dark-card dark:text-white flex items-center"
          style={{
            position: "absolute",
            top: "13.5vh",
            right: "2vw",
            width: "19vw",
          }}
        >
          <FaSearch className="text-gray absolute left-3 dark:text-white" />
          <input
            type="text"
            placeholder="Rechercher le titre du session"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="rounded-lg bg-transparent focus:outline-none dark:bg-dark-card h-9 dark:text-white w-[16vw] ml-[2vw]"
          />
        </div>

        <ConfirmDelete
          ContenuName={`${
            selectedRows.length > 1
              ? "ces conférences sélectionnées"
              : "cette conférence"
          }`}
          isOpen={isDeleteConfirmOpen}
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />

        <div style={{ marginTop: "50px", width: "83.3vw" }}>
          <div className="overflow-x-auto p-4">
            {loading ? (
              <div className="mt-[28vh]">
                <Loading />
              </div>
            ) : (
              <table className="min-w-full table-auto border-collapse dark:text-dark-text  bg-white shadow rounded-xl dark:bg-dark-card">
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
                      <tr key={index} className="hover:bg-gray-50 text-gray">
                        <td className="px-6 py-4 whitespace-nowrap border-b">
                          <input
                            type="checkbox"
                            checked={selectedRows.includes(index)}
                            onChange={() => toggleSelectRow(index)}
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap border-b">
                        {row.conferenceTitle.split(" ").slice(0, 5).join(" ") +
                            (row.conferenceTitle.split(" ").length > 5
                              ? "..."
                              : "")}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap border-b">
                        {row.titre.split(" ").slice(0, 5).join(" ") +
                            (row.titre.split(" ").length > 5
                              ? "..."
                              : "")}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap border-b">
                          {row.description.split(" ").slice(0, 5).join(" ") +
                            (row.description.split(" ").length > 5
                              ? "..."
                              : "")}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap border-b">
                          {row.utilisateurNom}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap border-b">
                          <div>
                            <div>
                              {new Date(row.startDate).toLocaleDateString(
                                "fr-FR"
                              )}
                            </div>
                            <div>
                              {new Date(row.startDate).toLocaleTimeString(
                                "fr-FR",
                                {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap border-b">
                          <div>
                            <div>
                              {new Date(row.endDate).toLocaleDateString(
                                "fr-FR"
                              )}
                            </div>
                            <div>
                              {new Date(row.endDate).toLocaleTimeString(
                                "fr-FR",
                                {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap border-b text-xl">
                          <div className="flex space-x-2">
                            <button 
                            onClick={() => handleVoirSessToggle(row._id)}
                            className="text-gray">
                              <AiOutlineEye />
                            </button>
                            <button
                              onClick={() => handleModifSessToggle(row._id)}
                              className="text-blue-custom"
                            >
                              <AiOutlineEdit />
                            </button>
                            <button
                              onClick={() => handleDeleteClick(row)}
                              className="text-red-custom"
                            >
                              <AiOutlineDelete />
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
                        <CgDanger className="text-red-custom ml-[37.8vw] text-3xl text-center mb-1" />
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

export default Sessions;
