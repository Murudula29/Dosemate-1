// import React from "react";
 import "./Home.css";
 import { Link } from 'react-router-dom';

 function Home() {
   return (
     <div className="home">
       <header className="home-header">
         <h1>Welcome to DoseMate</h1>
       </header>
 
       <section className="home-features">
         <div className="single-box">
         <Link to="/appointments">
           <img src="appointmentfinal.jpg" alt="Appointments" />
           <div className="overlay"></div>
           <div className="box-desc">
             <h3>APPOINTMENTS</h3>
             <hr />
             <p>
             The Doctor Appointments feature helps schedule and track consultations with reminders for timely visits and organized care
             </p>
           </div>
           </Link>
         </div>
         <div className="single-box">
        
           <img src="carebotfinal.jpg" alt="CareBot" />
           <div className="overlay"></div>
           <div className="box-desc">
             <h3>CAREBOT</h3>
             <hr />
             <p>
             The Doctor Chatbot provides instant medical advice and answers to health queries for quick and reliable support.
             </p>
           </div>
          
         </div>
         <div className="single-box">
         <Link to="/reminders">
           <img src="reminderphoto.jpg" alt="Reminder" />
           <div className="overlay"></div>
           <div className="box-desc">
             <h3>REMINDER</h3>
             <hr />
             <p>
             The Reminders feature ensures timely medication notifications with customizable dosage, frequency, and schedules for better health management.
             </p>
           </div>
           </Link>
         </div>
         <div className="single-box">
         <Link to="/SOS">
           <img src="sosfinal.jpg" alt="SOS" />
           <div className="overlay"></div>
           <div className="box-desc">
             <h3>SOS</h3>
             <hr />
             <p>
             The SOS feature enables users to quickly contact emergency services or predefined contacts during medical emergencies.
             </p>
           </div>
           </Link>
         </div>
       </section>
     </div>
   );
 }
 
 export default Home;