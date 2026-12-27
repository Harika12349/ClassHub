
import React, { useRef, useState } from "react";
import {
  User,
  Mail,
  Phone,
  GraduationCap,
  Hash,
  BookOpen,
  Camera,
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  Save,
  Pencil,
  ImagePlus
} from "lucide-react";
import { students } from "../data/students";
import "./MyProfile.css";

function MyProfile() {
  const fileInputRef = useRef(null);

  const rollNumber = localStorage.getItem("classhub_roll_number") || "";
  const savedName = localStorage.getItem("classhub_student_name") || "";

  const currentStudent = students.find(
    (student) => String(student.rollNo) === String(rollNumber)
  );

  const studentName =
    savedName || currentStudent?.name || "Student";

  const studentSection =
    currentStudent?.section ||
    localStorage.getItem("classhub_section") ||
    "Not added";

  const [profilePic, setProfilePic] = useState(
    localStorage.getItem("classhub_profile_pic") || ""
  );

  const [email, setEmail] = useState(
    localStorage.getItem("classhub_email") || ""
  );

  const [contact, setContact] = useState(
    localStorage.getItem("classhub_contact") || ""
  );

  const [about, setAbout] = useState(
    localStorage.getItem("classhub_about") || ""
  );

  const [department, setDepartment] = useState(
    localStorage.getItem("classhub_department") || ""
  );

  const [privacy, setPrivacy] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("classhub_profile_privacy")
      ) || {
        email: false,
        contact: false,
        about: false
      };
    } catch {
      return {
        email: false,
        contact: false,
        about: false
      };
    }
  });

  const [editing, setEditing] = useState(false);
  const [message, setMessage] = useState("");

  // Choose picture from device gallery
  const handlePictureChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please choose an image file.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage("Please choose an image smaller than 2 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const imageData = reader.result;
      setProfilePic(imageData);
      localStorage.setItem("classhub_profile_pic", imageData);
      setMessage("Profile picture updated!");
    };

    reader.onerror = () => {
      setMessage("Could not load this picture. Try another image.");
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  // Privacy controls
  const togglePrivacy = (field) => {
    setPrivacy((previous) => ({
      ...previous,
      [field]: !previous[field]
    }));
  };

  // Save profile details
  const saveProfile = () => {
    localStorage.setItem("classhub_email", email);
    localStorage.setItem("classhub_contact", contact);
    localStorage.setItem("classhub_about", about);
    localStorage.setItem("classhub_department", department);
    localStorage.setItem(
      "classhub_profile_privacy",
      JSON.stringify(privacy)
    );

    setEditing(false);
    setMessage("Your profile has been saved!");
  };

  const displayValue = (value) => value.trim() || "Not added yet";

  return (
    <div className="my-profile-page">

      {/* PROFILE HEADER */}

      <div className="profile-hero">
        <div>
          <span className="profile-small-label">
            CLASSHUB STUDENT ACCOUNT
          </span>
          <h1>My Profile</h1>
          <p>Manage your details, profile picture and privacy.</p>
        </div>

        <div className="profile-hero-icon">
          <GraduationCap size={65} />
        </div>
      </div>

      {/* PROFILE CARD */}

      <div className="profile-main-card">

        <div className="profile-main-top">

          <div className="profile-picture-area">
            <div className="profile-large-avatar">
              {profilePic ? (
                <img src={profilePic} alt="Student profile" />
              ) : (
                <span>{studentName.charAt(0).toUpperCase()}</span>
              )}
            </div>

            <button
              type="button"
              className="change-picture-button"
              onClick={() => fileInputRef.current?.click()}
            >
              <Camera size={15} />
              Change Photo
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePictureChange}
              hidden
            />
          </div>

          <div className="profile-main-info">
            <h2>{studentName}</h2>
            <p>Student Account</p>

            <span className="profile-status">
              <span></span>
              Active Account
            </span>
          </div>

          <div className="profile-verified">
            <ShieldCheck size={19} />
            Student Profile
          </div>

        </div>

        <div className="profile-main-bottom">
          <div>
            <span>ROLL NUMBER</span>
            <strong>{rollNumber || "Not added"}</strong>
          </div>

          <div>
            <span>DEPARTMENT</span>
            <strong>{department || "Not added"}</strong>
          </div>

          <div>
            <span>SECTION</span>
            <strong>{studentSection}</strong>
          </div>
        </div>

      </div>

      {/* STUDENT DETAILS */}

      <div className="profile-section-heading">
        <div>
          <h2>Student Information</h2>
          <p>Your registered academic details</p>
        </div>
      </div>

      <div className="profile-details-grid">

        <div className="profile-detail-card">
          <div className="profile-detail-icon purple">
            <User size={22} />
          </div>
          <div className="profile-detail-text">
            <span>Full Name</span>
            <strong>{studentName}</strong>
          </div>
        </div>

        <div className="profile-detail-card">
          <div className="profile-detail-icon pink">
            <Hash size={22} />
          </div>
          <div className="profile-detail-text">
            <span>Roll Number</span>
            <strong>{rollNumber || "Not added"}</strong>
          </div>
        </div>

        <div className="profile-detail-card">
          <div className="profile-detail-icon blue">
            <GraduationCap size={22} />
          </div>
          <div className="profile-detail-text">
            <span>Department</span>
            <strong>{department || "Not added"}</strong>
          </div>
        </div>

        <div className="profile-detail-card">
          <div className="profile-detail-icon green">
            <BookOpen size={22} />
          </div>
          <div className="profile-detail-text">
            <span>Section</span>
            <strong>{studentSection}</strong>
          </div>
        </div>

      </div>

      {/* EDITABLE PERSONAL INFORMATION */}

      <div className="profile-section-heading">
        <div>
          <h2>Personal Information</h2>
          <p>Add your Gmail, contact number and introduction.</p>
        </div>

        <button
          type="button"
          className="profile-edit-button"
          onClick={() => setEditing(!editing)}
        >
          <Pencil size={15} />
          {editing ? "Editing" : "Edit Details"}
        </button>
      </div>

      <div className="profile-form-card">

        <div className="profile-input-group">
          <label>
            <Mail size={17} />
            Gmail Address
          </label>

          <input
            type="email"
            placeholder="Enter your Gmail address"
            value={email}
            disabled={!editing}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>

        <div className="profile-input-group">
          <label>
            <Phone size={17} />
            Contact Number
          </label>

          <input
            type="tel"
            placeholder="Enter your contact number"
            value={contact}
            disabled={!editing}
            onChange={(event) => setContact(event.target.value)}
          />
        </div>

        <div className="profile-input-group">
          <label>
            <GraduationCap size={17} />
            Department
          </label>

          <input
            type="text"
            placeholder="Enter your department"
            value={department}
            disabled={!editing}
            onChange={(event) => setDepartment(event.target.value)}
          />
        </div>

        <div className="profile-input-group full-width">
          <label>
            <User size={17} />
            About Myself
          </label>

          <textarea
            rows="4"
            placeholder="Write something about yourself..."
            value={about}
            disabled={!editing}
            onChange={(event) => setAbout(event.target.value)}
          />
        </div>

        {editing && (
          <button
            type="button"
            className="profile-save-button"
            onClick={saveProfile}
          >
            <Save size={17} />
            Save Profile
          </button>
        )}

        {message && (
          <p className="profile-message">{message}</p>
        )}

      </div>

      {/* PRIVACY SETTINGS */}

      <div className="profile-section-heading privacy-heading">
        <div>
          <h2>Privacy Settings</h2>
          <p>Choose which personal information you want to show.</p>
        </div>
        <ShieldCheck size={25} />
      </div>

      <div className="privacy-card">

        <div className="privacy-intro">
          <div className="privacy-lock-icon">
            <Lock size={23} />
          </div>
          <div>
            <h3>Your Privacy Matters</h3>
            <p>
              Turn on visibility for information you want to share.
              These settings are saved in this browser.
            </p>
          </div>
        </div>

        <div className="privacy-option">
          <div className="privacy-option-icon">
            <Mail size={20} />
          </div>
          <div className="privacy-option-text">
            <strong>Gmail Address</strong>
            <span>
              {privacy.email ? "Visible" : "Private"}
            </span>
          </div>
          <button
            type="button"
            className={`privacy-toggle ${privacy.email ? "on" : ""}`}
            onClick={() => togglePrivacy("email")}
            aria-label="Toggle Gmail visibility"
          >
            <span></span>
          </button>
        </div>

        <div className="privacy-option">
          <div className="privacy-option-icon">
            <Phone size={20} />
          </div>
          <div className="privacy-option-text">
            <strong>Contact Number</strong>
            <span>
              {privacy.contact ? "Visible" : "Private"}
            </span>
          </div>
          <button
            type="button"
            className={`privacy-toggle ${privacy.contact ? "on" : ""}`}
            onClick={() => togglePrivacy("contact")}
            aria-label="Toggle contact visibility"
          >
            <span></span>
          </button>
        </div>

        <div className="privacy-option">
          <div className="privacy-option-icon">
            <User size={20} />
          </div>
          <div className="privacy-option-text">
            <strong>About Myself</strong>
            <span>
              {privacy.about ? "Visible" : "Private"}
            </span>
          </div>
          <button
            type="button"
            className={`privacy-toggle ${privacy.about ? "on" : ""}`}
            onClick={() => togglePrivacy("about")}
            aria-label="Toggle about visibility"
          >
            <span></span>
          </button>
        </div>

        <p className="privacy-note">
          <Lock size={14} />
          Privacy settings are currently stored on this device.
          They do not control visibility to other students yet.
        </p>

      </div>

    </div>
  );
}

export default MyProfile;
