import React, { useState, useEffect, useContext } from "react";
import {
  FaChartBar,
  FaUser,
  FaRegStar,
  FaCalendarAlt,
  FaUsers,
} from "react-icons/fa";
import Card from "../../components/card";
import axios from "axios";
import ChartComponent from "../../components/chartComponent";
import Calendar from "../../components/Calendar";
import Notification from "../../components/notification";
import Sidebar from "../../components/Sidebar";
import { UserContext } from "../../components/UserProvider";

const AdminHome = () => {
  const {user} = useContext(UserContext);

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [showMore, setShowMore] = useState(false);
  const defaultNotificationsCount = 2;
  const notificationsPerPage = 4;
  const [totalConferences, setTotalConferences] = useState(0);
  const [totalUtilisateurs, setTotalUtilisateurs] = useState(0);
  const [totalModerateurs, setTotalModerateurs] = useState(0);
  const [totalSessions, setTotalSessions] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const conferenceResponse = await axios.get(
          "http://localhost:8000/api/conferences/conferences"
        );
        setTotalConferences(conferenceResponse.data.length);

        const utilisateurResponse = await axios.get(
          "http://localhost:8000/api/utilisateurs/"
        );
        console.log(utilisateurResponse.data);
        const utilisateurs = utilisateurResponse.data;
        const totalUsers = utilisateurs.filter((u) => u.role === "utilisateur").length;
        const totalModerateurs = utilisateurs.filter((u) => u.role === "moderateur").length;

        setTotalUtilisateurs(totalUsers);
        setTotalModerateurs(totalModerateurs);

        const sessionResponse = await axios.get(
          "http://localhost:8000/api/sessions/sessions"
        );
        console.log('Sessions:', sessionResponse.data.sessions);
        setTotalSessions(sessionResponse.data.sessions.length); 
      } catch (error) {
        console.error("Erreur lors de la récupération des données :", error);
      }
    };

    fetchData();
  }, []);


  useEffect(() => {
    localStorage.setItem("theme", theme);

  }, [theme]);

  const userRole = user.role || "Administrateur";

  const notifications = [
    { time: "10:00", duration: "10 min", message: "Conférence sur la création CV" },
    { time: "11:00", duration: "14 min", message: "Conférence sur entrepreneuriat" },
    { time: "12:00", duration: "16 min", message: "Conférence sur les startups" },
    { time: "14:00", duration: "25 min", message: "Atelier sur la gestion du temps" },
    { time: "16:00", duration: "30 min", message: "Conférence sur le marketing digital" },
    { time: "17:00", duration: "49 min", message: "Webinaire sur l'intelligence artificielle" }
  ];

  const indexOfLastNotification = currentPage * notificationsPerPage;
  const indexOfFirstNotification = indexOfLastNotification - notificationsPerPage;
  const currentNotifications = notifications.slice(indexOfFirstNotification, indexOfLastNotification);

  const totalPages = Math.ceil(notifications.length / notificationsPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleToggleShowMore = () => {
    setShowMore(!showMore);
    if (!showMore) {
      setCurrentPage(1);
    }
  };

  const adminMenuItems = [
    { name: "Tableau de bord", icon: <FaChartBar />, path: "/admin_dashboard" },
    { name: "Utilisateurs", icon: <FaUser />, path: "/utilisateur" },
    { name: "Conférences", icon: <FaRegStar />, path: "/conference" },
    { name: "Sessions", icon: <FaCalendarAlt />, path: "/session" },
    { name: "Participants", icon: <FaUsers />, path: "/participant" },
  ];

  return (
    <div className={`${theme === "dark" ? "dark" : ""} flex dar:bg-vert-custom`}>
      <Sidebar
        menuItems={adminMenuItems}
        theme={theme}
        userRole={userRole}
        setTheme={setTheme}
      />
      <div className="corps dark:bg-dark-bg">
        <h1>Tableau de bord</h1>
        <div className="flex">
          <div className="welcome">
            <div className="flex justify-between items-center p-6 rounded-xl">
              <div>
                <h2 className="text-2xl font-bold text-white">
                  Bienvenue à toi, {user.nom} !
                </h2>
                <p
                  className="text-lg text-gray-custom"
                  style={{ fontSize: "16px" }}
                >
                  {user.email}
                </p>
                <div className="flex space-x-4 mt-4">
                  <button className="bg-white text-gray-custom py-2 px-4 rounded-lg">
                    Changer couleur
                  </button>
                </div>
              </div>
              <img
                src={user.profil}
                alt="profile"
                className="h-28 w-28 rounded-full"
                style={{
                  background: "bg-vert-custom",
                  marginRight: "20px",
                  marginTop: "10px",
                  objectFit: "cover",
                }}
              />
            </div>
            <div
              style={{
                width: "685px",
                display: "flex",
                justifyContent: "space-between",
                marginTop: "34px",
                marginBottom: "-12px",
              }}
              className="flex mt-10 bg-danger"
            >
              <Card icon={<FaUsers />} count={totalUtilisateurs}label="Utilisateurs" /> 
              <Card icon={<FaRegStar />} count={totalConferences} label="Conférences" />
              <Card icon={<FaCalendarAlt />} count={totalSessions} label="Sessions" />
              <Card icon={<FaUser />} count={totalModerateurs} label="Modérateurs" />
            </div>
            <div className="chart-container ml-8">
              <ChartComponent />
            </div>
          </div>

          <div className="calendar dark:bg-dark-calendar">
            <div style={{ display: "flex", alignItems: "center" }}>
              <h1 style={{ marginLeft: "10px" }}>Notifications</h1>
              <p
                style={{
                  marginLeft: "-100px",
                  color: "#0198A4",
                  fontWeight: "500",
                  cursor: "pointer",
                  width: "100px",              
                }}
                onClick={handleToggleShowMore}
              >
                {showMore ? "Voir moins" : "Voir plus"}
              </p>
            </div>
            <div style={{ maxHeight: "600px" }}>
              {notifications.length === 0 ? (
                <p className="text-center p-24">Aucune notification disponible</p>
              ) : (
                (showMore ? currentNotifications : notifications.slice(0, defaultNotificationsCount)
              ).map((notification, index) => (
                  <Notification
                    key={index}
                    time={notification.time}
                    duration={notification.duration}
                    message={notification.message}
                  />
                ))
              )}

              {showMore && notifications.length > 0 && (
                <div className="mt-5 fixed bottom-2 w-[27vw] flex justify-between ml-5 text-gray dark:text-white">
                  <button
                    onClick={handlePreviousPage}
                    disabled={currentPage === 1}
                    className={`py-2 px-4 rounded ${currentPage === 1 ? '' : 'text-blue-custom'}`}
                  >
                    Précédent
                  </button>
                  <button
                    onClick={handleNextPage}
                    disabled={currentPage === totalPages}
                    className={`py-2 px-4 rounded ${currentPage === totalPages ? '' : 'text-blue-custom'}`}
                  >
                    Suivant
                  </button>
                </div>
              )}

              {!showMore && (
                <div className="mt-5">
                  <Calendar />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminHome;
