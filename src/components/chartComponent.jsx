import React, { useState, useEffect } from "react";
import axios from "axios";
import { PieChart, Pie, Cell } from "recharts";

const ChartComponent = () => {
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
        const utilisateurs = utilisateurResponse.data;
        const utilisateursCount = utilisateurs.filter(
          (u) => u.role === "utilisateur"
        ).length;
        const moderateursCount = utilisateurs.filter(
          (u) => u.role === "moderateur"
        ).length;

        setTotalUtilisateurs(utilisateursCount);
        setTotalModerateurs(moderateursCount);

        const sessionResponse = await axios.get(
          "http://localhost:8000/api/sessions/sessions"
        );
        setTotalSessions(sessionResponse.data.sessions.length);
      } catch (error) {
        console.error("Erreur lors de la récupération des données :", error);
      }
    };

    fetchData();
  }, []);

  const data = [
    { name: "Utilisateurs", value: totalUtilisateurs, color: "#66BB6A" },
    { name: "Conférences", value: totalConferences, color: "#0098A4" },
    { name: "Sessions", value: totalSessions, color: "#3d4d68" },
    { name: "Modérateurs", value: totalModerateurs, color: "#FF3C0E" },
  ];

  const totalSum =
    totalConferences + totalUtilisateurs + totalSessions + totalModerateurs;

  return (
    <div
      style={{ marginLeft: "-31px", marginTop: "30px" }}
      className="bg-white-custom shadow rounded-xl p-6 max-w-4xl mx-auto flex pr-10 dark:bg-dark-card dark:text-white"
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
          <p className="text-gray text-3xl font-bold dark:text-white mt-3 ml-3">
            {totalSum}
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
          className="text-xl font-bold mb-4 text-blue-custom "
        >
          Statistique Regroupée
        </h2>
        <div className="space-y-4">
          {data.map((entry, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span
                  style={{ backgroundColor: entry.color }}
                  className="w-3 h-3 rounded-full"
                ></span>
                <span>{entry.name}</span>
              </div>
              <div className="w-1/2 bg-gray-200 dark:bg-white rounded-full h-2 ml-4">
                <div
                  className="h-2 rounded-full"
                  style={{
                    width: `${(entry.value / totalSum) * 100}%`,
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

export default ChartComponent;
