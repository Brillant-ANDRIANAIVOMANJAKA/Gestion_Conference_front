import React, { useState, useEffect } from "react";
import { PieChart, Pie, Cell } from "recharts";
import axios from "axios";

const ChartClient = () => {
  const [data, setData] = useState([]);
  const [totalItems, setTotalItems] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const conferenceResponse = await axios.get(
          "http://localhost:8000/api/conferences/conferences"
        );
        const sessionResponse = await axios.get(
          "http://localhost:8000/api/sessions/sessions"
        );

        const userId = localStorage.getItem("userId");
        
        const totalConferences = conferenceResponse.data.length;
        const totalSessions = sessionResponse.data.sessions.length;
        
        let totalParticipants = 0;
        conferenceResponse.data.forEach(conference => {
          totalParticipants += conference.participants ? conference.participants.length : 0;
        });

        const newData = [
          { name: "Conférences", value: totalConferences, color: "#0098A4" },
          { name: "Sessions", value: totalSessions, color: "#3d4d68" },
          { name: "Participants", value: totalParticipants, color: "#227B1B" },
        ];

        setData(newData);
        setTotalItems(totalConferences + totalSessions + totalParticipants);
      } catch (error) {
        console.error("Erreur lors de la récupération des données :", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div
      style={{ marginLeft: "-31px", marginTop: "30px" }}
      className="bg-white-custom shadow rounded-lg p-6 max-w-4xl mx-auto flex pr-10 dark:bg-dark-card dark:text-white"
    >
      <div className="w-1/3 flex justify-center items-center relative">
        <PieChart width={200} height={200}>
          <Pie
            data={data}
            cx={100}
            cy={100}
            innerRadius={50}
            outerRadius={80}
            fill="#8884d8"
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <p
            className="text-gray text-3xl font-bold dark:text-white"
            style={{ marginLeft: "10px", marginTop: "10px" }}
          >
            {totalItems}
          </p>
        </div>
      </div>

      <div className="w-2/3 pl-10">
        <h2
          style={{
            width: "200px",
            marginLeft: "190px",
            marginTop: "-10px",
            marginBottom: "20px",
            fontSize: "18px",
          }}
          className="text-xl font-bold mb-4 text-blue-custom"
        >
          Statistiques regroupées
        </h2>
        <div className="space-y-4 mt-10">
          {data.map((entry, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span
                  style={{ backgroundColor: entry.color }}
                  className="w-3 h-3 rounded-full"
                ></span>
                <span>{entry.name}</span>
              </div>
              <div className="w-3 bg-gray-200 dark:bg-white rounded-full h-2 ml-4">
                <div
                  className="h-2 rounded-full"
                  style={{
                    width: `${(entry.value / Math.max(...data.map(d => d.value))) * 100}%`,
                    backgroundColor: entry.color,
                  }}
                ></div>
              </div>
              <span className="ml-4">{entry.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChartClient;

