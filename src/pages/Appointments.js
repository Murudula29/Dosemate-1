import React, { useState, useEffect } from "react";
import "./Appointments.css";

function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [formData, setFormData] = useState({ date: "", time: "", doctor: "", phone: "" });
  const [editingAppointment, setEditingAppointment] = useState(null);
  const [deleteMessage, setDeleteMessage] = useState(""); // New state for deletion message

  // Fetch appointments when the component mounts
  useEffect(() => {
    fetch("http://localhost:5001/api/appointments")
      .then((response) => response.json())
      .then((data) => {
        setAppointments(data);
      })
      .catch((error) => {
        console.error("Error fetching appointments:", error);
      });
  }, []);

  // Add a new appointment
  const handleAddAppointment = () => {
    if (formData.date && formData.time && formData.doctor && formData.phone) {
      fetch("http://localhost:5001/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })
        .then((response) => response.json())
        .then((data) => {
          console.log("Appointment created:", data);
          setAppointments([...appointments, data]);
          setFormData({ date: "", time: "", doctor: "", phone: "" });
        })
        .catch((error) => {
          console.error("Error creating appointment:", error);
        });
    } else {
      alert("All fields are required!");
    }
  };

  // Update an existing appointment
  const handleUpdateAppointment = (appointmentId) => {
    if (formData.date && formData.time && formData.doctor && formData.phone) {
      fetch(`http://localhost:5001/api/appointments/${appointmentId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })
        .then((response) => response.json())
        .then((data) => {
          console.log("Appointment updated:", data);
          setAppointments(
            appointments.map((appt) =>
              appt._id === appointmentId ? { ...appt, ...formData } : appt
            )
          );
          setFormData({ date: "", time: "", doctor: "", phone: "" });
          setEditingAppointment(null);
        })
        .catch((error) => {
          console.error("Error updating appointment:", error);
        });
    } else {
      alert("All fields are required!");
    }
  };

  // Delete an appointment
  const handleDeleteAppointment = (appointmentId) => {
    fetch(`http://localhost:5001/api/appointments/${appointmentId}`, {
      method: "DELETE",
    })
      .then(() => {
        setAppointments(appointments.filter((appointment) => appointment._id !== appointmentId));
        setDeleteMessage("Your reminder has been deleted successfully!"); // Set success message
        setTimeout(() => setDeleteMessage(""), 3000); // Clear message after 3 seconds
      })
      .catch((error) => {
        console.error("Error deleting appointment:", error);
      });
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Set the form data to edit an existing appointment
  const handleEditClick = (appointment) => {
    setFormData({
      date: appointment.date,
      time: appointment.time,
      doctor: appointment.doctor,
      phone: appointment.phone,
    });
    setEditingAppointment(appointment._id);
  };

  return (
    <div className="appointments-container">
      <h1>Manage Your Appointments</h1>
      <div className="appointment-form">
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleInputChange}
        />
        <input
          type="time"
          name="time"
          value={formData.time}
          onChange={handleInputChange}
        />
        <input
          type="text"
          name="doctor"
          placeholder="Doctor's Name"
          value={formData.doctor}
          onChange={handleInputChange}
        />
        <input
          type="text"
          name="phone"
          placeholder="Your Phone Number"
          value={formData.phone}
          onChange={handleInputChange}
        />
        {editingAppointment ? (
          <button onClick={() => handleUpdateAppointment(editingAppointment)}>Update</button>
        ) : (
          <button onClick={handleAddAppointment}>Add</button>
        )}
      </div>

      {/* Display the delete success message */}
      {deleteMessage && <div className="delete-message">{deleteMessage}</div>}

      <ul className="appointment-list">
        {appointments.map((appt) => (
          <li key={appt._id} className="appointment-item">
            <span>
              {appt.date} at {appt.time} with Dr. {appt.doctor}
            </span>
            <button onClick={() => handleEditClick(appt)}>Edit</button>
            <button onClick={() => handleDeleteAppointment(appt._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Appointments;
