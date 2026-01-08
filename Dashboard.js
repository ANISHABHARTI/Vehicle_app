import React, { useEffect, useState } from "react";
import data from "../data/data.json";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

function Dashboard({ user, onLogout }) {
  const [dashboardData, setDashboardData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Load data from JSON
  useEffect(() => {
    setDashboardData(data.dashboardData);
  }, []);

  // Handle search + status filter
  const filteredData = dashboardData
    .filter(v => v.vehicleName.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter(v => statusFilter === "All" || v.status === statusFilter);

  // Bar Chart for Usage
  const chartData = {
    labels: filteredData.map(v => v.vehicleName),
    datasets: [
      {
        label: "Vehicle Usage (km)",
        data: filteredData.map(v => parseInt(v.usage)),
        backgroundColor: "rgba(75, 192, 192, 0.6)"
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Vehicle Usage Overview" }
    }
  };

  // Pie Chart for Status
  const activeCount = filteredData.filter(v => v.status === "Active").length;
  const inactiveCount = filteredData.filter(v => v.status === "Inactive").length;

  const statusChartData = {
    labels: ["Active", "Inactive"],
    datasets: [
      {
        data: [activeCount, inactiveCount],
        backgroundColor: ["#3b82f6", "#f87171"]
      }
    ]
  };

  const statusChartOptions = {
    responsive: true,
    plugins: { title: { display: true, text: "Vehicle Status Overview" } }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "'Roboto', sans-serif", maxWidth: "900px", margin: "auto" }}>
      
      {/* Logout Button */}
      <div style={{ textAlign: "right", marginBottom: "10px" }}>
        <button
          onClick={onLogout}
          style={{
            padding: "5px 10px",
            backgroundColor: "#f87171",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>

      <h1>Welcome, {user.email}</h1>
      <h2>Dashboard</h2>

      {/* Search, Filter & Sort */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Search vehicle..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: "5px", flex: "1", minWidth: "150px" }}
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{ padding: "5px" }}
        >
          <option>All</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
        <select
          onChange={(e) => {
            const order = e.target.value;
            const sorted = [...dashboardData].sort((a, b) =>
              order === "Asc" ? a.usage - b.usage : b.usage - a.usage
            );
            setDashboardData(sorted);
          }}
          style={{ padding: "5px" }}
        >
          <option value="Asc">Sort by Usage ↑</option>
          <option value="Desc">Sort by Usage ↓</option>
        </select>
      </div>

      {/* Vehicle List */}
      {filteredData.map((item, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #e5e7eb",
            borderRadius: "10px",
            padding: "15px",
            marginBottom: "15px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
          }}
        >
          <p><strong>Vehicle:</strong> {item.vehicleName}</p>
          <p>
            <strong>Status:</strong>{" "}
            <span style={{
              color: item.status === "Active" ? "#10b981" : "#ef4444",
              fontWeight: "bold",
              marginLeft: "5px"
            }}>
              {item.status}
            </span>
          </p>
          <p><strong>Usage:</strong> {item.usage} km</p>
        </div>
      ))}

      {/* Charts */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", marginTop: "30px" }}>
        <div style={{ flex: 1, minWidth: "300px" }}>
          <Bar data={chartData} options={chartOptions} />
        </div>
        <div style={{ flex: 1, minWidth: "300px" }}>
          <Pie data={statusChartData} options={statusChartOptions} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
