
import React, { useState } from "react";
import {
  LayoutDashboard,
  CalendarDays,
  ClipboardCheck,
  Users,
  MessageCircle,
  BookOpen,
  User,
  LogOut,
  Search,
  Bell,
  Clock,
  GraduationCap,
  ArrowRight,
  X,
  Calendar,
  Megaphone,
  FileText,
  CheckCircle
} from "lucide-react";

import Login from "./pages/Login";
import StudentDirectory from "./pages/StudentDirectory";
import Timetable from "./pages/Timetable";
import Attendance from "./pages/Attendance";
import MyProfile from "./pages/MyProfile";
import ClassChat from "./pages/ClassChat";
import StudyMaterial from "./pages/StudyMaterial";
import { students } from "./data/students";
import "./App.css";

// =====================================
// CLASSHUB NOTIFICATIONS
// =====================================

const notifications = [
  {
    id: 1,
    type: "Holiday",
    title: "Public Holiday Announcement",
    message: "Please check the official college calendar for upcoming public holidays.",
    date: "College Announcement",
    icon: "🎉"
  },
  {
    id: 2,
    type: "Holiday",
    title: "College Vacation Notice",
    message: "Vacation dates will be announced by the college administration.",
    date: "College Announcement",
    icon: "🏖️"
  },
  {
    id: 3,
    type: "Important",
    title: "Important College Notice",
    message: "Students are requested to check the notice board regularly for updates.",
    date: "Important Notice",
    icon: "📢"
  },
  {
    id: 4,
    type: "Exam",
    title: "Examination Updates",
    message: "Check with your faculty for examination schedules and instructions.",
    date: "Examination",
    icon: "📝"
  },
  {
    id: 5,
    type: "Assignment",
    title: "Assignment Reminder",
    message: "Please check with your subject faculty about assignment submission dates.",
    date: "Reminder",
    icon: "📚"
  },
  {
    id: 6,
    type: "Important",
    title: "Timetable Updates",
    message: "Check the timetable section regularly for class schedule changes.",
    date: "Class Update",
    icon: "📅"
  }
];

// =====================================
// MENU ITEMS
// =====================================

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Timetable", icon: CalendarDays },
  { name: "Attendance", icon: ClipboardCheck },
  { name: "Students", icon: Users },
  { name: "Class Chat", icon: MessageCircle },
  { name: "Study Materials", icon: BookOpen },
  { name: "My Profile", icon: User }
];

// =====================================
// MAIN APP
// =====================================

