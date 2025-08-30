// import React, { useState } from "react";
// import "./SOS.css";

// function SOS() {
//   const [contact, setContact] = useState("");
//   const [message, setMessage] = useState("");
//   const [location, setLocation] = useState(null);

//   const handleSendAlert = () => {
//     if (!contact || !message) {
//       alert("Please fill in all fields!");
//       return;
//     }
  
//     // Create the SOS data to be sent to the backend
//     const sosData = {
//       phoneNumber: contact,
//       message: message,
//     };
  
//     // Send POST request to the backend /sos endpoint
//     fetch('http://localhost:5001/sos', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(sosData),
//     })
//     .then((response) => response.json())
//     .then((data) => {
//       if (data.status === 'success') {
//         alert(`SOS Alert sent successfully to ${contact} with message: "${message}"`);
//       } else {
//         alert(`Error: ${data.message}`);
//       }
//     })
//     .catch((error) => {
//       console.error('Error sending SOS alert:', error);
//       alert('There was an error sending the SOS alert.');
//     });
//   };
  
//   const fetchLocation = () => {
//     if (!navigator.geolocation) {
//       alert("Geolocation is not supported by your browser.");
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         setLocation(`Lat: ${position.coords.latitude}, Long: ${position.coords.longitude}`);
//       },
//       () => {
//         alert("Unable to fetch location.");
//       }
//     );
//   };

//   return (
//     <div className="sos-container">
//       <h1>SOS Alert</h1>
//       <p>In case of an emergency, use this page to alert your contacts.</p>
//       <div className="form-group">
//         <label htmlFor="contact">Emergency Contact</label>
//         <input
//           type="text"
//           id="contact"
//           placeholder="Enter contact number"
//           value={contact}
//           onChange={(e) => setContact(e.target.value)}
//         />
//       </div>
//       <div className="form-group">
//         <label htmlFor="message">Message</label>
//         <textarea
//           id="message"
//           placeholder="Enter your emergency message"
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//         />
//       </div>
//       <div className="form-group">
//         <button onClick={fetchLocation} className="location-btn">
//           Share My Location
//         </button>
//         {location && <p className="location-display">Location: {location}</p>}
//       </div>
//       <button onClick={handleSendAlert} className="send-alert-btn">
//         Send Alert
//       </button>
//     </div>
//   );
// }

// export default SOS;
import React, { useState } from "react";
import "./SOS.css";

function SOS() {
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [location, setLocation] = useState(null);

  const handleSendAlert = () => {
    if (!contact || !message) {
      alert("Please fill in all fields!");
      return;
    }

    // Append location to the message if available
    const fullMessage = location ? `${message}\nLocation: ${location}` : message;

    // Create the SOS data to be sent to the backend
    const sosData = {
      phoneNumber: contact,
      message: fullMessage,
    };

    // Send POST request to the backend /sos endpoint
    fetch("http://localhost:5001/sos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(sosData),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.status === "success") {
          alert(
            `SOS Alert sent successfully to ${contact} with message: "${fullMessage}"`
          );
        } else {
          alert(`Error: ${data.message}`);
        }
      })
      .catch((error) => {
        console.error("Error sending SOS alert:", error);
        alert("There was an error sending the SOS alert.");
      });
  };

  const fetchLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        // Convert lat/long to a human-readable address
        fetch(
          `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
        )
          .then((res) => res.json())
          .then((data) => {
            if (data.display_name) {
              setLocation(data.display_name);
            } else {
              setLocation(`Lat: ${latitude}, Long: ${longitude}`);
            }
          })
          .catch(() => {
            setLocation(`Lat: ${latitude}, Long: ${longitude}`);
          });
      },
      () => {
        alert("Unable to fetch location.");
      }
    );
  };

  return (
    <div className="sos-container">
      <h1>SOS Alert</h1>
      <p>In case of an emergency, use this page to alert your contacts.</p>
      <div className="form-group">
        <label htmlFor="contact">Emergency Contact</label>
        <input
          type="text"
          id="contact"
          placeholder="Enter contact number"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          placeholder="Enter your emergency message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      <div className="form-group">
        <button onClick={fetchLocation} className="location-btn">
          Share My Location
        </button>
        {location && <p className="location-display">Location: {location}</p>}
      </div>
      <button onClick={handleSendAlert} className="send-alert-btn">
        Send Alert
      </button>
    </div>
  );
}

export default SOS;

