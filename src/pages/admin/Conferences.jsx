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
  AiOutlineCheck,
  AiOutlineDelete,
  AiOutlineEdit,
  AiOutlinePlus,
  AiOutlineX,
} from "react-icons/ai";
import { CgDanger } from "react-icons/cg";
import AjoutConfForm from "../Form/AjoutConf";
import ConfirmDelete from "../Form/Sup";
import Sidebar from "../../components/Sidebar";
import axios from "axios";
import Loading from "../../components/Loading";
import ModifConf from "../Form/ModifConf";
import { UserContext } from "../../components/UserProvider";
import { notification } from "antd";

const Conferences = () => {
  const { user } = useContext(UserContext);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;
  const [userType] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [isAjoutConfVisible, setIsAjoutConfVisible] = useState(false);
  const [isModifConfVisible, setIsModifConfVisible] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [tableRows, setTableRows] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [conferenceId, setConferenceId] = useState(null);

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    console.log("Conference ID aonaaa:", conferenceId);
  }, [conferenceId]);

  const handleAjoutConfToggle = () => {
    setIsAjoutConfVisible(!isAjoutConfVisible);
  };

  const handleModifConfToggle = (conferenceId) => {
    setIsModifConfVisible(!isModifConfVisible);
    setConferenceId(conferenceId);
    console.log("ID de la conférence sélectionnée:", conferenceId);
  };

  const handleShadowClick = () => {
    setIsAjoutConfVisible(false);
    setIsModifConfVisible(false);
  };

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
    "Image",
    "Titre de la conférence",
    "Description",
    "Commence le :",
    "Termine le :",
    "Créé par :",
    "Status",
    "Créé le :",
    "Modifié le :",
    "Actions",
  ];

  const fetchConferences = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(
        "http://localhost:8000/api/conferences/conferences"
      );
      console.log("Réponse des conférences:", response.data);
      const sortedData = response.data.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
      setTableRows(sortedData);
    } catch (error) {
      console.error("Erreur lors de la récupération des conférences:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusUpdate = async (conferenceId, newStatus) => {
    try {
      await axios.put(
        `http://localhost:8000/api/conferences/conferences/${conferenceId}`,
        {
          status: newStatus,
        }
      );
      notification.success({
        description: `Conférence ${newStatus}.`,
        placement: "topRight",
      });
      fetchConferences();
    } catch (error) {
      console.error("Erreur lors de la mise à jour du statut:", error);
      notification.error({
        message: "Erreur",
        description: "Erreur lors de la mise à jour du statut.",
        placement: "topRight",
      });
    }
  };

  useEffect(() => {
    fetchConferences();
  }, []);

  const filteredRows = tableRows.filter(
    (row) =>
      (userType === "all" || row.status === userType) &&
      row.titre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [userType, searchTerm]);

  const totalPages = Math.ceil(filteredRows.length / rowsPerPage);
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = filteredRows.slice(indexOfFirstRow, indexOfLastRow);

  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [rowToDelete, setRowToDelete] = useState(null);

  const handleDeleteMultiple = async () => {
    if (selectedRows.length === 0) {
      return;
    }

    const conferencesToDelete = selectedRows.map((index) => tableRows[index]);

    try {
      await Promise.all(
        conferencesToDelete.map((conference) =>
          axios.delete(
            `http://localhost:8000/api/conferences/conferences/${conference._id}`
          )
        )
      );
      const remainingConferences = tableRows.filter(
        (row) => !selectedRows.includes(tableRows.indexOf(row))
      );

      setTableRows(remainingConferences);
      setSelectedRows([]);
      notification.success({
        message: "Succès",
        description: "Conférences supprimées avec succès",
        placement: "topRight",
      });
    } catch (error) {
      console.error("Erreur lors de la suppression des conférences:", error);
      notification.error({
        message: "Erreur",
        description: "Erreur lors de la suppression des conférences",
        placement: "topRight",
      });
    }
  };

  const handleDeleteClick = (row) => {
    setRowToDelete(row);
    setIsDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    await handleDeleteMultiple();
    setIsDeleteConfirmOpen(false);

    try {
      await axios.delete(
        `http://localhost:8000/api/conferences/conferences/${rowToDelete._id}`
      );
      setTableRows(tableRows.filter((row) => row._id !== rowToDelete._id));
      setIsDeleteConfirmOpen(false);
      notification.success({
        message: "Succès",
        description: "Conférence supprimée avec succès",
        placement: "topRight",
      });
    } catch (error) {
      console.error("Erreur lors de la suppression de la conférence:", error);
    }
  };

  const handleCancelDelete = () => {
    setSelectedRows([]);
    setIsDeleteConfirmOpen(false);
  };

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
      {isAjoutConfVisible && (
        <div
          className="fixed inset-0 z-[11] bg-bg-shadow backdrop-blur-sm"
          onClick={handleShadowClick}
        ></div>
      )}
      {isModifConfVisible && (
        <div
          className="fixed inset-0 z-[11] bg-bg-shadow backdrop-blur-sm"
          onClick={handleShadowClick}
        ></div>
      )}

      <Sidebar
        menuItems={adminMenuItems}
        userRole={userRole}
        theme={theme}
        setTheme={setTheme}
      />
      <div className="corps dark:bg-dark-bg">
        <h1>Conférences</h1>
        <p
          style={{
            color: "gray",
            marginLeft: "20px",
            marginTop: "-20px",
            fontSize: "14px",
          }}
        >
          Voir toutes les informations sur les conférences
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
            onClick={handleAjoutConfToggle}
            className={`px-4 py-2 bg-blue-custom  text-white rounded-lg text-xs font-medium transition flex items-center`}
          >
            <AiOutlinePlus className="text-sm" />
            &nbsp; Nouveau
          </button>
        </div>
        <div
          className={`fixed z-[44] right-1/2 transform translate-x-1/2 transition-all duration-300 ${
            isAjoutConfVisible ? "top-10" : "-top-[120vh]"
          }`}
        >
          <AjoutConfForm
            onClose={handleShadowClick}
            onConferenceAdded={fetchConferences}
          />
        </div>
        <div
          className={`fixed z-[44] right-1/2 transform translate-x-1/2 transition-all duration-300 ${
            isModifConfVisible ? "top-10" : "-top-[120vh]"
          }`}
        >
          {console.log("Conference ID à passer:", conferenceId)}
          <ModifConf
            conferenceId={conferenceId}
            onClose={handleShadowClick}
            onConferenceUpdated={fetchConferences}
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
            placeholder="Rechercher le titre du conference"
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
            {isLoading ? (
              <div className="mt-[28vh]">
                <Loading />
              </div>
            ) : (
              <table className="min-w-full table-auto border-collapse dark:text-dark-text bg-white rounded-xl dark:bg-dark-card">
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
                        <td className="px-6 py-4 whitespace-nowrap">
                          <input
                            type="checkbox"
                            checked={selectedRows.includes(index)}
                            onChange={() => toggleSelectRow(index)}
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap border-b">
                          <img
                            src={`http://localhost:8000/${row.image}`}
                            alt="conference"
                            className="rounded-lg w-10 h-10 bg-dark-card text-white"
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap border-b">
                          {row.titre.split(" ").slice(0, 3).join(" ") +
                            (row.titre.split(" ").length > 3 ? "..." : "")}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap border-b">
                          {row.description.split(" ").slice(0, 3).join(" ") +
                            (row.description.split(" ").length > 3
                              ? "..."
                              : "")}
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
                        <td className="px-6 py-4 whitespace-nowrap border-b">
                          {row.nom}
                        </td>

                        <td className="px-6 py-4  whitespace-nowrap border-b text-sm">
                          {row.status === "EN COURS" ? (
                            <div className="flex space-x-2 justify-center text-xl space-x-5">
                              <button
                                onClick={() =>
                                  handleStatusUpdate(row._id, "ANNULER")
                                }
                                className="text-red-custom "
                                title="Annuler"
                              >
                                <AiOutlineX />
                              </button>
                              <button
                                onClick={() =>
                                  handleStatusUpdate(row._id, "CONFIRMER")
                                }
                                className="text-blue-custom hover:text-vert-custom-hover"
                                title="Confirmer"
                              >
                                <AiOutlineCheck />
                              </button>
                            </div>
                          ) : (
                            <span
                              className={`px-3 py-2 rounded-lg ${
                                row.status === "ANNULER"
                                  ? "bg-red-100 text-xs text-red-custom text-bold p-2"
                                  : row.status === "CONFIRMER"
                                  ? "bg-blue-100 text-blue-custom text-xs dark:text-white p-2"
                                  : ""
                              }`}
                            >
                              {row.status}
                            </span>
                          )}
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
                        <td className="px-6 py-4 whitespace-nowrap border-b">
                          <div>
                            <div>
                              {new Date(row.updatedAt).toLocaleDateString(
                                "fr-FR"
                              )}
                            </div>
                            <div>
                              {new Date(row.updatedAt).toLocaleTimeString(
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
                              onClick={() => handleModifConfToggle(row._id)}
                              className="text-gray"
                              title="Modifier"
                            >
                              <AiOutlineEdit />
                            </button>
                            <button
                              onClick={() => handleDeleteClick(row)}
                              className="text-red-custom"
                              title="Supprimer"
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

export default Conferences;
