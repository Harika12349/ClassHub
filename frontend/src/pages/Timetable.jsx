

import { CalendarDays, Clock, GraduationCap } from "lucide-react";
import "./Timetable.css";

export const subjects = {
  IDS: {
    name: "Introduction to Data Science",
    faculty: "Mr. P Rohith (1551)",
  },
  ADD: {
    name: "Full Stack Development - I",
    faculty: "Mr. A Venkata Ramana (1234), Mrs. M Mounika (1610)",
  },
  SMDS: {
    name: "Statistical Methods for Data Science",
    faculty: "Mrs. A S Lavanya (1631)",
  },
  AI: {
    name: "Artificial Intelligence",
    faculty: "Mr. G Raviteja (1400)",
  },
  DLCO: {
    name: "Digital Logic & Computer Organization",
    faculty: "Dr. Anilkumar P (69)",
  },
  DTI: {
    name: "Design Thinking & Innovation",
    faculty: "Mr. Udaykiran Reddy (1671)",
  },
  MEFA: {
    name: "Managerial Economics and Financial Analysis",
    faculty: "Mrs. T Hima Bindu (199)",
  },
  APT: {
    name: "Aptitude",
    faculty: "Mr. H Yasin (1646)",
  },
  RESO: {
    name: "Reasoning",
    faculty: "Mr. Jayachandra (1114)",
  },
  COMM: {
    name: "Communication",
    faculty: "Mr. M Sasikumar (1663)",
  },
  TECH: {
    name: "Technical",
    faculty: "Mr. M Karthik (1407)",
  },
  "TECH-L": {
    name: "Technical Lab",
    faculty: "Mr. M Karthik (1407)",
  },
  "AI LAB": {
    name: "Artificial Intelligence Lab",
    faculty: "Mr. A Venkata Ramana (1234), Mr. G Raviteja (1400)",
  },
  "DSP LAB": {
    name: "Data Science using Python Lab",
    faculty: "Mrs. K Sireesha (1450), Mr. P Rohith (1551)",
  },
  "AIT&A": {
    name: "AI Tools & Applications Lab",
    faculty: "Dr. K Lokesh (104), Mr. P Rohith (1551)",
  },
};

// Daily schedule with actual period timings.
export const dailySchedule = {
  Monday: [
    { code: "IDS", time: "9:30 AM – 10:20 AM" },
    { code: "ADD", time: "10:20 AM – 11:10 AM" },
    { code: "SMDS", time: "11:20 AM – 12:10 PM" },
    { code: "AI", time: "12:10 PM – 1:00 PM" },
    { code: "DTI", time: "1:50 PM – 2:40 PM" },
    { code: "IDS", time: "2:40 PM – 3:30 PM" },
    { code: "DLCO", time: "3:30 PM – 4:20 PM" },
  ],

  Tuesday: [
    { code: "SMDS", time: "9:30 AM – 10:20 AM" },
    { code: "DTI", time: "10:20 AM – 11:10 AM" },
    { code: "DLCO", time: "11:20 AM – 12:10 PM" },
    { code: "APT", time: "12:10 PM – 1:00 PM" },
    { code: "TECH", time: "1:50 PM – 2:40 PM" },
    { code: "MEFA", time: "2:40 PM – 3:30 PM" },
    { code: "AI", time: "3:30 PM – 4:20 PM" },
  ],

  Wednesday: [
    { code: "TECH-L", time: "9:30 AM – 10:20 AM" },
    { code: "AI LAB", time: "10:20 AM – 1:00 PM" },
    { code: "SMDS", time: "1:50 PM – 2:40 PM" },
    { code: "DLCO", time: "2:40 PM – 3:30 PM" },
    { code: "COMM", time: "3:30 PM – 4:20 PM" },
  ],

  Thursday: [
    { code: "DLCO", time: "9:30 AM – 10:20 AM" },
    { code: "IDS", time: "10:20 AM – 11:10 AM" },
    { code: "RESO", time: "11:20 AM – 12:10 PM" },
    { code: "MEFA", time: "12:10 PM – 1:00 PM" },
    { code: "AI", time: "1:50 PM – 2:40 PM" },
    { code: "COMM", time: "2:40 PM – 3:30 PM" },
    { code: "SMDS", time: "3:30 PM – 4:20 PM" },
  ],

  Friday: [
    { code: "DSP LAB", time: "9:30 AM – 12:10 PM" },
    { code: "AI", time: "12:10 PM – 1:00 PM" },
    { code: "DLCO", time: "1:50 PM – 2:40 PM" },
    { code: "AI", time: "2:40 PM – 3:30 PM" },
    { code: "IDS", time: "3:30 PM – 4:20 PM" },
  ],

  Saturday: [
    { code: "IDS", time: "9:30 AM – 10:20 AM" },
    { code: "SMDS", time: "10:20 AM – 11:10 AM" },
    { code: "MEFA", time: "11:20 AM – 12:10 PM" },
    { code: "DTI", time: "12:10 PM – 1:00 PM" },
    { code: "AIT&A", time: "1:50 PM – 4:20 PM" },
  ],
};

// Used by the full weekly timetable.
export const weeklySchedule = {
  Monday: ["IDS", "ADD", "SMDS", "AI", "DTI", "IDS", "DLCO"],
  Tuesday: ["SMDS", "DTI", "DLCO", "APT", "TECH", "MEFA", "AI"],
  Wednesday: ["TECH-L", "AI LAB", "SMDS", "DLCO", "COMM"],
  Thursday: ["DLCO", "IDS", "RESO", "MEFA", "AI", "COMM", "SMDS"],
  Friday: ["DSP LAB", "AI", "DLCO", "AI", "IDS"],
  Saturday: ["IDS", "SMDS", "MEFA", "DTI", "AIT&A"],
};

