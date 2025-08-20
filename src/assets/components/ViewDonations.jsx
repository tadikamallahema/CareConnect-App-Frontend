import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import HandshakeIcon from "@mui/icons-material/Handshake";

const ViewDonations = () => {
  const [donations, setDonations] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const response = await axios.get("http://localhost:8080/alldonations");
        setDonations(response.data);
      } catch (err) {
        setError(err.message || "Error fetching donation data");
        console.error("Axios error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDonations();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#fff", color: "#333" }}>
      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 20px",
          backgroundColor: "#f8f9fa",
          boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
        }}
      >
        <div
          style={{
            fontSize: "34px",
            color: "red",
            fontWeight: "bold",
            display: "flex",
            alignItems: "center",
          }}
        >
          <HandshakeIcon
            style={{
              marginRight: "10px",
              fontSize: "35px",
              color: "red",
            }}
          />
          <span style={{ fontWeight: "bold" }}>CareConnect</span>
        </div>

        <div className="auth-buttons" style={{ display: "flex", gap: "10px" }}>
          <Link to="/admin-dashboard" style={{ textDecoration: "none" }}>
            <button
              style={{
                padding: "10px 20px",
                fontSize: "16px",
                fontWeight: "bold",
                color: "#333",
                backgroundColor: "#fff",
                border: "1px solid #ccc",
                borderRadius: "8px",
                boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
                transition: "background-color 0.3s, color 0.3s, box-shadow 0.3s",
              }}
            >
              Home
            </button>
          </Link>
          <Link to="/login" style={{ textDecoration: "none" }}>
            <button
              style={{
                padding: "10px 20px",
                fontSize: "16px",
                fontWeight: "bold",
                color: "#333",
                backgroundColor: "#fff",
                border: "1px solid #ccc",
                borderRadius: "8px",
                boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
                transition: "background-color 0.3s, color 0.3s, box-shadow 0.3s",
              }}
            >
              Logout
            </button>
          </Link>
        </div>
      </nav>

      {/* Display Error if Any */}
      {error && (
        <div style={{ textAlign: "center", color: "red", marginTop: "20px" }}>
          Error: {error}
        </div>
      )}

      {/* Table to Display Donations */}
      <div>
        <h3 style={{ textAlign: "center", marginTop: "20px" }}>Donation Requests</h3>
        <table
          style={{
            width: "60%",
            margin: "0 auto",
            borderCollapse: "collapse",
            textAlign: "center",
            boxShadow: "0 0 15px rgba(0, 0, 0, 0.1)",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#f2f2f2", padding: "10px" }}>
              <th>Name</th>
              <th>Mobile Number</th>
              <th>Email</th>
              <th>Reason for Donation</th>
              <th>Requested Items</th>
            </tr>
          </thead>
          <tbody>
            {donations && donations.length > 0 ? (
              donations.map((donation, index) => (
                <tr
                  key={index}
                  style={{
                    padding: "10px",
                    border: "1px solid #ddd",
                    backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#fff",
                  }}
                >
                  <td>{donation.dname}</td>
                  <td>{donation.dno}</td>
                  <td>{donation.dmail}</td>
                  <td>{donation.rreason}</td>
                  <td>{donation.ritem}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>No donation requests found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewDonations;
