// import React, { useState } from 'react';
// import axios from 'axios';

// function ReminderForm({ addReminder }) {
//   const [formData, setFormData] = useState({
//     name: '',
//     frequency: '',
//     phone: '',
//     time: '',
//     message: '',
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       // If you want to use the addReminder function, you can call it here
//       if (addReminder) {
//         addReminder(formData);
//       }

//       // Send data to the server
//       const response = await axios.post('http://localhost:5001/api/reminders', formData);
//       //alert('Reminder created successfully!');
//       setFormData({
//         name: '',
//         frequency: '',
//         phone: '',
//         time: '',
//         message: '',
//       });
//     } catch (error) {
//       console.error('Error creating reminder:', error.response?.data || error.message);
//       alert('Failed to create reminder.');
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
//       <div>
//         <label>Medicine Name:</label>
//         <input
//           type="text"
//           name="name"
//           placeholder="Medicine Name"
//           value={formData.name}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <br/>
//       <div>
//         <label>Frequency:</label>
//         <input
//           type="text"
//           name="frequency"
//           placeholder="Frequency (e.g., daily)"
//           value={formData.frequency}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <br/>
//       <div>
//         <label>Phone:</label>
//         <input
//           type="text"
//           name="phone"
//           value={formData.phone}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <br/>
//       <div>
//         <label>Time:</label>
//         <input
//           type="datetime-local"
//           name="time"
//           value={formData.time}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <br/>
//       <div>
//         <label>Message:</label>
//         <textarea
//           name="message"
//           value={formData.message}
//           onChange={handleChange}
//           required
//         ></textarea>
//       </div>
//       <button type="submit" 
     
//       >Create Reminder</button>
//     </form>
//   );
// }

// export default ReminderForm;
import React, { useState } from "react";

function ReminderForm({ addReminder }) {
  const [formData, setFormData] = useState({
    name: "",
    frequency: "",
    phone: "",
    time: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Use the addReminder function to handle creating the reminder
    if (addReminder) {
      addReminder(formData);
    }

    // Reset the form fields after submission
    setFormData({
      name: "",
      frequency: "",
      phone: "",
      time: "",
      message: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <div>
        <label>Medicine Name:</label>
        <input
          type="text"
          name="name"
          placeholder="Medicine Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>
      <br/>
      <div>
        <label>Frequency:</label>
        <input
          type="text"
          name="frequency"
          placeholder="Frequency (e.g., daily)"
          value={formData.frequency}
          onChange={handleChange}
          required
        />
      </div>
      <br/>
      <div>
        <label>Phone:</label>
        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />
      </div>
      <br/>
      <div>
        <label>Time:</label>
        <input
          type="datetime-local"
          name="time"
          value={formData.time}
          onChange={handleChange}
          required
        />
      </div>
      <br/>
      <div>
        <label>Message:</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
        ></textarea>
      </div>
      <button type="submit">Create Reminder</button>
    </form>
  );
}

export default ReminderForm;