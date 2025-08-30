import React, { useState, useEffect } from "react";
import axios from "axios";
import ReminderForm from "../components/ReminderForm";
import ReminderList from "../components/ReminderList";
import './Reminders.css';

function Reminders() {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(false);  // Added loading state

  useEffect(() => {
    const fetchReminders = async () => {
      setLoading(true);  // Set loading to true when fetching reminders
      try {
        const response = await axios.get("http://localhost:5001/api/reminders");
        setReminders(response.data);
      } catch (error) {
        console.error("Error fetching reminders:", error.response?.data || error.message);
        alert('Failed to fetch reminders.');
      } finally {
        setLoading(false);  // Set loading to false after request completes
      }
    };

    fetchReminders();
  }, []);

  const addReminder = async (reminder) => {
    setLoading(true);  // Set loading to true while creating reminder
    try {
      const response = await axios.post("http://localhost:5001/api/reminders", reminder);
      if (response.status === 201) {
        setReminders([...reminders, response.data]);
        alert('Reminder created successfully!');
      } else {
        alert('Failed to create reminder.');
      }
    } catch (error) {
      console.error("Error creating reminder:", error.response?.data || error.message);
      alert('Failed to create reminder.');
    } finally {
      setLoading(false);  // Set loading to false after request completes
    }
  };
  

  const removeReminder = async (index) => {
    const reminderToDelete = reminders[index];
    setLoading(true);  // Set loading to true while deleting reminder
  
    try {
      await axios.delete(`http://localhost:5001/api/reminders/${reminderToDelete._id}`);
      const updatedReminders = reminders.filter((_, i) => i !== index);
      setReminders(updatedReminders);
      alert('Reminder deleted successfully!');
    } catch (error) {
      console.error("Error deleting reminder:", error.response?.data || error.message);
      alert('Failed to delete reminder.');
    } finally {
      setLoading(false);  // Set loading to false after request completes
    }
  };

  return (
    <div className="reminders">
      <ReminderForm addReminder={addReminder} />
      
      {loading ? (
        <div className="loading">Loading...</div> /* Display loading message */
      ) : (
        <ReminderList reminders={reminders} removeReminder={removeReminder} />
      )}
    </div>
  );
}

export default Reminders;
