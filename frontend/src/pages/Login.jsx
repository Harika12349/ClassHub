
import { useState } from "react";
import {
  GraduationCap,
  UserRound,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import { students } from "../data/students";
import "./Login.css";

const FACULTY = [
  {
    facultyId: "FAC001",
    name: "Faculty Admin",
    password: "faculty123",
  },
];

export default function Login({ onLogin }) {
  const [role, setRole] = useState("student");
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    setUserId("");
    setPassword("");
    setError("");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!userId.trim() || !password.trim()) {
      setError("Please enter all required details.");
      return;
    }

    if (role === "student") {
      const student = students.find(
        (s) =>
          s.rollNo.toUpperCase() === userId.trim().toUpperCase()
      );

      if (!student) {
        setError("Student roll number not found.");
        return;
      }

      // Demo login only. Password is not securely verified.
      localStorage.setItem("classhub_roll_number", student.rollNo);
      localStorage.setItem("classhub_student_name", student.name);
      localStorage.setItem("classhub_role", "student");
      localStorage.setItem("classhub_logged_in", "true");

      onLogin();
      return;
    }

    const faculty = FACULTY.find(
      (f) =>
        f.facultyId.toUpperCase() === userId.trim().toUpperCase() &&
        f.password === password
    );

    if (!faculty) {
      setError("Invalid faculty ID or password.");
      return;
    }

    // Demo credentials only. Do not use this for production.
    localStorage.setItem("classhub_faculty_id", faculty.facultyId);
    localStorage.setItem("classhub_faculty_name", faculty.name);
    localStorage.setItem("classhub_role", "faculty");
    localStorage.setItem("classhub_logged_in", "true");

    onLogin();
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <GraduationCap size={36} />
        </div>

        <h1>Welcome to ClassHub</h1>

        <p className="login-subtitle">
          Your classroom, connected.
        </p>

        <div className="login-role-selector">
          <button
            type="button"
            className={role === "student" ? "active" : ""}
            onClick={() => handleRoleChange("student")}
          >
            <UserRound size={19} />
            Student
          </button>

          <button
            type="button"
            className={role === "faculty" ? "active" : ""}
            onClick={() => handleRoleChange("faculty")}
          >
            <BookOpen size={19} />
            Faculty
          </button>
        </div>

        <form onSubmit={handleLogin}>
          <label>
            {role === "student" ? "Roll Number" : "Faculty ID"}
          </label>

          <div className="login-input">
            <UserRound size={19} />

            <input
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder={
                role === "student"
                  ? "Enter your roll number"
                  : "Enter your faculty ID"
              }
              required
            />
          </div>

          <label>Password</label>

          <div className="login-input">
            <Lock size={19} />

            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff size={19} />
              ) : (
                <Eye size={19} />
              )}
            </button>
          </div>

          {error && <p className="login-error">{error}</p>}

          <button className="login-submit" type="submit">
            Login <ArrowRight size={18} />
          </button>
        </form>

        {role === "faculty" && (
          <p className="faculty-demo-info">
            Demo ID: FAC001 · Password: faculty123
          </p>
        )}

        <p className="login-footer">
          II B.Tech · AI & DS · Section B
        </p>
      </div>
    </div>
  );
}

