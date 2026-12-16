
import React, { useEffect, useState } from "react";
import "./App.css";

import doctor from "./assets/patients/doctor.png";

import heartRate from "./assets/icons/heart-rate.png";
import respiratory from "./assets/icons/respiratory.png";
import temperature from "./assets/icons/temperature.png";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

const API_URL = "https://fedskillstest.coalitiontechnologies.workers.dev";

const API_USERNAME = "coalition";
const API_PASSWORD = "skills-test";

function App() {
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const credentials = btoa(
          `${API_USERNAME}:${API_PASSWORD}`
        );

        const response = await fetch(API_URL, {
          method: "GET",
          headers: {
            Authorization: `Basic ${credentials}`,
            Accept: "application/json",
          },
        });

        if (!response.ok) {
          throw new Error("Unable to fetch patient data");
        }

        const patients = await response.json();

        const jessicaTaylor = patients.find(
          (item) =>
            item.name?.toLowerCase() === "jessica taylor"
        );

        if (!jessicaTaylor) {
          throw new Error("Jessica Taylor not found");
        }

        setPatient(jessicaTaylor);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPatient();
  }, []);

  if (loading) {
    return <div className="loading">Loading Dashboard...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  const diagnosisHistory = patient.diagnosis_history || [];
  const latest = diagnosisHistory[0] || {};

  const bloodPressure = latest.blood_pressure || {};
  const systolic = bloodPressure.systolic || {};
  const diastolic = bloodPressure.diastolic || {};

  const chartLabels = [...diagnosisHistory]
    .reverse()
    .slice(-6)
    .map(
      (item) =>
        `${item.month?.slice(0, 3) || ""} ${item.year || ""}`
    );

  const chartData = {
    labels: chartLabels,
    datasets: [
      {
        label: "Systolic",
        data: [...diagnosisHistory]
          .reverse()
          .slice(-6)
          .map((item) => item.blood_pressure?.systolic?.value || 0),
        borderColor: "#e66ba5",
        backgroundColor: "#e66ba5",
        tension: 0.4,
        pointRadius: 5,
      },
      {
        label: "Diastolic",
        data: [...diagnosisHistory]
          .reverse()
          .slice(-6)
          .map((item) => item.blood_pressure?.diastolic?.value || 0),
        borderColor: "#8268d5",
        backgroundColor: "#8268d5",
        tension: 0.4,
        pointRadius: 5,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        min: 60,
        max: 180,
        ticks: {
          stepSize: 30,
        },
      },
    },
  };

  const respiratoryRate = latest.respiratory_rate || {};
  const bodyTemperature = latest.temperature || {};
  const heartRateValue = latest.heart_rate || {};

  const diagnosticList = patient.diagnostic_list || [];
  const labResults = patient.lab_results || [];

  return (
    <div className="app-shell">

      {/* NAVBAR */}

      <header className="navbar">

        <div className="brand">
          <span className="brand-symbol">✚</span>
          <span>Tech.Care</span>
        </div>

        <nav className="navigation">
          <a href="#overview">Overview</a>
          <a href="#patients" className="active">Patients</a>
          <a href="#schedule">Schedule</a>
          <a href="#message">Message</a>
          <a href="#transactions">Transactions</a>
        </nav>

        <div className="doctor">

          <div className="doctor-avatar">
            <img
              src={doctor}
              alt="Dr. Jose Simmons"
            />
          </div>

          <div>
            <strong>Dr. Jose Simmons</strong>
            <span>General Practitioner</span>
          </div>

        </div>

      </header>

      {/* MAIN DASHBOARD */}

      <main className="dashboard-layout">

        {/* PATIENTS SIDEBAR */}

        <aside className="patients-panel" id="patients">

          <div className="panel-heading">
            <h2>Patients</h2>
            <span>⌕</span>
          </div>

          <div className="patient-row selected">

            <img src={patient.profile_picture} alt="Jessica Taylor" />
            <div className="patient-info">
              <strong>Jessica Taylor</strong>
              <span>
                {patient.gender}, {patient.age}
              </span>
            </div>

            <span>•••</span>

          </div>

        </aside>

        {/* CENTER CONTENT */}

        <section className="main-content">

          <div className="diagnosis-card">

            <h2>Diagnosis History</h2>

            {/* BLOOD PRESSURE */}

            <div className="blood-pressure-section">

              <div className="chart-heading">
                <h3>Blood Pressure</h3>
                <span>Last 6 months ▼</span>
              </div>

              <div className="chart-area">
                <Line
                  data={chartData}
                  options={chartOptions}
                />
              </div>

              <div className="pressure-summary">

                <div className="pressure-item systolic">

                  <span className="pressure-dot"></span>

                  <h4>Systolic</h4>

                  <strong>
                    {systolic.value ?? "--"}
                  </strong>

                  <p>
                    {systolic.level || "No status available"}
                  </p>

                </div>

                <div className="pressure-item diastolic">

                  <span className="pressure-dot"></span>

                  <h4>Diastolic</h4>

                  <strong>
                    {diastolic.value ?? "--"}
                  </strong>

                  <p>
                    {diastolic.level || "No status available"}
                  </p>

                </div>

              </div>

            </div>

            {/* VITAL CARDS */}

            <div className="vitals-grid">

              <div className="vital-card respiratory">

                <div className="vital-icon">
                  <img src={respiratory} alt="Respiratory rate" />
                </div>

                <h3>Respiratory Rate</h3>

                <strong>
                  {respiratoryRate.value ?? "--"} bpm
                </strong>

                <p>
                  {respiratoryRate.level || "No status available"}
                </p>

              </div>

              <div className="vital-card temperature">

                <div className="vital-icon">
                  <img src={temperature} alt="Temperature" />
                </div>

                <h3>Temperature</h3>

                <strong>
                  {bodyTemperature.value ?? "--"} °F
                </strong>

                <p>
                  {bodyTemperature.level || "No status available"}
                </p>

              </div>

              <div className="vital-card heart">

                <div className="vital-icon">
                  <img src={heartRate} alt="Heart rate" />
                </div>

                <h3>Heart Rate</h3>

                <strong>
                  {heartRateValue.value ?? "--"} bpm
                </strong>

                <p>
                  {heartRateValue.level || "No status available"}
                </p>

              </div>

            </div>

          </div>

          {/* DIAGNOSTIC LIST */}

          <div className="diagnostic-card">

            <h2>Diagnostic List</h2>

            <div className="table-container">

              <table>

                <thead>
                  <tr>
                    <th>Problem / Diagnosis</th>
                    <th>Description</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>

                  {diagnosticList.map((item, index) => (
                    <tr key={index}>

                      <td>{item.name}</td>

                      <td>{item.description}</td>

                      <td>
                        <span className="status">
                          {item.status}
                        </span>
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

              {diagnosticList.length === 0 && (
                <p className="empty-message">
                  No diagnostic records available.
                </p>
              )}

            </div>

          </div>

        </section>

        {/* RIGHT PROFILE PANEL */}

        <aside className="profile-panel">

          <div className="profile-card">

           <img
  src={patient.profile_picture}
  className="profile-image"
  alt="Jessica Taylor"
/>
            <h2>{patient.name}</h2>

            <div className="profile-details">

              <div className="detail-row">
                <span className="detail-icon">▦</span>
                <div>
                  <span>Date Of Birth</span>
                  <strong>{patient.date_of_birth}</strong>
                </div>
              </div>

              <div className="detail-row">
                <span className="detail-icon">♀</span>
                <div>
                  <span>Gender</span>
                  <strong>{patient.gender}</strong>
                </div>
              </div>

              <div className="detail-row">
                <span className="detail-icon">☎</span>
                <div>
                  <span>Contact Info</span>
                  <strong>{patient.phone_number}</strong>
                </div>
              </div>

              <div className="detail-row">
                <span className="detail-icon">☎</span>
                <div>
                  <span>Emergency Contacts</span>
                  <strong>{patient.emergency_contact}</strong>
                </div>
              </div>

              <div className="detail-row">
                <span className="detail-icon">▣</span>
                <div>
                  <span>Insurance Provider</span>
                  <strong>{patient.insurance_type}</strong>
                </div>
              </div>

            </div>

            <button className="show-info">
              Show All Information
            </button>

          </div>

          {/* LAB RESULTS */}

          <div className="lab-card">

            <h2>Lab Results</h2>

            {labResults.map((result, index) => (
              <div className="lab-row" key={index}>

                <span>{result}</span>

                <span title="Download">↓</span>

              </div>
            ))}

            {labResults.length === 0 && (
              <p className="empty-message">
                No lab results available.
              </p>
            )}

          </div>

        </aside>

      </main>

    </div>
  );
}

export default App;