const periods = [
  { time: "9:30 – 10:20", label: "PERIOD 1" },
  { time: "10:20 – 11:10", label: "PERIOD 2" },
  { time: "11:20 – 12:10", label: "PERIOD 3" },
  { time: "12:10 – 1:00", label: "PERIOD 4" },
  { time: "1:50 – 2:40", label: "PERIOD 5" },
  { time: "2:40 – 3:30", label: "PERIOD 6" },
  { time: "3:30 – 4:20", label: "PERIOD 7" },
];

function Subject({ code }) {
  const subject = subjects[code];

  return (
    <div className="subject-cell">
      <strong>{code === "ADD" ? "ADD-ON" : code}</strong>
      <span>{subject?.name}</span>
      <small>{subject?.faculty}</small>
    </div>
  );
}

function Timetable() {
  return (
    <div className="timetable-page">
      <div className="timetable-heading">
        <div>
          <span className="eyebrow">MTIET · ACADEMIC YEAR 2026–27</span>
          <h2>Class Timetable</h2>
          <p>II B.Tech · II Semester · AI & DS · Section B</p>
        </div>

        <div className="timetable-icon">
          <CalendarDays size={28} />
        </div>
      </div>

      <div className="timetable-info">
        <div>
          <GraduationCap size={19} />
          <span>Class Teacher: <strong>Mrs. K Sireesha</strong></span>
        </div>

        <div>
          <Clock size={19} />
          <span>Lecture Hall: <strong>301</strong></span>
        </div>
      </div>

      <div className="effective-date">
        Effective from 07 December 2026
      </div>

      <div className="official-timetable">
        <table>
          <thead>
            <tr>
              <th>DAY</th>

              {periods.slice(0, 2).map((p) => (
                <th key={p.label}>
                  {p.label}<small>{p.time}</small>
                </th>
              ))}

              <th className="break-heading">
                BREAK<small>11:10 – 11:20</small>
              </th>

              {periods.slice(2, 4).map((p) => (
                <th key={p.label}>
                  {p.label}<small>{p.time}</small>
                </th>
              ))}

              <th className="lunch-heading">
                LUNCH<small>1:00 – 1:50</small>
              </th>

              {periods.slice(4).map((p) => (
                <th key={p.label}>
                  {p.label}<small>{p.time}</small>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            <tr>
              <th>MON</th>
              <td><Subject code="IDS" /></td>
              <td><Subject code="ADD" /></td>
              <td className="break-cell">BREAK</td>
              <td><Subject code="SMDS" /></td>
              <td><Subject code="AI" /></td>
              <td className="lunch-cell">LUNCH</td>
              <td><Subject code="DTI" /></td>
              <td><Subject code="IDS" /></td>
              <td><Subject code="DLCO" /></td>
            </tr>

            <tr>
              <th>TUE</th>
              <td><Subject code="SMDS" /></td>
              <td><Subject code="DTI" /></td>
              <td className="break-cell">BREAK</td>
              <td><Subject code="DLCO" /></td>
              <td><Subject code="APT" /></td>
              <td className="lunch-cell">LUNCH</td>
              <td><Subject code="TECH" /></td>
              <td><Subject code="MEFA" /></td>
              <td><Subject code="AI" /></td>
            </tr>

            <tr>
              <th>WED</th>
              <td><Subject code="TECH-L" /></td>
              <td colSpan={4}><Subject code="AI LAB" /></td>
              <td className="lunch-cell">LUNCH</td>
              <td><Subject code="SMDS" /></td>
              <td><Subject code="DLCO" /></td>
              <td><Subject code="COMM" /></td>
            </tr>

            <tr>
              <th>THU</th>
              <td><Subject code="DLCO" /></td>
              <td><Subject code="IDS" /></td>
              <td className="break-cell">BREAK</td>
              <td><Subject code="RESO" /></td>
              <td><Subject code="MEFA" /></td>
              <td className="lunch-cell">LUNCH</td>
              <td><Subject code="AI" /></td>
              <td><Subject code="COMM" /></td>
              <td><Subject code="SMDS" /></td>
            </tr>

            <tr>
              <th>FRI</th>
              <td colSpan={4}><Subject code="DSP LAB" /></td>
              <td><Subject code="AI" /></td>
              <td className="lunch-cell">LUNCH</td>
              <td><Subject code="DLCO" /></td>
              <td><Subject code="AI" /></td>
              <td><Subject code="IDS" /></td>
            </tr>

            <tr>
              <th>SAT</th>
              <td><Subject code="IDS" /></td>
              <td><Subject code="SMDS" /></td>
              <td className="break-cell">BREAK</td>
              <td><Subject code="MEFA" /></td>
              <td><Subject code="DTI" /></td>
              <td className="lunch-cell">LUNCH</td>
              <td colSpan={3}><Subject code="AIT&A" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="timetable-note">
        Scroll horizontally to view all periods on smaller screens.
      </p>

      <section className="subject-directory">
        <div className="subject-directory-heading">
          <span className="eyebrow">SUBJECT REFERENCE</span>
          <h2>Subjects & Faculty</h2>
          <p>Official subject names and faculty details.</p>
        </div>

        {Object.entries(subjects).map(([code, subject]) => (
          <div className="faculty-row" key={code}>
            <div className="faculty-code">{code}</div>

            <div className="faculty-details">
              <strong>{subject.name}</strong>
              <span>{subject.faculty}</span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Timetable;
