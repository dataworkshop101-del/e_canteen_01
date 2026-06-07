import React from "react";
import {
    FaClipboardList,
    FaDownload
} from "react-icons/fa";

import "./OrdersManagement.css";

const orders = [
    {
        id: "ORD270526-0982",
        employee: "Amit Kumar",
        department: "Finance",
        meal: "Lunch - Veg",
        date: "04 Jun 2026",
        time: "11:43 AM",
        status: "Paid",
        amount: "₹80",
        payment: "UPI"
    },
    {
        id: "ORD270526-0981",
        employee: "Neha Singh",
        department: "Railways",
        meal: "Breakfast",
        date: "04 Jun 2026",
        time: "11:42 AM",
        status: "Paid",
        amount: "₹30",
        payment: "UPI"
    },
    {
        id: "ORD270526-0980",
        employee: "Rajesh Verma",
        department: "Defence",
        meal: "Lunch Non-Veg",
        date: "04 Jun 2026",
        time: "11:41 AM",
        status: "Paid",
        amount: "₹120",
        payment: "UPI"
    },
    {
        id: "ORD270526-0979",
        employee: "Priya Sharma",
        department: "HR",
        meal: "Snacks",
        date: "04 Jun 2026",
        time: "11:40 AM",
        status: "Paid",
        amount: "₹20",
        payment: "UPI"
    },
    {
        id: "ORD270526-0978",
        employee: "Sandeep Yadav",
        department: "Accounts",
        meal: "Lunch - Veg",
        date: "04 Jun 2026",
        time: "11:39 AM",
        status: "Paid",
        amount: "₹80",
        payment: "UPI"
    }
];

function OrdersManagement() {
    return (
        <div className="orders-management">

            <div className="orders-header-card">

                <div className="orders-header-left">

                    <div className="orders-icon-box">
                        <FaClipboardList />
                    </div>

                    <div>
                        <h2>Orders Management</h2>
                        <p>
                            Track live orders, payment status,
                            pickup slots and completed meal transactions.
                        </p>
                    </div>

                </div>

                <button className="export-btn">
                    <FaDownload />
                    Export Orders
                </button>

            </div>

            <div className="orders-stats">

                <div className="stat-card">
                    <small>Orders Today</small>
                    <h2>982</h2>
                </div>

                <div className="stat-card">
                    <small>Completed</small>
                    <h2>965</h2>
                </div>

                <div className="stat-card">
                    <small>Pending Pickup</small>
                    <h2>17</h2>
                </div>

            </div>

            <div className="orders-table-card">

                <div className="table-title">
                    Orders Management Records
                </div>

                <table>

                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Employee</th>
                            <th>Department</th>
                            <th>Meal</th>
                            <th>Date</th>
                            <th>Created At</th>
                            <th>Status</th>
                            <th>Amount</th>
                            <th>Payment Mode</th>
                        </tr>
                    </thead>

                    <tbody>

                        {orders.map((order) => (
                            <tr key={order.id}>

                                <td>{order.id}</td>
                                <td>{order.employee}</td>
                                <td>{order.department}</td>
                                <td>{order.meal}</td>
                                <td>{order.date}</td>
                                <td>{order.time}</td>

                                <td>
                                    <span className="paid-badge">
                                        {order.status}
                                    </span>
                                </td>

                                <td>{order.amount}</td>
                                <td>{order.payment}</td>

                            </tr>
                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default OrdersManagement;