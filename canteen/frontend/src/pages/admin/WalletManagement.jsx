import React, { useState } from "react";
import {
    FaSearch,
    FaWallet,
    FaPlus,
    FaMinus,
    FaHistory,
} from "react-icons/fa";

import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
} from "recharts";

import "./WalletManagement.css";

function WalletManagement() {
    const [searchTerm, setSearchTerm] = useState("");

    const rechargeData = [
        { day: "Mon", amount: 12000 },
        { day: "Tue", amount: 15000 },
        { day: "Wed", amount: 11000 },
        { day: "Thu", amount: 17000 },
        { day: "Fri", amount: 24000 },
        { day: "Sat", amount: 21000 },
        { day: "Sun", amount: 18000 },
    ];

    const employees = [
        {
            id: "CG123456",
            name: "Amit Kumar",
            balance: 350,
        },
        {
            id: "CG123457",
            name: "Priya Sharma",
            balance: 620,
        },
        {
            id: "CG123458",
            name: "Raj Verma",
            balance: 120,
        },
        {
            id: "CG123459",
            name: "Neha Singh",
            balance: 840,
        },
    ];

    const filteredEmployees =
        employees.filter(
            (emp) =>
                emp.name
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase()) ||
                emp.id
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase())
        );

    return (
        <div className="wallet-page">

            <div className="wallet-header">
                <h1>Wallet Management</h1>

                <div className="wallet-search">

                    <FaSearch />

                    <input
                        type="text"
                        placeholder="Search Employee..."
                        value={searchTerm}
                        onChange={(e) =>
                            setSearchTerm(e.target.value)
                        }
                    />

                </div>
            </div>

            {/* KPI CARDS */}

            <div className="wallet-stats">

                <div className="wallet-stat-card">
                    <FaWallet />
                    <h3>₹4,85,620</h3>
                    <p>Total Wallet Balance</p>
                </div>

                <div className="wallet-stat-card">
                    <FaPlus />
                    <h3>₹52,000</h3>
                    <p>Recharge Today</p>
                </div>

                <div className="wallet-stat-card">
                    <FaHistory />
                    <h3>982</h3>
                    <p>Active Wallets</p>
                </div>

            </div>

            {/* CHART */}

            <div className="wallet-chart-card">

                <h2>Wallet Recharge Trend</h2>

                <ResponsiveContainer
                    width="100%"
                    height={350}
                >
                    <LineChart data={rechargeData}>

                        <CartesianGrid strokeDasharray="3 3" />

                        <XAxis dataKey="day" />

                        <YAxis />

                        <Tooltip />

                        <Line
                            type="monotone"
                            dataKey="amount"
                            stroke="#f59e0b"
                            strokeWidth={3}
                        />

                    </LineChart>
                </ResponsiveContainer>

            </div>

            {/* EMPLOYEE TABLE */}

            <div className="wallet-table-card">

                <h2>Employee Wallets</h2>

                <table>

                    <thead>

                        <tr>
                            <th>Employee ID</th>
                            <th>Name</th>
                            <th>Balance</th>
                            <th>Recharge</th>
                            <th>Deduct</th>
                        </tr>

                    </thead>

                    <tbody>

                        {filteredEmployees.map((emp) => (

                            <tr key={emp.id}>

                                <td>{emp.id}</td>

                                <td>{emp.name}</td>

                                <td>₹{emp.balance}</td>

                                <td>
                                    <button className="recharge-btn">
                                        Recharge
                                    </button>
                                </td>

                                <td>
                                    <button className="deduct-btn">
                                        Deduct
                                    </button>
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

            {/* TRANSACTION HISTORY */}

            <div className="history-card">

                <h2>Recent Transactions</h2>

                <table>

                    <thead>

                        <tr>
                            <th>Date</th>
                            <th>Employee</th>
                            <th>Amount</th>
                            <th>Type</th>
                        </tr>

                    </thead>

                    <tbody>

                        <tr>
                            <td>01 Jun 2026</td>
                            <td>Amit Kumar</td>
                            <td>₹500</td>
                            <td>Recharge</td>
                        </tr>

                        <tr>
                            <td>01 Jun 2026</td>
                            <td>Priya Sharma</td>
                            <td>₹200</td>
                            <td>Recharge</td>
                        </tr>

                        <tr>
                            <td>31 May 2026</td>
                            <td>Raj Verma</td>
                            <td>₹100</td>
                            <td>Deduct</td>
                        </tr>

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default WalletManagement;