// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// function ReminderList({ removeReminder }) {
//   const [reminders, setReminders] = useState([]);

//   useEffect(() => {
//     const fetchReminders = async () => {
//       try {
//         const response = await axios.get('http://localhost:5001/api/reminders');
//         setReminders(response.data);
//       } catch (error) {
//         console.error('Error fetching reminders:', error.response?.data || error.message);
//         alert('Failed to fetch reminders.');
//       }
//     };

//     fetchReminders();
//   }, []);

//   const handleRemoveReminder = (index) => {
//     // Optionally, you can add logic to remove the reminder from the server
//     // For now, we'll just remove it from the local state
//     const updatedReminders = reminders.filter((_, i) => i !== index);
//     setReminders(updatedReminders);

//     // If removeReminder is provided, call it
//     if (removeReminder) {
//       removeReminder(index);
//     }
//   };

//   return (
//     <div>
//       <h2>Your Reminders</h2>
//       {reminders.length === 0 ? (
//         <p>No reminders yet.</p>
//       ) : (
//         reminders.map((reminder, index) => (
//           <div key={reminder._id || index} className="reminder-card">
//             <h3>{reminder.name}</h3>
//             {/* <p>Dosage: {reminder.dosage}</p>
//             <p>Frequency: {reminder.frequency}</p>
//             <p>Start Date: {reminder.startDate}</p> */}
//             <p>Phone: {reminder.phone}</p>
//             <p>Time: {new Date(reminder.time).toLocaleString()}</p>
//             <p>Message: {reminder.message}</p>
//             <button onClick={() => handleRemoveReminder(index)}>Delete</button>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }

// export default ReminderList;
import React from "react";

function ReminderList({ reminders, removeReminder }) {
  const handleRemoveReminder = (index) => {
    if (removeReminder) {
      removeReminder(index);
    }
  };

  return (
    <div>
      <h2>Your Reminders</h2>
      {reminders.length === 0 ? (
        <p>No reminders yet.</p>
      ) : (
        reminders.map((reminder, index) => (
          <div key={reminder._id || index} className="reminder-card">
            <h3>{reminder.name}</h3>
            {/* <p>Dosage: {reminder.dosage}</p>
            <p>Frequency: {reminder.frequency}</p>
            <p>Start Date: {reminder.startDate}</p> */}
            <p>Phone: {reminder.phone}</p>
            <p>Time: {new Date(reminder.time).toLocaleString()}</p>
            <p>Message: {reminder.message}</p>
            <button onClick={() => handleRemoveReminder(index)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

export default ReminderList;