import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaClipboardList,
  FaTicketAlt,
  FaWallet,
  FaSignOutAlt,
} from "react-icons/fa";

import breakfastImg from "../../assets/images/breakfast.jpg";
import lunchImg from "../../assets/images/lunch.jpg";
import snacksImg from "../../assets/images/snacks.jpg";

import "./Home.css";

function Home() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const menuItems = [
    {
      id: 1,
      title: "Breakfast",
      item: "Poha + Tea",
      time: "06:00 AM - 10:00 AM",
      image: breakfastImg,
    },
    {
      id: 2,
      title: "Lunch",
      item: "Rice + Dal + Paneer",
      time: "11:30 AM - 02:30 PM",
      image: lunchImg,
    },
    {
      id: 3,
      title: "Snacks",
      item: "Samosa + Tea",
      time: "04:00 PM - 06:00 PM",
      image: snacksImg,
    },
  ];

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="home-page">
      <div className="main-card">

        {/* HEADER */}
        <div className="department-header">
          <img
            src="/images/images.png"
            alt="Government Logo"
            className="dept-logo"
          />

          <div className="dept-title">
            <h1>
              Office of the Principal Accountant General (A&E), W.B.
            </h1>

            <p>
              Treasury Buildings, Kolkata - 700001
            </p>
          </div>

          <img
            src="/images/IA&AS_Logo.png"
            alt="IA&AS Logo"
            className="dept-logo"
          />
        </div>

        {/* CONTENT */}
        <div className="content-area">

          {/* PROFILE CARD */}
          <div className="profile-card">
            <div className="profile-left">
              <img
                src={
                  user?.profile_image
                    ? user.profile_image
                    : "https://i.pravatar.cc/150"
                }
                alt="Profile"
                className="profile-image"
                onClick={() => navigate("/profile")}
              />

              <div>
                <h3>
                  Hello, {user?.full_name || "Employee"}
                </h3>

                <p>
                  Username: {user?.username || "-"}
                </p>
              </div>
            </div>

            <button
              className="profile-btn"
              onClick={() => navigate("/profile")}
            >
              View Profile
            </button>
          </div>

          {/* WALLET CARD */}
          <div className="wallet-card">
            <div>
              <span>Today's Balance</span>
              <h2>₹350.00</h2>
            </div>

            <button
              onClick={() => navigate("/wallet")}
            >
              View Wallet
            </button>
          </div>

          {/* MENU SECTION */}
          <div className="menu-section">

            <div className="menu-header">
              Today's Menu
            </div>

            <div className="menu-date">
              {new Date().toLocaleDateString()}
            </div>

            {menuItems.map((menu) => (
              <div
                key={menu.id}
                className="menu-card"
                onClick={() =>
                  navigate(
                    `/menu/${menu.title.toLowerCase()}`
                  )
                }
              >
                <img
                  src={menu.image}
                  alt={menu.title}
                  className="food-image"
                />

                <div className="menu-details">
                  <h4>{menu.title}</h4>
                  <p>{menu.item}</p>
                  <span>{menu.time}</span>
                </div>
              </div>
            ))}
          </div>

          {/* LOGOUT */}


        </div>

        {/* FOOTER */}
        <div className="bottom-footer">

          <div
            className="footer-item"
            onClick={() => navigate("/profile")}
          >
            <FaUser />
            <span>Profile</span>
          </div>

          <div
            className="footer-item"
            onClick={() => navigate("/orders")}
          >
            <FaClipboardList />
            <span>Orders</span>
          </div>

          <div
            className="footer-item"
            onClick={() => navigate("/coupons")}
          >
            <FaTicketAlt />
            <span>Coupons</span>
          </div>

          <div
            className="footer-item"
            onClick={() => navigate("/wallet")}
          >
            <FaWallet />
            <span>Wallet</span>
          </div>

          <div
            className="footer-item"
            onClick={handleLogout}
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Home;