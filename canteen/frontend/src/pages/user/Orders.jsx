import React, { useState } from "react";
import {
    FaClipboardList,
    FaCheckCircle,
    FaTimesCircle,
} from "react-icons/fa";

import "./Orders.css";

function Orders() {
    const [activeTab, setActiveTab] =
        useState("upcoming");

    const upcomingOrders = [
        {
            id: "ORD1001",
            meal: "Lunch",
            amount: "₹80",
            pickup: "12:30 PM",
            status: "Coupon Generated",
        },
        {
            id: "ORD1002",
            meal: "Breakfast",
            amount: "₹30",
            pickup: "09:00 AM",
            status: "Awaiting Pickup",
        },
    ];

    const completedOrders = [
        {
            id: "ORD0995",
            meal: "Lunch",
            amount: "₹80",
            date: "01 Jun 2026",
            status: "Redeemed",
        },
        {
            id: "ORD0994",
            meal: "Snacks",
            amount: "₹20",
            date: "31 May 2026",
            status: "Redeemed",
        },
    ];

    const cancelledOrders = [
        {
            id: "ORD0988",
            meal: "Breakfast",
            amount: "₹30",
            date: "28 May 2026",
            status: "Cancelled",
        },
    ];

    return (
        <div className="orders-container">

            <div className="orders-header">
                <h2>My Orders</h2>
            </div>

            {/* Tabs */}

            <div className="tabs">

                <button
                    className={
                        activeTab === "upcoming"
                            ? "active"
                            : ""
                    }
                    onClick={() =>
                        setActiveTab("upcoming")
                    }
                >
                    Upcoming
                </button>

                <button
                    className={
                        activeTab === "completed"
                            ? "active"
                            : ""
                    }
                    onClick={() =>
                        setActiveTab("completed")
                    }
                >
                    Completed
                </button>

                <button
                    className={
                        activeTab === "cancelled"
                            ? "active"
                            : ""
                    }
                    onClick={() =>
                        setActiveTab("cancelled")
                    }
                >
                    Cancelled
                </button>

            </div>

            {/* UPCOMING */}

            {activeTab === "upcoming" && (

                <div className="order-list">

                    {upcomingOrders.map((order) => (

                        <div
                            className="order-card"
                            key={order.id}
                        >

                            <div className="order-top">

                                <FaClipboardList />

                                <span>{order.id}</span>

                            </div>

                            <h3>{order.meal}</h3>

                            <p>
                                Amount :
                                {order.amount}
                            </p>

                            <p>
                                Pickup :
                                {order.pickup}
                            </p>

                            <span className="status upcoming">
                                {order.status}
                            </span>

                        </div>

                    ))}

                </div>

            )}

            {/* COMPLETED */}

            {activeTab === "completed" && (

                <div className="order-list">

                    {completedOrders.map((order) => (

                        <div
                            className="order-card"
                            key={order.id}
                        >

                            <div className="order-top">

                                <FaCheckCircle />

                                <span>{order.id}</span>

                            </div>

                            <h3>{order.meal}</h3>

                            <p>
                                Amount :
                                {order.amount}
                            </p>

                            <p>
                                Date :
                                {order.date}
                            </p>

                            <span className="status completed">
                                {order.status}
                            </span>

                        </div>

                    ))}

                </div>

            )}

            {/* CANCELLED */}

            {activeTab === "cancelled" && (

                <div className="order-list">

                    {cancelledOrders.map((order) => (

                        <div
                            className="order-card"
                            key={order.id}
                        >

                            <div className="order-top">

                                <FaTimesCircle />

                                <span>{order.id}</span>

                            </div>

                            <h3>{order.meal}</h3>

                            <p>
                                Amount :
                                {order.amount}
                            </p>

                            <p>
                                Date :
                                {order.date}
                            </p>

                            <span className="status cancelled">
                                {order.status}
                            </span>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default Orders;