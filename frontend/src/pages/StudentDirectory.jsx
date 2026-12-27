import { useState } from "react";
import { students } from "../data/students";
import "./StudentDirectory.css";

export default function StudentDirectory() {
  const [search, setSearch] = useState("");

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.rollNo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="student-directory">
      <h1>Student Directory</h1>
      <p>II B.Tech AI & DS – Section B</p>

      <input
        type="text"
        placeholder="Search by name or roll number..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h3>Total Students: {students.length}</h3>

      <div className="student-list">
        {filteredStudents.map((student) => (
          <div className="student-card" key={student.rollNo}>
            <div>
              <h3>{student.name}</h3>
              <p>{student.rollNo}</p>
            </div>
            <span>Section {student.section}</span>
          </div>
        ))}
      </div>

      {filteredStudents.length === 0 && <p>No students found.</p>}
    </div>
  );
}