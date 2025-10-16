// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";

const Home = () => (
  <div className="text-center mt-5">
    <h1>Welcome to Rescue Guide 🚨</h1>
    <p>Your one-stop safety and emergency information hub.</p>
    <Link to="/emergency" className="btn btn-danger mt-3">View Emergency Numbers</Link>
  </div>
);

export default Home;

