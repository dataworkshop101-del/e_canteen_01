import React from "react";
import {
    FaWallet,
    FaArrowDown,
    FaArrowUp,
} from "react-icons/fa";

import "./Wallet.css";

function Wallet() {
    const balance = 350;

    const transactions = [
        {
            id: 1,
            type: "credit",
            title: "Admin Recharge",
            amount: 1000,
            date: "02 Jun 2026",
        },

        {
            id: 2,
            type: "debit",
            title: "Lunch Purchase",
            amount: 80,
            date: "02 Jun 2026",
        },

        {
            id: 3,
            type: "debit",
            title: "Breakfast Purchase",
            amount: 30,
            date: "01 Jun 2026",
        },

        {
            id: 4,
            type: "credit",
            title: "Admin Recharge",
            amount: 500,
            date: "30 May 2026",
        },

        {
            id: 5,
            type: "debit",
            title: "Snacks Purchase",
            amount: 20,
            date: "29 May 2026",
        },
    ];

    return (
        <div className="wallet-container">

            {/* Header */}

            <div className="wallet-header">

                <h2>My Wallet</h2>

            </div>

            {/* Balance Card */}

            <div className="wallet-balance-card">

                <div className="wallet-icon">

                    <FaWallet />

                </div>

                <p>Available Balance</p>

                <h1>₹{balance}</h1>

            </div>

            {/* Stats */}

            <div className="wallet-stats">

                <div className="wallet-stat">

                    <span>Total Recharge</span>

                    <h3>₹1,500</h3>

                </div>

                <div className="wallet-stat">

                    <span>Total Spent</span>

                    <h3>₹130</h3>

                </div>

            </div>

            {/* History */}

            <div className="history-section">

                <h3>
                    Transaction History
                </h3>

                {transactions.map((txn) => (

                    <div
                        className="transaction-card"
                        key={txn.id}
                    >

                        <div
                            className={`transaction-icon ${txn.type === "credit"
                                    ? "credit"
                                    : "debit"
                                }`}
                        >

                            {txn.type === "credit" ? (
                                <FaArrowDown />
                            ) : (
                                <FaArrowUp />
                            )}

                        </div>

                        <div className="transaction-info">

                            <h4>{txn.title}</h4>

                            <p>{txn.date}</p>

                        </div>

                        <div
                            className={`transaction-amount ${txn.type === "credit"
                                    ? "credit-text"
                                    : "debit-text"
                                }`}
                        >

                            {txn.type === "credit"
                                ? `+₹${txn.amount}`
                                : `-₹${txn.amount}`}

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default Wallet;