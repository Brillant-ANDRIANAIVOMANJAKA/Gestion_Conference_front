import React, { useState, useEffect } from "react";
import axios from "axios";
import { HiOutlineInformationCircle, HiCheck, HiX } from "react-icons/hi";

const Notifications = ({ onNotificationCountChange = () => {} }) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const userId = localStorage.getItem("userId");

    if (userId) {
      const fetchNotifications = async () => {
        try {
          const response = await axios.get(`http://localhost:8000/api/notifications/user/${userId}`);
          setNotifications(response.data.notifications);
          console.log("Notifications :", response.data.notifications);
          const unreadCount = response.data.notifications.filter(n => !n.vu).length;
          onNotificationCountChange(unreadCount);

          setLoading(false);
        } catch (err) {
          console.error("Erreur API :", err);
          setError("Erreur lors de la récupération des notifications.");
          setLoading(false);
        }
      };

      fetchNotifications();
    } else {
      setError("Aucun utilisateur connecté.");
      setLoading(false);
    }
  }, [onNotificationCountChange]);

  const handleNotificationClick = async (notificationId) => {
    try {
      await axios.put(`http://localhost:8000/api/notifications/notifications/${notificationId}/seen`);
      setNotifications((prevNotifications) =>
        prevNotifications.filter((notification) => notification._id !== notificationId)
      );
      onNotificationCountChange(notifications.filter(n => !n.vu).length - 1);
    } catch (err) {
      console.error("Erreur lors de la mise à jour de la notification :", err);
    }
  };

  const renderNotificationIcon = (type) => {
    switch (type) {
      case "conference":
        return (
          <div className="flex-shrink-0 bg-blue-custom text-white p-2 rounded-full">
            <HiOutlineInformationCircle className="w-5 h-5" />
          </div>
        );
      case "session":
        return (
          <div className="flex-shrink-0 bg-green-500 text-white p-2 rounded-full">
            <HiCheck className="w-5 h-5" />
          </div>
        );
      default:
        return (
          <div className="flex-shrink-0 bg-red-500 text-white p-2 rounded-full">
            <HiX className="w-5 h-5" />
          </div>
        );
    }
  };

  const timeAgo = (date) => {
    const diff = Math.floor((new Date() - new Date(date)) / 60000);
    if (diff < 60) return `Il y a ${diff} minutes`;
    const hours = Math.floor(diff / 60);
    if (hours < 24) return `Il y a ${hours} heures`;
    const days = Math.floor(hours / 24);
    return `Il y a ${days} jours`;
  };

  if (loading) return <p>Chargement des notifications...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="space-y-4 overflow-y-auto">
      {notifications.length > 0 ? (
        notifications.map((notification) => (
          <div
            key={notification._id}
            onClick={() => handleNotificationClick(notification._id)}
            className="cursor-pointer bg-white p-4 rounded-md flex hover:bg-bg-shadow items-center dark:hover:bg-dark-card dark:bg-dark-bg dark:text-white"
          >
            {renderNotificationIcon(notification.type)}
            <div className="ml-4">
              <p className="text-sm font-medium">{notification.message}</p>
              <p className="text-xs text-gray-500">
                {timeAgo(notification.createdAt)}
              </p>
            </div>
          </div>
        ))
      ) : (
        <p className="text-center text-gray-500">Aucune notification disponible.</p>
      )}
    </div>
  );
};

export default Notifications;