function App() {
  const [showWelcome, setShowWelcome] = useState(true);
const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState("Dashboard");
  const [searchTerm, setSearchTerm] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [readNotifications, setReadNotifications] = useState([]);
  const [notificationFilter, setNotificationFilter] = useState("All");

  const studentName =
    localStorage.getItem("classhub_student_name") ||
    "PINNAPAREDDI HARIKA";

  const role = localStorage.getItem("classhub_role") || "student";

  const unreadCount = notifications.filter(
    (item) => !readNotifications.includes(item.id)
  ).length;

  const filteredNotifications = notifications.filter(
    (item) =>
      notificationFilter === "All" ||
      item.type === notificationFilter
  );

  // =====================================
  // LOGIN
  // =====================================

  const handleLogin = () => {
    setIsLoggedIn(true);
    setActivePage("Dashboard");
  };

  // =====================================
  // LOGOUT
  // =====================================

  const handleLogout = () => {
    localStorage.removeItem("classhub_logged_in");
    localStorage.removeItem("classhub_role");
    localStorage.removeItem("classhub_roll_number");
    localStorage.removeItem("classhub_student_name");
    localStorage.removeItem("classhub_faculty_id");
    localStorage.removeItem("classhub_faculty_name");

    setIsLoggedIn(false);
    setActivePage("Dashboard");
  };

  // =====================================
  // OPEN PAGE
  // =====================================

  const openPage = (page) => {
    setActivePage(page);
    setSearchTerm("");
    setShowNotifications(false);
  };

  // =====================================
  // SEARCH
  // =====================================

  const searchablePages = [
    {
      name: "Dashboard",
      description: "Home page and overview"
    },
    {
      name: "Timetable",
      description: "Daily classes and schedule"
    },
    {
      name: "Attendance",
      description: "Attendance records"
    },
    {
      name: "Students",
      description: "Student directory and details"
    },
    {
      name: "Class Chat",
      description: "Classroom conversations"
    },
    {
      name: "Study Materials",
      description: "Notes and subject materials"
    },
    {
      name: "My Profile",
      description: "Personal profile information"
    }
  ];

  const searchResults = searchTerm.trim()
    ? searchablePages.filter((item) =>
        (item.name + " " + item.description)
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      )
    : [];

  // =====================================
  // NOTIFICATION FUNCTIONS
  // =====================================

  const markAsRead = (id) => {
    setReadNotifications((previous) =>
      previous.includes(id) ? previous : [...previous, id]
    );
  };

  const markAllAsRead = () => {
    setReadNotifications(notifications.map((item) => item.id));
  };

  // =====================================
  // PAGE RENDERING
  // =====================================

  const renderPage = () => {
    switch (activePage) {
      case "Timetable":
        return <Timetable />;

      case "Attendance":
        return <Attendance />;

      case "Students":
        return <StudentDirectory />;

      case "Class Chat":
        return <ClassChat />;

      case "Study Materials":
        return <StudyMaterial />;

      case "My Profile":
        return <MyProfile />;

      default:
        return (
          <Dashboard
            studentName={studentName}
            students={students}
            openPage={openPage}
          />
        );
    }
  };

  // =====================================
  // WELCOME SCREEN
  // =====================================
if (showWelcome) {
  return (
    <WelcomeScreen
      onGetStarted={() => setShowWelcome(false)}
    />
  );
}

// LOGIN SCREEN

if (!isLoggedIn) {
  return <Login onLogin={handleLogin} />;
}
  
  // =====================================
  // MAIN DASHBOARD LAYOUT
  // =====================================

  return (
    <div className="app-container">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="sidebar-logo">
          <div className="logo-icon">
            <GraduationCap size={28} />
          </div>

          <div>
            <h2>ClassHub</h2>
            <p>Learning Together</p>
          </div>
        </div>

        <div className="sidebar-profile">
          <div className="profile-avatar">
            {studentName.charAt(0).toUpperCase()}
          </div>

          <div>
            <h3>{studentName}</h3>
            <p>{role === "faculty" ? "Faculty" : "Student"}</p>
          </div>
        </div>

        <p className="menu-heading">MAIN MENU</p>

        <nav className="sidebar-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`menu-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => openPage(item.name)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={19} />
          <span>Logout</span>
        </button>

      </aside>

      {/* MAIN CONTENT */}

      <main className="main-content">

        {/* TOPBAR */}

        <header className="topbar">

          <div className="breadcrumb">
            <span>ClassHub</span>
            <ArrowRight size={15} />
            <strong>{activePage}</strong>
          </div>

          <div className="topbar-actions">

            {/* SEARCH */}

            <div className="search-wrapper">
              <div className="search-box">
                <Search size={19} />

                <input
                  type="text"
                  placeholder="Search here..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />

                {searchTerm && (
                  <button onClick={() => setSearchTerm("")}>
                    <X size={17} />
                  </button>
                )}
              </div>

              {searchTerm && (
                <div className="search-results">
                  {searchResults.length > 0 ? (
                    searchResults.map((item) => (
                      <button
                        key={item.name}
                        className="search-result-item"
                        onClick={() => openPage(item.name)}
                      >
                        <span className="result-icon">
                          <Search size={17} />
                        </span>

                        <span className="result-details">
                          <strong>{item.name}</strong>
                          <small>{item.description}</small>
                        </span>
                      </button>
                    ))
                  ) : (
                    <p className="no-results">
                      No matching pages found.
                    </p>
                  )}

                  {students
                    .filter((student) =>
                      (
                        student.name +
                        " " +
                        student.rollNo
                      )
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase())
                    )
                    .map((student) => (
                      <button
                        key={student.rollNo}
                        className="search-result-item"
                        onClick={() => openPage("Students")}
                      >
                        <span className="result-icon">
                          <Users size={17} />
                        </span>

                        <span className="result-details">
                          <strong>{student.name}</strong>
                          <small>Roll No: {student.rollNo}</small>
                        </span>
                      </button>
                    ))}
                </div>
              )}
            </div>

            {/* NOTIFICATIONS */}

            <div className="notification-wrapper">

              <button
                className="notification-button"
                aria-label="Notifications"
                onClick={() =>
                  setShowNotifications(!showNotifications)
                }
              >
                <Bell size={20} />

                {unreadCount > 0 && (
                  <span className="notification-count">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="notification-dropdown">

                  <div className="notification-header">
                    <div>
                      <h3>Notifications</h3>
                      <p>
                        {unreadCount} unread notifications
                      </p>
                    </div>

                    <button onClick={markAllAsRead}>
                      Mark all read
                    </button>
                  </div>

                  <div className="notification-filters">
                    {[
                      "All",
                      "Holiday",
                      "Important",
                      "Exam",
                      "Assignment"
                    ].map((category) => (
                      <button
                        key={category}
                        className={
                          notificationFilter === category
                            ? "selected"
                            : ""
                        }
                        onClick={() =>
                          setNotificationFilter(category)
                        }
                      >
                        {category}
                      </button>
                    ))}
                  </div>

                  <div className="notification-list">

                    {filteredNotifications.map((item) => {
                      const isRead = readNotifications.includes(item.id);

                      return (
                        <button
                          key={item.id}
                          className={`notification-item ${
                            isRead ? "read" : "unread"
                          }`}
                          onClick={() => markAsRead(item.id)}
                        >
                          <span className="notification-icon">
                            {item.icon}
                          </span>

                          <span className="notification-details">
                            <strong>{item.title}</strong>
                            <span>{item.message}</span>
                            <small>{item.date}</small>
                          </span>

                          {!isRead && (
                            <span className="unread-dot"></span>
                          )}
                        </button>
                      );
                    })}

                    {filteredNotifications.length === 0 && (
                      <p className="empty-notifications">
                        No notifications in this category.
                      </p>
                    )}

                  </div>

                  <button
                    className="close-notifications"
                    onClick={() => setShowNotifications(false)}
                  >
                    Close
                  </button>

                </div>
              )}

            </div>

            {/* PROFILE BUTTON */}

            <button
              className="topbar-profile"
              onClick={() => openPage("My Profile")}
              title="My Profile"
            >
              <User size={20} />
            </button>

          </div>

        </header>

        {/* PAGE CONTENT */}

        <section className="page-content">
          {renderPage()}
        </section>

      </main>

    </div>
  );
}

