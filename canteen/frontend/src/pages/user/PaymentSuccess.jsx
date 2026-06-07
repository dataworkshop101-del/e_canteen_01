import React from "react";
import { useNavigate } from "react-router-dom";
import {
    FaCheckCircle,
    FaReceipt,
    FaTicketAlt,
} from "react-icons/fa";

import "./PaymentSuccess.css";

function PaymentSuccess() {
    const navigate = useNavigate();

    const paymentDetails = {
        orderId: "ORD1001",
        amount: "₹80",
        meal: "Lunch",
        paymentMode: "UPI",
        date: "02 Jun 2026",
        time: "12:05 PM",
    };

    return (
        <div className="success-container">

            {/* Success Animation */}

            <div className="success-card">

                <FaCheckCircle className="success-icon" />

                <h1>Payment Successful</h1>

                <p>
                    Your meal order has been
                    confirmed successfully.
                </p>

            </div>

            {/* Receipt */}

            <div className="receipt-card">

                <div className="receipt-header">

                    <FaReceipt />

                    <h3>Payment Receipt</h3>

                </div>

                <div className="receipt-row">
                    <span>Order ID</span>
                    <strong>
                        {paymentDetails.orderId}
                    </strong>
                </div>

                <div className="receipt-row">
                    <span>Meal</span>
                    <strong>
                        {paymentDetails.meal}
                    </strong>
                </div>

                <div className="receipt-row">
                    <span>Amount</span>
                    <strong>
                        {paymentDetails.amount}
                    </strong>
                </div>

                <div className="receipt-row">
                    <span>Payment Mode</span>
                    <strong>
                        {paymentDetails.paymentMode}
                    </strong>
                </div>

                <div className="receipt-row">
                    <span>Date</span>
                    <strong>
                        {paymentDetails.date}
                    </strong>
                </div>

                <div className="receipt-row">
                    <span>Time</span>
                    <strong>
                        {paymentDetails.time}
                    </strong>
                </div>

            </div>

            {/* Action Buttons */}

            <button
                className="coupon-btn"
                onClick={() =>
                    navigate("/coupons")
                }
            >

                <FaTicketAlt />

                Generate Coupon

            </button>

            <button
                className="home-btn"
                onClick={() =>
                    navigate("/home")
                }
            >
                Back To Home
            </button>

        </div>
    );
}

export default PaymentSuccess;