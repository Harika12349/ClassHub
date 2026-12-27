
import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  ClipboardCheck,
  Users,
  CheckCircle2,
  XCircle,
  Save,
  ChevronLeft,
  ChevronRight,
  Search,
  BookOpen,
  Clock,
  Info,
} from "lucide-react";

import { students } from "../data/students";
import "./Attendance.css";

const STORAGE_KEY = "classhub_attendance_records";

const subjects = [
  { code: "IDS", name: "Introduction to Data Science" },
  { code: "SMDS", name: "Statistical Methods for Data Science" },
  { code: "AI", name: "Artificial Intelligence" },
  { code: "DLCO", name: "Digital Logic and Computer Organization" },
  { code: "MEFA", name: "Managerial Economics and Financial Analysis" },
  { code: "DTI", name: "Design Thinking and Innovation" },
];

const periods = [
  "Period 1",
  "Period 2",
  "Period 3",
  "Period 4",
  "Period 5",
  "Period 6",
];

const readRecords = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

function Attendance({ role = "student" }) {
  const isFaculty = role === "faculty";

  const rollNumber =
    localStorage.getItem("classhub_roll_number") || "";

  const studentName =
    localStorage.getItem("classhub_student_name") || "Student";

  const [records, setRecords] = useState(readRecords);

  const [selectedDate, setSelectedDate] = useState(
    formatDate(new Date())
  );

  const [selectedSubject, setSelectedSubject] = useState("IDS");
  const [selectedPeriod, setSelectedPeriod] = useState("Period 1");

  const [attendance, setAttendance] = useState({});
  const [search, setSearch] = useState("");
  const [month, setMonth] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(
    formatDate(new Date())
  );

  const [message, setMessage] = useState("");

  useEffect(() => {
    const refresh = () => setRecords(readRecords());

    window.addEventListener("storage", refresh);
    window.addEventListener("focus", refresh);

    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  const sessionRecords = records.filter(
    (record) =>
      record.date === selectedDate &&
      record.subject === selectedSubject &&
      record.period === selectedPeriod
  );

  useEffect(() => {
    const savedAttendance = {};

    sessionRecords.forEach((record) => {
      savedAttendance[record.rollNumber] = record.status;
    });

    setAttendance(savedAttendance);
  }, [selectedDate, selectedSubject, selectedPeriod, records]);

  const filteredStudents = useMemo(() => {
    return students.filter((student) =>
      `${student.name} ${student.rollNo}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [search]);

  const markAll = (status) => {
    const updated = {};

    students.forEach((student) => {
      updated[student.rollNo] = status;
    });

    setAttendance(updated);
  };

  const saveAttendance = () => {
    if (new Date(selectedDate + "T00:00:00") > new Date(formatDate(new Date()) + "T00:00:00")) {
      setMessage("Future attendance cannot be marked.");
      return;
    }

    const missing = students.filter(
      (student) => !attendance[student.rollNo]
    );

    if (missing.length > 0) {
      setMessage(
        `Please mark attendance for all students. ${missing.length} remaining.`
      );
      return;
    }

    const otherRecords = records.filter(
      (record) =>
        !(
          record.date === selectedDate &&
          record.subject === selectedSubject &&
          record.period === selectedPeriod
        )
    );

    const newRecords = students.map((student) => ({
      rollNumber: student.rollNo,
      studentName: student.name,
      date: selectedDate,
      subject: selectedSubject,
      period: selectedPeriod,
      status: attendance[student.rollNo],
    }));

    const updatedRecords = [...otherRecords, ...newRecords];

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedRecords)
    );

    setRecords(updatedRecords);
    setMessage("Attendance saved successfully!");
  };

  const myRecords = records.filter(
    (record) =>
      record.rollNumber?.toUpperCase() === rollNumber.toUpperCase()
  );

  const presentClasses = myRecords.filter(
    (record) => record.status === "Present"
  ).length;

  const absentClasses = myRecords.filter(
    (record) => record.status === "Absent"
  ).length;

  const totalClasses = presentClasses + absentClasses;

  const percentage =
    totalClasses > 0
      ? Math.round((presentClasses / totalClasses) * 100)
      : 0;

  const subjectSummary = subjects.map((subject) => {
    const subjectRecords = myRecords.filter(
      (record) => record.subject === subject.code
    );

    const present = subjectRecords.filter(
      (record) => record.status === "Present"
    ).length;

    const total = subjectRecords.length;

    return {
      ...subject,
      present,
      total,
      percentage:
        total > 0 ? Math.round((present / total) * 100) : 0,
    };
  });

  const calendarDays = useMemo(() => {
    const year = month.getFullYear();
    const monthIndex = month.getMonth();

    const firstDay = new Date(year, monthIndex, 1).getDay();
    const totalDays = new Date(year, monthIndex + 1, 0).getDate();

    return [
      ...Array(firstDay).fill(null),
      ...Array.from({ length: totalDays }, (_, index) => index + 1),
    ];
  }, [month]);

  const getDayStatus = (day) => {
    if (!day) return "";

    const date = formatDate(
      new Date(month.getFullYear(), month.getMonth(), day)
    );

    const dateObject = new Date(date + "T00:00:00");

    if (dateObject > new Date(formatDate(new Date()) + "T00:00:00")) {
      return "future";
    }

    if (dateObject.getDay() === 0) {
      return "holiday";
    }

    const dayRecords = myRecords.filter(
      (record) => record.date === date
    );

    if (dayRecords.length === 0) {
      return "pending";
    }

    if (dayRecords.some((record) => record.status === "Present")) {
      return "present";
    }

    return "absent";
  };

  const selectedDayRecords = myRecords.filter(
    (record) => record.date === selectedDay
  );

  const changeMonth = (amount) => {
    setMonth(
      new Date(month.getFullYear(), month.getMonth() + amount, 1)
    );
  };

  if (isFaculty) {
    return (
      <div className="attendance-page">
        <div className="attendance-heading">
          <div>
            <span className="panel-eyebrow">CLASS MANAGEMENT</span>
            <h2>Attendance Management</h2>
            <p>Mark and manage attendance for your students.</p>
          </div>

          <div className="attendance-main-icon">
            <ClipboardCheck size={30} />
          </div>
        </div>

        <div className="attendance-stats">
          <div className="attendance-card primary-card">
            <div className="attendance-card-icon">
              <Users size={22} />
            </div>
            <span>Total Students</span>
            <h1>{students.length}</h1>
            <small>Section B</small>
          </div>

          <div className="attendance-card">
            <div className="attendance-card-icon green-icon">
              <CheckCircle2 size={22} />
            </div>
            <span>Marked Present</span>
            <h1>
              {Object.values(attendance).filter(
                (value) => value === "Present"
              ).length}
            </h1>
            <small>Selected class</small>
          </div>

          <div className="attendance-card">
            <div className="attendance-card-icon orange-icon">
              <XCircle size={22} />
            </div>
            <span>Marked Absent</span>
            <h1>
              {Object.values(attendance).filter(
                (value) => value === "Absent"
              ).length}
            </h1>
            <small>Selected class</small>
          </div>
        </div>

        <section className="attendance-section">
          <div className="attendance-section-heading">
            <span className="panel-eyebrow">ATTENDANCE SESSION</span>
            <h2>Select Class Details</h2>
          </div>

          <div className="attendance-controls">
            <label>
              <span><CalendarDays size={16} /> Date</span>
              <input
                type="date"
                value={selectedDate}
                max={formatDate(new Date())}
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                  setMessage("");
                }}
              />
            </label>

            <label>
              <span><BookOpen size={16} /> Subject</span>
              <select
                value={selectedSubject}
                onChange={(e) => {
                  setSelectedSubject(e.target.value);
                  setMessage("");
                }}
              >
                {subjects.map((subject) => (
                  <option key={subject.code} value={subject.code}>
                    {subject.code} - {subject.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span><Clock size={16} /> Period</span>
              <select
                value={selectedPeriod}
                onChange={(e) => {
                  setSelectedPeriod(e.target.value);
                  setMessage("");
                }}
              >
                {periods.map((period) => (
                  <option key={period}>{period}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="attendance-session-info">
            <Info size={18} />
            <span>
              Existing records for this session will be loaded.
              You can correct them and save again.
            </span>
          </div>

          <div className="attendance-student-toolbar">
            <div>
              <h3>Student List</h3>
              <p>{students.length} students in Section B</p>
            </div>

            <div className="attendance-search">
              <Search size={17} />
              <input
                placeholder="Search student..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="attendance-bulk-actions">
            <button onClick={() => markAll("Present")}>
              <CheckCircle2 size={16} /> Mark All Present
            </button>

            <button onClick={() => markAll("Absent")}>
              <XCircle size={16} /> Mark All Absent
            </button>
          </div>

          <div className="attendance-student-list">
            {filteredStudents.map((student, index) => (
              <div className="attendance-student-row" key={student.rollNo}>
                <div className="attendance-student-details">
                  <div className="attendance-student-avatar">
                    {student.name.charAt(0)}
                  </div>

                  <div>
                    <strong>{student.name}</strong>
                    <span>{student.rollNo}</span>
                  </div>
                </div>

                <div className="attendance-mark-buttons">
                  <button
                    className={
                      attendance[student.rollNo] === "Present"
                        ? "mark-present selected"
                        : "mark-present"
                    }
                    onClick={() =>
                      setAttendance((previous) => ({
                        ...previous,
                        [student.rollNo]: "Present",
                      }))
                    }
                  >
                    <CheckCircle2 size={16} />
                    Present
                  </button>

                  <button
                    className={
                      attendance[student.rollNo] === "Absent"
                        ? "mark-absent selected"
                        : "mark-absent"
                    }
                    onClick={() =>
                      setAttendance((previous) => ({
                        ...previous,
                        [student.rollNo]: "Absent",
                      }))
                    }
                  >
                    <XCircle size={16} />
                    Absent
                  </button>
                </div>
              </div>
            ))}

            {filteredStudents.length === 0 && (
              <p className="attendance-empty">
                No students found.
              </p>
            )}
          </div>

          <div className="attendance-save-area">
            {message && (
              <p className="attendance-message">{message}</p>
            )}

            <button
              className="attendance-save-button"
              onClick={saveAttendance}
            >
              <Save size={18} />
              Save Attendance
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="attendance-page">
      <div className="attendance-heading">
        <div>
          <span className="panel-eyebrow">MY ACADEMICS</span>
          <h2>My Attendance</h2>
          <p>Welcome, {studentName}. Track your class attendance.</p>
        </div>

        <div className="attendance-main-icon">
          <ClipboardCheck size={30} />
        </div>
      </div>

      <div className="attendance-stats">
        <div className="attendance-card primary-card">
          <div className="attendance-card-icon">
            <ClipboardCheck size={22} />
          </div>
          <span>Attendance Percentage</span>
          <h1>{percentage}%</h1>
          <small>{presentClasses} present out of {totalClasses} classes</small>
        </div>

        <div className="attendance-card">
          <div className="attendance-card-icon green-icon">
            <CheckCircle2 size={22} />
          </div>
          <span>Present Classes</span>
          <h1>{presentClasses}</h1>
          <small>Classes attended</small>
        </div>

        <div className="attendance-card">
          <div className="attendance-card-icon orange-icon">
            <XCircle size={22} />
          </div>
          <span>Absent Classes</span>
          <h1>{absentClasses}</h1>
          <small>Classes missed</small>
        </div>
      </div>

      <section className="attendance-section attendance-calendar-section">
        <div className="attendance-section-heading">
          <span className="panel-eyebrow">MONTHLY OVERVIEW</span>
          <h2>Attendance Calendar</h2>
        </div>

        <div className="calendar-header">
          <button onClick={() => changeMonth(-1)}>
            <ChevronLeft size={20} />
          </button>

          <h3>
            {month.toLocaleDateString("en-IN", {
              month: "long",
              year: "numeric",
            })}
          </h3>

          <button onClick={() => changeMonth(1)}>
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="attendance-calendar">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
            (day) => (
              <div className="calendar-weekday" key={day}>
                {day}
              </div>
            )
          )}

          {calendarDays.map((day, index) => {
            const status = getDayStatus(day);

            const date = day
              ? formatDate(
                  new Date(month.getFullYear(), month.getMonth(), day)
                )
              : "";

            return (
              <button
                key={`${day}-${index}`}
                disabled={!day || status === "future" || status === "holiday"}
                className={`calendar-day ${status} ${
                  selectedDay === date ? "selected-day" : ""
                }`}
                onClick={() => setSelectedDay(date)}
              >
                {day || ""}
              </button>
            );
          })}
        </div>

        <div className="calendar-legend">
          <span><i className="legend-present" /> Present</span>
          <span><i className="legend-absent" /> Absent</span>
          <span><i className="legend-pending" /> Not Updated</span>
          <span><i className="legend-holiday" /> Sunday</span>
        </div>
      </section>

      <section className="attendance-section attendance-day-details">
        <div className="attendance-section-heading">
          <span className="panel-eyebrow">DAILY DETAILS</span>
          <h2>
            {new Date(selectedDay + "T00:00:00").toLocaleDateString(
              "en-IN",
              {
                day: "numeric",
                month: "long",
                year: "numeric",
              }
            )}
          </h2>
        </div>

        {selectedDayRecords.length > 0 ? (
          selectedDayRecords.map((record, index) => {
            const subject = subjects.find(
              (item) => item.code === record.subject
            );

            return (
              <div className="attendance-day-record" key={index}>
                <div>
                  <strong>{subject?.name || record.subject}</strong>
                  <span>{record.period}</span>
                </div>

                <span
                  className={
                    record.status === "Present"
                      ? "attendance-status-present"
                      : "attendance-status-absent"
                  }
                >
                  {record.status}
                </span>
              </div>
            );
          })
        ) : (
          <p className="attendance-empty">
            No attendance record available for this date.
          </p>
        )}
      </section>

      <section className="attendance-section">
        <div className="attendance-section-heading">
          <span className="panel-eyebrow">SUBJECT PERFORMANCE</span>
          <h2>Subject-wise Attendance</h2>
        </div>

        {subjectSummary.map((subject) => (
          <div className="attendance-subject" key={subject.code}>
            <div className="subject-top">
              <div>
                <strong>{subject.code}</strong>
                <h3>{subject.name}</h3>
              </div>

              <span className="subject-percentage">
                {subject.percentage}%
              </span>
            </div>

            <div className="attendance-progress">
              <div
                className="attendance-progress-fill"
                style={{ width: `${subject.percentage}%` }}
              />
            </div>

            <div className="subject-bottom">
              <span>{subject.present} Present</span>
              <span>{subject.total - subject.present} Absent</span>
              <span>{subject.total} Total Classes</span>
            </div>
          </div>
        ))}
      </section>

      <div className="attendance-note">
        <Info size={20} />
        <div>
          <strong>Attendance Information</strong>
          <p>
            Your attendance is displayed from the records marked
            by faculty. Sundays are excluded from attendance marking.
            A yellow date means no attendance record has been saved.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Attendance;
