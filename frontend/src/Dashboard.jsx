import React, { useState,useEffect } from "react";
import axios from "axios";

function Dashboard() {
    const [incidents, setIncidents] = useState([]);
    const Incident = () => {
    
    axios.post("http://localhost:2921/Routes/incident")
     .then((res) => {
        alert("Button Clicked");
        getIncidents()
      })
      .catch((err) => {
        console.log(err);
        alert("Failed");
      });
  };
   const getIncidents = () => {
    axios
      .get("http://localhost:2921/Routes/count")
      .then((res) => {
        setIncidents(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    getIncidents();
  }, []);
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white p-10 rounded-lg shadow-md text-center">
        <h1 className="text-3xl font-bold mb-8">
          Dashboard
        </h1>

        <button
          onClick={Incident}
          className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded"
        >
          Log Incident
        </button>
      </div>
    </div>
  );
}

export default Dashboard;