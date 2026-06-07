import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaBell } from "react-icons/fa";
import "./Menu.css";

import vegThali from "../../assets/lunch/thali.jpg";
import rajmaRice from "../../assets/lunch/rajma.jpg";
import paneer from "../../assets/lunch/paneer.jpg";
import roti from "../../assets/lunch/roti.jpg";

import poha from "../../assets/breakfast/poha.jpg";
import paratha from "../../assets/breakfast/paratha.jpg";
import omlette from "../../assets/breakfast/omlette.jpg";
import chai from "../../assets/breakfast/chai.jpg";

import samosa from "../../assets/snacks/samosa.jpg";
import burger from "../../assets/snacks/burger.jpg";
import fries from "../../assets/snacks/fries.jpg";

function Menu() {
    const [selectedTime, setSelectedTime] = useState("12:30 PM");
    const { category } = useParams();
    const navigate = useNavigate();

    const menuData = {
        breakfast: [
            {
                id: 1,
                name: "Poha",
                price: 25,
                quantity: 0,
                image: poha,
            },
            {
                id: 2,
                name: "Aloo Paratha",
                price: 40,
                quantity: 0,
                image: paratha,
            },
            {
                id: 3,
                name: "Bread Omlette",
                price: 35,
                quantity: 0,
                image: omlette,
            },
            {
                id: 4,
                name: "Tea",
                price: 10,
                quantity: 0,
                image: chai,
            },
        ],

        lunch: [
            {
                id: 1,
                name: "Veg Thali",
                price: 80,
                quantity: 0,
                image: vegThali,
            },
            {
                id: 2,
                name: "Rajma Rice",
                price: 60,
                quantity: 0,
                image: rajmaRice,
            },
            {
                id: 3,
                name: "Paneer Butter Masala",
                price: 90,
                quantity: 0,
                image: paneer,
            },
            {
                id: 4,
                name: "Roti",
                price: 10,
                quantity: 0,
                image: roti,
            },
            {
                id: 5,
                name: "Tea",
                price: 10,
                quantity: 0,
                image: chai,
            },
        ],

        snacks: [
            {
                id: 1,
                name: "Samosa",
                price: 15,
                quantity: 0,
                image: samosa,
            },
            {
                id: 2,
                name: "Veg Burger",
                price: 45,
                quantity: 0,
                image: burger,
            },
            {
                id: 3,
                name: "French Fries",
                price: 40,
                quantity: 0,
                image: fries,
            },
            {
                id: 4,
                name: "Tea",
                price: 10,
                quantity: 0,
                image: chai,
            },
        ],
    };

    const [items, setItems] = useState(
        menuData[category] || []
    );

    const increaseQty = (id) => {
        setItems(
            items.map((item) =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    const decreaseQty = (id) => {
        setItems(
            items.map((item) =>
                item.id === id && item.quantity > 0
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
        );
    };

    const totalPrice = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const totalItems = items.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const timeSlots = [
        "12:00 PM",
        "12:30 PM",
        "01:00 PM",
        "01:30 PM",
    ];

    return (
        <div className="menu-container">
            <div className="menu-header">
                <FaArrowLeft />

                <div>
                    <h2>
                        {category.charAt(0).toUpperCase() +
                            category.slice(1)}{" "}
                        Menu
                    </h2>
                    <p>Today's Available Items</p>
                </div>

                <FaBell />
            </div>

            {items.map((item) => (
                <div className="food-card" key={item.id}>
                    <img
                        src={item.image}
                        alt={item.name}
                        className="food-image"
                    />

                    <div className="food-details">
                        <h3>{item.name}</h3>
                        <p>₹{item.price}</p>
                    </div>

                    <div className="qty-box">
                        <button onClick={() => decreaseQty(item.id)}>
                            -
                        </button>

                        <span>{item.quantity}</span>

                        <button onClick={() => increaseQty(item.id)}>
                            +
                        </button>
                    </div>
                </div>
            ))}

            <div className="pickup-section">
                <h3>Select Pickup Time</h3>

                <div className="time-slots">
                    {timeSlots.map((time) => (
                        <button
                            key={time}
                            className={
                                selectedTime === time
                                    ? "time-btn active"
                                    : "time-btn"
                            }
                            onClick={() => setSelectedTime(time)}
                        >
                            {time}
                        </button>
                    ))}
                </div>
            </div>

            <div className="summary-card">
                <p>Total Items: {totalItems}</p>
                <h3>Total Amount: ₹{totalPrice}</h3>
            </div>

            <button
                className="pay-btn"
                onClick={() => navigate("/payment")}
            >
                Proceed To Pay ₹{totalPrice}
            </button>
        </div>
    );
}

export default Menu;