// =====================================
// DASHBOARD COMPONENT
// =====================================

function Dashboard({ studentName, students, openPage }) {
  return (
    <div className="dashboard-page">

      <div className="welcome-banner">

        <div className="welcome-text">
          <span className="welcome-label">
            WELCOME TO CLASSHUB
          </span>

          <h1>Hello, {studentName}!</h1>

          <p>
            Your learning journey starts here.
          </p>

          <button
            className="welcome-button"
            onClick={() => openPage("Study Materials")}
          >
            Explore Learning
            <ArrowRight size={17} />
          </button>
        </div>

        <div className="welcome-image">
          <GraduationCap size={100} />
        </div>

      </div>

      {/* QUICK ACCESS */}

      <div className="section-heading">
        <div>
          <h2>Quick Access</h2>
          <p>Explore your ClassHub features</p>
        </div>
      </div>

      <div className="quick-access-grid">

        <button
          className="quick-card timetable-card"
          onClick={() => openPage("Timetable")}
        >
          <div className="quick-icon">
            <CalendarDays size={26} />
          </div>

          <h3>Timetable</h3>
          <p>Check your daily classes</p>

          <span className="quick-arrow">
            <ArrowRight size={20} />
          </span>
        </button>

        <button
          className="quick-card attendance-card"
          onClick={() => openPage("Attendance")}
        >
          <div className="quick-icon">
            <ClipboardCheck size={26} />
          </div>

          <h3>Attendance</h3>
          <p>View your attendance</p>

          <span className="quick-arrow">
            <ArrowRight size={20} />
          </span>
        </button>

        <button
          className="quick-card students-card"
          onClick={() => openPage("Students")}
        >
          <div className="quick-icon">
            <Users size={26} />
          </div>

          <h3>Students</h3>
          <p>Explore student details</p>

          <span className="quick-arrow">
            <ArrowRight size={20} />
          </span>
        </button>

      </div>

      {/* LOWER DASHBOARD */}

      <div className="dashboard-bottom-grid">

        <div className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <h3>Learning Resources</h3>
              <p>Access your study materials</p>
            </div>

            <BookOpen size={24} />
          </div>

          <p className="panel-description">
            Find subject-wise notes, learning materials,
            and useful study resources in one place.
          </p>

          <button
            className="panel-button"
            onClick={() => openPage("Study Materials")}
          >
            View Materials
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <h3>Class Communication</h3>
              <p>Stay connected with your classmates</p>
            </div>

            <MessageCircle size={24} />
          </div>

          <p className="panel-description">
            Communicate with your classmates and
            participate in classroom discussions.
          </p>

          <button
            className="panel-button"
            onClick={() => openPage("Class Chat")}
          >
            Open Class Chat
            <ArrowRight size={16} />
          </button>
        </div>

      </div>

      {/* STUDENT COUNT */}

      <div className="student-count-panel">
        <div className="student-count-icon">
          <GraduationCap size={30} />
        </div>

        <div>
          <h3>{students.length}</h3>
          <p>Total Registered Students</p>
        </div>
      </div>

    </div>
  );
}
function WelcomeScreen({ onGetStarted }) {
  return (
    <div className="welcome-screen">

      <div className="welcome-orb orb-one"></div>
      <div className="welcome-orb orb-two"></div>
      <div className="welcome-orb orb-three"></div>

      <div className="floating-icon float-one">
        <BookOpen size={35} />
      </div>

      <div className="floating-icon float-two">
        <GraduationCap size={42} />
      </div>

      <div className="floating-icon float-three">
        <CalendarDays size={32} />
      </div>

      <div className="floating-icon float-four">
        <Users size={35} />
      </div>

      <div className="welcome-content">

        <div className="welcome-logo">
          <GraduationCap size={38} />
        </div>

        <p className="welcome-small-text">
          YOUR LEARNING JOURNEY STARTS HERE
        </p>

        <h1 className="animated-welcome-title">
          WELCOME TO
          <span>CLASSHUB</span>
        </h1>

        <p className="welcome-description">
          Learn together, grow together, and make every
          learning moment count.
        </p>

        <button
          className="get-started-button"
          onClick={onGetStarted}
        >
          Get Started
          <ArrowRight size={20} />
        </button>

        <p className="welcome-footer">
          LEARN • CONNECT • GROW
        </p>

      </div>

    </div>
  );
}

export default App;
