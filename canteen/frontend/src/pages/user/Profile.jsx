import React, { useState } from "react";
import {
  FaUser,
  FaCamera,
  FaBell,
  FaLock,
  FaSave,
  FaSignOutAlt,
} from "react-icons/fa";

import "./Profile.css";

function Profile() {
  const [profile, setProfile] = useState({
    name: "Amit Kumar",
    employeeId: "CG123456",
    email: "amit.kumar@gov.in",
    mobile: "9876543210",
    department: "Finance",
    designation: "Section Officer",
    location: "New Delhi",
  });

  const [notifications, setNotifications] =
    useState({
      order: true,
      wallet: true,
      coupon: true,
    });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    alert(
      "Profile Updated Successfully"
    );
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div className="profile-page">

      {/* HEADER */}

      <div className="profile-header">

        <h2>My Profile</h2>

      </div>

      {/* PROFILE CARD */}

      <div className="profile-card-new">

        <div className="profile-image-section">

          <img
            src="https://i.pravatar.cc/150"
            alt="Profile"
          />

          <label className="upload-btn">
            <FaCamera />
            Change Photo
            <input
              type="file"
              hidden
            />
          </label>

        </div>

        <h3>{profile.name}</h3>

        <p>{profile.employeeId}</p>

      </div>

      {/* PERSONAL DETAILS */}

      <div className="section-card">

        <h3>
          <FaUser />
          Personal Details
        </h3>

        <input
          type="text"
          name="name"
          value={profile.name}
          onChange={handleChange}
          placeholder="Name"
        />

        <input
          type="text"
          value={profile.employeeId}
          readOnly
        />

        <input
          type="email"
          name="email"
          value={profile.email}
          onChange={handleChange}
          placeholder="Email"
        />

        <input
          type="text"
          name="mobile"
          value={profile.mobile}
          onChange={handleChange}
          placeholder="Mobile"
        />

        <input
          type="text"
          name="department"
          value={profile.department}
          onChange={handleChange}
          placeholder="Department"
        />

        <input
          type="text"
          name="designation"
          value={profile.designation}
          onChange={handleChange}
          placeholder="Designation"
        />

        <input
          type="text"
          name="location"
          value={profile.location}
          onChange={handleChange}
          placeholder="Office Location"
        />

      </div>

      {/* NOTIFICATIONS */}

      <div className="section-card">

        <h3>
          <FaBell />
          Notifications
        </h3>

        <div className="toggle-row">

          <span>
            Order Notifications
          </span>

          <input
            type="checkbox"
            checked={
              notifications.order
            }
            onChange={() =>
              setNotifications({
                ...notifications,
                order:
                  !notifications.order,
              })
            }
          />

        </div>

        <div className="toggle-row">

          <span>
            Wallet Notifications
          </span>

          <input
            type="checkbox"
            checked={
              notifications.wallet
            }
            onChange={() =>
              setNotifications({
                ...notifications,
                wallet:
                  !notifications.wallet,
              })
            }
          />

        </div>

        <div className="toggle-row">

          <span>
            Coupon Notifications
          </span>

          <input
            type="checkbox"
            checked={
              notifications.coupon
            }
            onChange={() =>
              setNotifications({
                ...notifications,
                coupon:
                  !notifications.coupon,
              })
            }
          />

        </div>

      </div>

      {/* PASSWORD */}

      <div className="section-card">

        <h3>
          <FaLock />
          Change Password
        </h3>

        <input
          type="password"
          placeholder="Current Password"
        />

        <input
          type="password"
          placeholder="New Password"
        />

        <input
          type="password"
          placeholder="Confirm Password"
        />

      </div>

      {/* ACTION BUTTONS */}

      <button
        className="save-btn"
        onClick={handleSave}
      >
        <FaSave />
        Save Changes
      </button>

      <button
        className="logout-btn"
        onClick={handleLogout}
      >
        <FaSignOutAlt />
        Logout
      </button>

    </div>
  );
}

export default Profile;