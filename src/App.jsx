// App.jsx
import React from "react";
import AttendanceTracker from "./AttendanceTracker";
import "./App.css"; // Import the CSS

function App() {
  return (
    <div className="app-container">
      <h1>Attendance Tracker</h1>
      <AttendanceTracker />
    </div>
  );
}

export default App;
