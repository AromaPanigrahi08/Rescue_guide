// src/pages/Emergency.jsx
import React from "react";
import { emergencyData } from "../data/Emergencydata";

const Emergency = () => (
  <div className="container mt-5">
    <h2 className="text-center mb-4">🚨 Emergency Contacts</h2>
    <div className="row justify-content-center">
      {emergencyData.map((item, index) => (
        <div key={index} className="col-md-3 card text-center m-2 p-3 shadow-sm">
          <h3>{item.icon} {item.category}</h3>
          <p>📞 {item.number}</p>
          <a href={`tel:${item.number}`} className="btn btn-danger">Call Now</a>
        </div>
      ))}
    </div>
  </div>
);

export default Emergency;

