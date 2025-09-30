import React, { useState, useEffect, useContext } from "react";
import {
  FaChartBar,
  FaRegStar,
  FaCalendarAlt,
  FaUsers,
} from "react-icons/fa";
import axios from "axios";
import Card from "../../components/card";
import Calendar from "../../components/Calendar";
import Notification from "../../components/notification";
import ChartClient from "../../components/chartClient";
import Sidebar from "../../components/Sidebar";
import { UserContext } from "../../components/UserProvider";

const ModerateurHome = () => {
  const { user } = useContext(UserContext);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });
  const [totalConferences, setTotalConferences] = useState(0);
  const [conferenceIds, setConferenceIds] = useState([]);
  const [totalSessions, setTotalSessions] = useState(0);
  const [totalParticipants, setTotalParticipants] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [showMore, setShowMore] = useState(false);
  const notificationsPerPage = 4;
  const defaultNotificationsCount = 2;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const conferenceResponse = await axios.get(
          `http://localhost:8000/api/conferences/conferences?userId=${user._id}`
        );
        setTotalConferences(conferenceResponse.data.length);
        const ids = conferenceResponse.data.map((conference) => conference._id);
        setConferenceIds(ids);
        console.log("Conference IDs:", ids);

        const participantResponse = await axios.get(
          `http://localhost:8000/api/participants/participants?userId=${user._id}`
        );
        setTotalParticipants(participantResponse.data.participants.length);

        const sessionResponse = await axios.get(
          `http://localhost:8000/api/sessions/sessions?userId=${user._id}`
        );
        setTotalSessions(sessionResponse.data.sessions.length);
      } catch (error) {
        console.error("Erreur lors de la récupération des données :", error);
      }
    };

    fetchData();
  }, [user._id]); 

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const userRole = user.role || "Moderateur";

  const notifications = [
    { time: "09:00", duration: "15 min", message: "Réunion avec l'équipe technique" },
    { time: "10:00", duration: "30 min", message: "Conférence sur les bonnes pratiques" },
    { time: "11:00", duration: "1h", message: "Formation sur la sécurité" },
    { time: "13:00", duration: "45 min", message: "Webinaire sur les nouvelles technologies" },
    { time: "15:00", duration: "20 min", message: "Session Q&A avec les participants" },
    { time: "16:30", duration: "1h", message: "Bilan journalier avec l'équipe" },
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

  const moderateurMenuItems = [
    { name: "Tableau de bord", icon: <FaChartBar />, path: "/moderateur_dashboard" },
    { name: "Conférences", icon: <FaRegStar />, path: "/conferences" },
    { name: "Sessions", icon: <FaCalendarAlt />, path: "/sessions" },
    { name: "Participants", icon: <FaUsers />, path: "/participants" },
  ];

  return (
    <div className={`${theme === "dark" ? "dark" : ""} flex`}>
      <Sidebar
        menuItems={moderateurMenuItems}
        userName={user.nom}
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
                <h2 className="text-2xl font-bold text-white">Bienvenue à toi, {user.nom}!</h2>
                <p className="text-lg text-gray-custom">{user.email}</p>
                <div className="flex space-x-4 mt-4">
                  <button className="bg-white text-gray-custom py-2 px-4 rounded-lg">
                    Changer couleur
                  </button>
                </div>
              </div>
              <img
                src={user.profil}
                alt="Profil"
                className="h-28 w-28 rounded-full"
                style={{objectFit: "cover"}}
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
              <Card icon={<FaRegStar />} count={totalConferences} label="Conférences" />
              <Card icon={<FaCalendarAlt />} count={totalSessions}  label="Sessions" />
              <Card icon={<FaUsers />} count={totalParticipants} label="Participants" />
            </div>

            <div className="chart-container ml-8 mt-8">
              <ChartClient />
            </div>
          </div>

          <div className="calendar dark:bg-dark-calendar bg-gray">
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
                <p className="text-center p-8">Aucune notification disponible</p>
              ) : (
                (showMore
                  ? currentNotifications
                  : notifications.slice(0, defaultNotificationsCount)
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

export default ModerateurHome;