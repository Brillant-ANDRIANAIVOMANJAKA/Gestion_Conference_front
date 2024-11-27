import React, { useState, useEffect } from "react";
import { PieChart, Pie, Cell } from "recharts";
import axios from "axios";

const ChartClient = () => {
  const [data, setData] = useState([]);
  const [totalConferences, setTotalConferences] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8000/api/conferences/conferences"
        );
        const userId = localStorage.getItem("userId");
        const userConferences = response.data.filter(
          (conference) => conference.creePar === userId
        );

        const newData = [
          { name: "Conferences", value: userConferences.length, color: "#0098A4" },
          { name: "Sessions", value: 7, color: "#3d4d68" }, 
          { name: "Participants", value: 8, color: "#FF3C0E" }, 
        ];

        setData(newData);
        setTotalConferences(userConferences.length);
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
            {totalConferences}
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
                    width: `${(entry.value / totalConferences) * 100}%`,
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