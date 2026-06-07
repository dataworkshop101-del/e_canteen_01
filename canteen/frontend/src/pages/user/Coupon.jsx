import React from "react";
import { useNavigate } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";
import {
    FaArrowLeft,
    FaDownload,
    FaCheckCircle,
} from "react-icons/fa";

import "./Coupon.css";

function Coupon() {
    const navigate = useNavigate();

    const couponData = {
        couponId: "CPN20260001",
        employeeId: "CG123456",
        employeeName: "Amit Kumar",
        mealType: "Lunch",
        amount: "₹80",
        pickupTime: "12:30 PM",
        date: "02 Jun 2026",
        validity: "Valid Today Only",
        status: "Active",
    };

    return (
        <div className="coupon-container">

            {/* Header */}

            <div className="coupon-header">

                <FaArrowLeft
                    className="back-icon"
                    onClick={() => navigate(-1)}
                />

                <h2>Meal Coupon</h2>

                <div></div>

            </div>

            {/* Status */}

            <div className="coupon-status">

                <FaCheckCircle />

                <span>
                    Payment Successful
                </span>

            </div>

            {/* Coupon Card */}

            <div className="coupon-card">

                <h3>eCanteen QR Coupon</h3>

                <div className="qr-wrapper">

                    <QRCodeCanvas
                        value={JSON.stringify(
                            couponData
                        )}
                        size={180}
                    />

                </div>

                <div className="coupon-details">

                    <div className="detail-row">
                        <span>Coupon ID</span>
                        <strong>
                            {couponData.couponId}
                        </strong>
                    </div>

                    <div className="detail-row">
                        <span>Employee ID</span>
                        <strong>
                            {couponData.employeeId}
                        </strong>
                    </div>

                    <div className="detail-row">
                        <span>Name</span>
                        <strong>
                            {couponData.employeeName}
                        </strong>
                    </div>

                    <div className="detail-row">
                        <span>Meal</span>
                        <strong>
                            {couponData.mealType}
                        </strong>
                    </div>

                    <div className="detail-row">
                        <span>Amount</span>
                        <strong>
                            {couponData.amount}
                        </strong>
                    </div>

                    <div className="detail-row">
                        <span>Pickup Time</span>
                        <strong>
                            {couponData.pickupTime}
                        </strong>
                    </div>

                    <div className="detail-row">
                        <span>Date</span>
                        <strong>
                            {couponData.date}
                        </strong>
                    </div>

                    <div className="detail-row">
                        <span>Status</span>

                        <strong className="active-status">
                            {couponData.status}
                        </strong>

                    </div>

                </div>

            </div>

            {/* Validity */}

            <div className="validity-card">

                <h4>Coupon Validity</h4>

                <p>
                    This coupon is valid only
                    for today and will expire
                    automatically at 11:59 PM.
                </p>

            </div>

            {/* Buttons */}

            <button className="download-btn">

                <FaDownload />

                Download Coupon

            </button>

            <button
                className="history-btn"
                onClick={() =>
                    navigate("/orders")
                }
            >
                View Orders
            </button>

        </div>
    );
}

export default Coupon;