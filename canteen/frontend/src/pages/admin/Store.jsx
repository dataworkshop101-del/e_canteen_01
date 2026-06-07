import React from "react";
import {
    FaBoxOpen,
    FaRupeeSign,
    FaExclamationTriangle,
    FaCalendarAlt,
    FaPlus,
    FaShoppingCart,
    FaArrowDown,
    FaArrowUp,
    FaExchangeAlt,
    FaFileAlt,
    FaCartPlus,
    FaDownload,
    FaUpload,
    FaCog,
    FaChartBar
} from "react-icons/fa";
import "./Store.css";

function Store() {
    const stockData = [
        {
            code: "ITM001",
            name: "Rice (Premium)",
            category: "Grains",
            unit: "Kg",
            stock: 320,
            min: 100,
            status: "In Stock",
            value: "25,600",
        },
        {
            code: "ITM002",
            name: "Wheat Flour",
            category: "Grains",
            unit: "Kg",
            stock: 150,
            min: 80,
            status: "In Stock",
            value: "7,500",
        },
        {
            code: "ITM003",
            name: "Moong Dal",
            category: "Pulses",
            unit: "Kg",
            stock: 45,
            min: 30,
            status: "Low Stock",
            value: "4,950",
        },
        {
            code: "ITM004",
            name: "Refined Oil",
            category: "Oil",
            unit: "Ltr",
            stock: 28,
            min: 30,
            status: "Low Stock",
            value: "3,920",
        },
    ];

    return (
        <div className="store-page">
            <div className="store-header">
                <h1>Store / Inventory Management</h1>
            </div>

            {/* KPI CARDS */}
            <div className="kpi-grid">
                <div className="kpi-card">
                    <FaBoxOpen className="kpi-icon blue" />
                    <div>
                        <h2>156</h2>
                        <p>Total Items</p>
                    </div>
                </div>

                <div className="kpi-card">
                    <FaRupeeSign className="kpi-icon green" />
                    <div>
                        <h2>₹4,85,320</h2>
                        <p>Current Stock Value</p>
                    </div>
                </div>

                <div className="kpi-card">
                    <FaExclamationTriangle className="kpi-icon orange" />
                    <div>
                        <h2>18</h2>
                        <p>Low Stock Items</p>
                    </div>
                </div>

                <div className="kpi-card">
                    <FaCalendarAlt className="kpi-icon red" />
                    <div>
                        <h2>12</h2>
                        <p>Expiring Soon</p>
                    </div>
                </div>
            </div>

            {/* STOCK TABLE */}
            <div className="card">
                <div className="card-header">
                    <h3>Current Stock Summary</h3>
                </div>

                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Item Code</th>
                                <th>Item Name</th>
                                <th>Category</th>
                                <th>Unit</th>
                                <th>Current Stock</th>
                                <th>Min Stock</th>
                                <th>Status</th>
                                <th>Value (₹)</th>
                            </tr>
                        </thead>

                        <tbody>
                            {stockData.map((item) => (
                                <tr key={item.code}>
                                    <td>{item.code}</td>
                                    <td>{item.name}</td>
                                    <td>{item.category}</td>
                                    <td>{item.unit}</td>
                                    <td>{item.stock}</td>
                                    <td>{item.min}</td>
                                    <td>
                                        <span
                                            className={
                                                item.status === "In Stock"
                                                    ? "badge success"
                                                    : "badge warning"
                                            }
                                        >
                                            {item.status}
                                        </span>
                                    </td>
                                    <td>{item.value}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* QUICK ACTIONS */}
            <div className="card">
                <h3 className="section-title">Store Quick Actions</h3>

                <div className="action-grid">

                    <div className="action-card">
                        <div className="action-icon green-bg">
                            <FaPlus />
                        </div>
                        <span>Add Item</span>
                    </div>

                    <div className="action-card">
                        <div className="action-icon orange-bg">
                            <FaCartPlus />
                        </div>
                        <span>New Purchase (GRN)</span>
                    </div>

                    <div className="action-card">
                        <div className="action-icon blue-bg">
                            <FaDownload />
                        </div>
                        <span>Stock In</span>
                    </div>

                    <div className="action-card">
                        <div className="action-icon purple-bg">
                            <FaUpload />
                        </div>
                        <span>Stock Issue</span>
                    </div>

                    <div className="action-card">
                        <div className="action-icon red-bg">
                            <FaCog />
                        </div>
                        <span>Stock Adjustment</span>
                    </div>

                    <div className="action-card">
                        <div className="action-icon green-bg">
                            <FaFileAlt />
                        </div>
                        <span>View Reports</span>
                    </div>

                </div>
            </div>

            {/* TWO COLUMN */}
            <div className="two-column">
                <div className="card">
                    <h3>Recent Purchases (GRN)</h3>

                    <table>
                        <thead>
                            <tr>
                                <th>GRN No.</th>
                                <th>Supplier</th>
                                <th>Date</th>
                                <th>Amount</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>GRN-1024</td>
                                <td>Shivam Traders</td>
                                <td>27-May-2025</td>
                                <td>₹12,450</td>
                            </tr>

                            <tr>
                                <td>GRN-1023</td>
                                <td>Fresh Foods Pvt Ltd</td>
                                <td>26-May-2025</td>
                                <td>₹8,250</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="card">
                    <h3>Recent Stock Issues</h3>

                    <table>
                        <thead>
                            <tr>
                                <th>Issue No.</th>
                                <th>Department</th>
                                <th>Date</th>
                                <th>Amount</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>ISS-2045</td>
                                <td>Kitchen</td>
                                <td>27-May-2025</td>
                                <td>₹2,350</td>
                            </tr>

                            <tr>
                                <td>ISS-2044</td>
                                <td>Canteen</td>
                                <td>26-May-2025</td>
                                <td>₹1,670</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ALERTS */}

        </div>
    );
}

export default Store;