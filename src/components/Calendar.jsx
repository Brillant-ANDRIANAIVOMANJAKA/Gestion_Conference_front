import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const getDaysInMonth = (month, year) => {
  return new Date(year, month + 1, 0).getDate();
};

const getFirstDayOfMonth = (month, year) => {
  return new Date(year, month, 1).getDay();
};

const months = [
  "Janvier",
  "Février",
  "Mars",
  "Avril",
  "Mai",
  "Juin",
  "Juillet",
  "Août",
  "Septembre",
  "Octobre",
  "Novembre",
  "Décembre",
];

const Calendar = () => {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(today.getDate());

  const daysOfWeek = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const daysInMonth = getDaysInMonth(currentMonth, currentYear);
  const firstDayOfMonth =
    (getFirstDayOfMonth(currentMonth, currentYear) + 6) % 7;

  const daysArray = Array.from({ length: firstDayOfMonth }, () => "");
  for (let day = 1; day <= daysInMonth; day++) {
    daysArray.push(day);
  }

  return (
    <div
      className="max-w-md mx-auto bg-white-custom text-gray-custom p-4 rounded-xl shadow-xl dark:bg-dark-card pb-5"
      style={{ width: "25vw", height: "46.5vh", marginTop: "18px" }}
    >
      <div className="flex justify-between items-center mb-4 ">
        <h2 className="text-xl font-bold text-gray-custom dark:text-white">
          {months[currentMonth]} {currentYear}
        </h2>
        <div className="flex space-x-4">
          <button
            onClick={handlePrevMonth}
            className="p-2 bg-blue-custom text-white rounded-full shadow-md hover:bg-vert-custom-hover"
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={handleNextMonth}
            className="p-2 bg-blue-custom text-white rounded-full shadow-md hover:bg-vert-custom-hover"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 text-center text-gray-custom font-semibold mb-4 dark:text-white">
        {daysOfWeek.map((day, index) => (
          <div key={index} className="">
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-2" style={{ marginBottom: "10px" }}>
        {daysArray.map((day, index) => (
          <div
            key={index}
            onClick={() => day && setSelectedDate(day)}
            className={`h-8 flex items-center justify-center rounded-full cursor-pointer dark:text-white 
              ${
                day === selectedDate
                  ? "bg-blue-custom text-white dark:bg-blue-custom hover:bg-vert-custom-hover dark:hover:bg-vert-custom-hover"
                  : "bg-gray-200 text-gray-custom "
              } 
              ${day ? "hover:bg-bg-shadow dark:hover:bg-blue-custom-300" : ""}`}
          >
            {day}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;
