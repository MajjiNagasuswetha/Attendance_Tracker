// AttendanceTracker.jsx
import React, { useState } from "react";

function AttendanceTracker() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");

  // Add a new student
  const addStudent = () => {
    if (name.trim() !== "") {
      setStudents([...students, { id: Date.now(), name, present: false }]);
      setName("");
    }
  };

  // Toggle attendance
  const toggleAttendance = (id) => {
    setStudents(
      students.map((student) =>
        student.id === id
          ? { ...student, present: !student.present }
          : student
      )
    );
  };

  // Delete student
  const deleteStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  return (
    <div>
      {/* Input and Add Button */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button className="add" onClick={addStudent}>
          Add Student
        </button>
      </div>

      {/* Attendance Table */}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Present</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>
                <input
                  type="checkbox"
                  checked={student.present}
                  onChange={() => toggleAttendance(student.id)}
                />
              </td>
              <td>
                <button
                  className="delete"
                  onClick={() => deleteStudent(student.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {students.length === 0 && (
            <tr>
              <td colSpan="3" style={{ textAlign: "center" }}>
                No students added yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AttendanceTracker;
