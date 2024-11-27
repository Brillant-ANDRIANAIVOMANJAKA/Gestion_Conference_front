import React, { useEffect } from "react";
import UserDashboard from "../../components/UserDash";
import EventCard from "../../components/EventCard";

const UserHome = () => {

  return (
    <div className="bg-white-bg dark:bg-dark-card dark:text-white">
      <UserDashboard initialActiveLink="a1">
        <EventCard />
      </UserDashboard>
    </div>
  );
};

export default UserHome;
