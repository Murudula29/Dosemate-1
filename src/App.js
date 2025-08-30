import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import Home from "./pages/Home";
import Reminders from "./pages/Reminders";
import SOS from "./pages/SOS";
import Appointments from "./pages/Appointments";
import "./App.css";

// Dashboard Component
//const Dashboard = () => <div><h2>Welcome to your Dashboard</h2></div>;

function App() {
  return (
    <div className="app">
      <Navbar />
      <div className="content">
        <Routes>
          {/* <Route path="/" element={<Dashboard />} /> */}
          <Route path="/" element={<Home />} />
          <Route path="/reminders" element={<Reminders />} />
          <Route path="/SOS" element={<SOS />} />
          <Route path="/appointments" element={<Appointments />} />
        </Routes>
      </div>
      <Chatbot />
      <Footer />
    </div>
  );
}

export default App;
