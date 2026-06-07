import React, { useState } from "react";
import {
    FaUtensils,
    FaPlus,
    FaEdit,
    FaTrash
} from "react-icons/fa";

import breakfastImg from "../../assets/images/breakfast.jpg";
import lunchImg from "../../assets/images/lunch.jpg";
import snacksImg from "../../assets/images/snacks.jpg";

import "./MenuManagement.css";

const menuData = {
    Breakfast: [
        {
            id: 1,
            image: breakfastImg,
            name: "Poha",
            price: "₹30",
            quantity: 300,
        },
        {
            id: 2,
            image: breakfastImg,
            name: "Tea",
            price: "₹10",
            quantity: 500,
        },
    ],

    Lunch: [
        {
            id: 3,
            image: lunchImg,
            name: "Rice + Dal + Paneer",
            price: "₹80",
            quantity: 500,
        },
        {
            id: 4,
            image: lunchImg,
            name: "Chapati + Sabzi",
            price: "₹60",
            quantity: 400,
        },
    ],

    Snacks: [
        {
            id: 5,
            image: snacksImg,
            name: "Samosa",
            price: "₹20",
            quantity: 200,
        },
        {
            id: 6,
            image: snacksImg,
            name: "Tea",
            price: "₹10",
            quantity: 300,
        },
    ],
};

function MenuManagement() {
    const [activeMeal, setActiveMeal] = useState("Breakfast");

    const mealCards = [
        {
            name: "Breakfast",
            image: breakfastImg,
            subtitle: "Manage breakfast items",
        },
        {
            name: "Lunch",
            image: lunchImg,
            subtitle: "Manage lunch items",
        },
        {
            name: "Snacks",
            image: snacksImg,
            subtitle: "Manage snacks items",
        },
    ];

    return (
        <div className="menu-management">

            <div className="menu-header-card">
                <div className="menu-header-left">
                    <div className="menu-icon-box">
                        <FaUtensils />
                    </div>

                    <div>
                        <h2>Menu Management</h2>
                        <p>Manage Breakfast, Lunch and Snacks Items</p>
                    </div>
                </div>

                <button className="add-item-btn">
                    <FaPlus />
                    Add New Item
                </button>
            </div>

            <div className="meal-cards">
                {mealCards.map((meal) => (
                    <div
                        key={meal.name}
                        className={`meal-card ${activeMeal === meal.name ? "active" : ""
                            }`}
                        onClick={() => setActiveMeal(meal.name)}
                    >
                        <img src={meal.image} alt={meal.name} />

                        <div className="meal-overlay">
                            <h2>{meal.name}</h2>
                            <p>{meal.subtitle}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="menu-table-card">

                <div className="table-title">
                    {activeMeal} Menu
                </div>

                <table className="menu-table">

                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Item Name</th>
                            <th>Price</th>
                            <th>Quantity</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {menuData[activeMeal].map((item) => (

                            <tr key={item.id}>

                                <td>
                                    <img
                                        className="table-image"
                                        src={item.image}
                                        alt={item.name}
                                    />
                                </td>

                                <td>{item.name}</td>

                                <td>{item.price}</td>

                                <td>{item.quantity}</td>

                                <td>

                                    <div className="action-buttons">

                                        <button className="edit-btn">
                                            <FaEdit />
                                        </button>

                                        <button className="delete-btn">
                                            <FaTrash />
                                        </button>

                                    </div>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default MenuManagement;