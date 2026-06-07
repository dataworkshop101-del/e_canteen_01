import React from "react";
import {
    FaWallet,
    FaMoneyBillWave,
    FaBalanceScale,
    FaChartBar,
    FaPlus,
    FaUniversity,
    FaFileInvoiceDollar
} from "react-icons/fa";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis
} from "recharts";

import "./Cashbook.css";

function Cashbook() {

    const incomeExpenseData = [
        { name: "Income", value: 18450, color: "#22c55e" },
        { name: "Expense", value: 7320, color: "#ef4444" }
    ];

    const paymentModeData = [
        { mode: "Cash", amount: 8250 },
        { mode: "UPI", amount: 7800 },
        { mode: "Bank", amount: 2400 },
        { mode: "Wallet", amount: 1600 }
    ];

    return (
        <div className="cashbook-page">

            {/* HEADER */}

            <div className="cashbook-header">
                <h1>Cashbook Management</h1>
            </div>

            {/* KPI CARDS */}

            <div className="cashbook-kpis">

                <div className="cashbook-kpi">
                    <FaMoneyBillWave className="cashbook-icon green" />
                    <div>
                        <h2>₹18,450</h2>
                        <p>Today's Income</p>
                    </div>
                </div>

                <div className="cashbook-kpi">
                    <FaFileInvoiceDollar className="cashbook-icon red" />
                    <div>
                        <h2>₹7,320</h2>
                        <p>Today's Expense</p>
                    </div>
                </div>

                <div className="cashbook-kpi">
                    <FaBalanceScale className="cashbook-icon blue" />
                    <div>
                        <h2>₹11,130</h2>
                        <p>Closing Balance</p>
                    </div>
                </div>

                <div className="cashbook-kpi">
                    <FaWallet className="cashbook-icon purple" />
                    <div>
                        <h2>₹1,25,430</h2>
                        <p>This Month Balance</p>
                    </div>
                </div>

            </div>

            {/* ==========================
                ROW 1
            ========================== */}

            <div className="cashbook-summary-row">

                {/* DONUT CHART */}

                <div className="cashbook-card">

                    <h3 className="summary-title">
                        TODAY'S CASHBOOK SUMMARY
                        <span>(27-May-2025)</span>
                    </h3>

                    <div className="income-expense-wrapper">

                        <div className="chart-container">

                            <ResponsiveContainer
                                width="100%"
                                height={250}
                            >
                                <PieChart>

                                    <Pie
                                        data={incomeExpenseData}
                                        dataKey="value"
                                        innerRadius={55}
                                        outerRadius={90}
                                        paddingAngle={0}
                                    >
                                        {incomeExpenseData.map((entry) => (
                                            <Cell
                                                key={entry.name}
                                                fill={entry.color}
                                            />
                                        ))}
                                    </Pie>

                                    <Tooltip />

                                </PieChart>
                            </ResponsiveContainer>

                            <div className="pie-center-text">
                                <span>Total</span>
                                <strong>₹25,770</strong>
                            </div>

                        </div>

                        <div className="cashbook-legend">

                            <div className="legend-item">
                                <span className="legend-dot income"></span>
                                Income (₹18,450)
                            </div>

                            <div className="legend-item">
                                <span className="legend-dot expense"></span>
                                Expense (₹7,320)
                            </div>

                        </div>

                    </div>

                </div>

                {/* BAR CHART */}

                <div className="cashbook-card">

                    <h3>Payment Mode Collection</h3>

                    <ResponsiveContainer
                        width="90%"
                        height={260}
                    >
                        <BarChart data={paymentModeData}>
                            <XAxis dataKey="mode" />
                            <YAxis />
                            <Tooltip />

                            <Bar
                                dataKey="amount"
                                fill="#1d63e8"
                                barSize={42}
                                radius={[4, 4, 0, 0]}
                            />
                        </BarChart>
                    </ResponsiveContainer>

                </div>

                {/* QUICK ACTIONS */}

                <div className="cashbook-card quick-actions-card">

                    <h3>Cashbook Quick Actions</h3>

                    <div className="cashbook-action-grid">

                        <div className="cash-action-card">
                            <div className="cash-icon green">
                                <FaPlus />
                            </div>
                            <span>Add Receipt</span>
                        </div>

                        <div className="cash-action-card">
                            <div className="cash-icon red">
                                <FaFileInvoiceDollar />
                            </div>
                            <span>Add Payment</span>
                        </div>

                        <div className="cash-action-card">
                            <div className="cash-icon blue">
                                <FaUniversity />
                            </div>
                            <span>Bank Transaction</span>
                        </div>

                        <div className="cash-action-card">
                            <div className="cash-icon purple">
                                <FaFileInvoiceDollar />
                            </div>
                            <span>Daily Closing</span>
                        </div>

                        <div className="cash-action-card">
                            <div className="cash-icon orange">
                                <FaChartBar />
                            </div>
                            <span>Cashbook Report</span>
                        </div>

                    </div>

                </div>

            </div>

            {/* ==========================
                ROW 2
            ========================== */}

            <div className="cashbook-receipt-payment-row">

                <div className="cashbook-card">

                    <h3>Recent Receipts</h3>

                    <table>
                        <thead>
                            <tr>
                                <th>Receipt No</th>
                                <th>From</th>
                                <th>Amount</th>
                                <th>Mode</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>RCPT-1020</td>
                                <td>Meal Coupons</td>
                                <td>₹6,250</td>
                                <td>UPI</td>
                            </tr>

                            <tr>
                                <td>RCPT-1019</td>
                                <td>Catering Advance</td>
                                <td>₹5,000</td>
                                <td>Bank</td>
                            </tr>

                            <tr>
                                <td>RCPT-1018</td>
                                <td>Staff Collection</td>
                                <td>₹2,400</td>
                                <td>Cash</td>
                            </tr>

                            <tr>
                                <td>RCPT-1017</td>
                                <td>Misc Income</td>
                                <td>₹4,800</td>
                                <td>UPI</td>
                            </tr>
                        </tbody>
                    </table>

                </div>

                <div className="cashbook-card">

                    <h3>Recent Payments</h3>

                    <table>
                        <thead>
                            <tr>
                                <th>Payment No</th>
                                <th>To</th>
                                <th>Amount</th>
                                <th>Mode</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>PAY-2006</td>
                                <td>Vegetable Supplier</td>
                                <td>₹2,150</td>
                                <td>Cash</td>
                            </tr>

                            <tr>
                                <td>PAY-2005</td>
                                <td>Milk Supplier</td>
                                <td>₹1,100</td>
                                <td>Bank</td>
                            </tr>

                            <tr>
                                <td>PAY-2004</td>
                                <td>Gas Agency</td>
                                <td>₹1,350</td>
                                <td>UPI</td>
                            </tr>

                            <tr>
                                <td>PAY-2003</td>
                                <td>Cleaning Material</td>
                                <td>₹980</td>
                                <td>Cash</td>
                            </tr>
                        </tbody>
                    </table>

                </div>

            </div>

            {/* ==========================
                ROW 3
            ========================== */}

            <div className="cashbook-bottom-row">

                {/* BANK */}

                <div className="cashbook-card">

                    <h3>Bank Transactions</h3>

                    <table>
                        <thead>
                            <tr>
                                <th>Bank</th>
                                <th>Reference</th>
                                <th>Amount</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>SBI</td>
                                <td>SBI-4323521</td>
                                <td>₹5,000</td>
                                <td className="success">Success</td>
                            </tr>

                            <tr>
                                <td>HDFC</td>
                                <td>HDFC52314</td>
                                <td>₹7,800</td>
                                <td className="success">Success</td>
                            </tr>

                            <tr>
                                <td>ICICI</td>
                                <td>ICIBK4512</td>
                                <td>₹2,400</td>
                                <td className="pending">Pending</td>
                            </tr>
                        </tbody>
                    </table>

                </div>

                {/* DAILY CLOSING */}

                <div className="cashbook-card">

                    <h3>Daily Cash Closing</h3>

                    <div className="closing-box">

                        <div>
                            <span>Opening Balance</span>
                            <strong>₹10,250</strong>
                        </div>

                        <div>
                            <span>Total Income</span>
                            <strong>₹20,880</strong>
                        </div>

                        <div>
                            <span>Total Expense</span>
                            <strong>₹7,320</strong>
                        </div>

                        <div className="highlight">
                            <span>Closing Balance</span>
                            <strong>₹23,810</strong>
                        </div>

                        <div>
                            <span>Closed By</span>
                            <strong>Admin User</strong>
                        </div>

                    </div>

                </div>

                {/* REPORT */}

                <div className="cashbook-card cashbook-report-card">

                    <h3>Cashbook Report</h3>

                    <div className="report-box">

                        <div className="report-icon">
                            <FaChartBar />
                        </div>

                        <div>
                            <p>
                                Generate and view detailed
                                cashbook reports.
                            </p>

                            <button className="report-btn">
                                View Cashbook Report
                            </button>
                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Cashbook;