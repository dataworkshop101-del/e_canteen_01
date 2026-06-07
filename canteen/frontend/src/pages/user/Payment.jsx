import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FaArrowLeft,
    FaUser,
    FaClipboardList,
    FaTicketAlt,
    FaWallet,
    FaSignOutAlt,
} from "react-icons/fa";

import "./Payment.css";

function Payment() {
    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    const cart = JSON.parse(
        localStorage.getItem("cart")
    );

    const walletBalance = 350;

    const totalItems = cart?.totalItems || 0;
    const totalAmount = cart?.totalAmount || 0;

    const selectedItems =
        cart?.selectedItems || [];

    const remainingBalance =
        walletBalance - totalAmount;

    const [paymentMethod, setPaymentMethod] =
        useState("Wallet");

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };


    return (
        <div className="payment-page">

            <div className="payment-main-card">

                {/* HEADER */}

                <div className="department-header">

                    <img
                        src="/images/images.png"
                        alt="Government Logo"
                        className="dept-logo"
                    />

                    <div className="dept-title">
                        <h1>
                            Office of the Principal
                            Accountant General (A&E), W.B.
                        </h1>

                        <p>
                            Treasury Buildings,
                            Kolkata - 700001
                        </p>
                    </div>

                    <img
                        src="/images/IA&AS_Logo.png"
                        alt="IAAS Logo"
                        className="dept-logo"
                    />

                </div>

                {/* CONTENT */}

                <div className="payment-content">

                    <button
                        className="back-button"
                        onClick={() => navigate(-1)}
                    >
                        <FaArrowLeft />
                        Back
                    </button>

                    <div className="payment-title">

                        <h2>Payment Summary</h2>

                        <p>
                            {user?.full_name}
                            {" | "}
                            {user?.username}
                        </p>

                    </div>

                    {/* ORDER SUMMARY */}

                    <div className="payment-card">

                        <h3>Order Summary</h3>

                        {selectedItems.length > 0 ? (
                            selectedItems.map(
                                (item, index) => (
                                    <div
                                        className="info-row"
                                        key={index}
                                    >
                                        <span>
                                            {item.name} x {item.qty}
                                        </span>

                                        <strong>
                                            ₹{item.amount}
                                        </strong>
                                    </div>
                                )
                            )
                        ) : (
                            <div className="info-row">
                                <span>
                                    No items selected
                                </span>
                            </div>
                        )}

                        <div className="info-row total-row">

                            <span>
                                Total Items
                            </span>

                            <strong>
                                {totalItems}
                            </strong>

                        </div>

                        <div className="info-row total-row">

                            <span>
                                Total Amount
                            </span>

                            <strong>
                                ₹{totalAmount}
                            </strong>

                        </div>

                    </div>

                    {/* PAYMENT METHOD */}

                    <div className="payment-card">

                        <h3>
                            Select Payment Method
                        </h3>

                        <label className="payment-option">

                            <input
                                type="radio"
                                checked={
                                    paymentMethod === "Wallet"
                                }
                                onChange={() =>
                                    setPaymentMethod(
                                        "Wallet"
                                    )
                                }
                            />

                            Wallet Balance
                            (₹{walletBalance})

                        </label>

                        <label className="payment-option">

                            <input
                                type="radio"
                                checked={
                                    paymentMethod === "BHIM UPI"
                                }
                                onChange={() =>
                                    setPaymentMethod(
                                        "BHIM UPI"
                                    )
                                }
                            />

                            BHIM UPI

                        </label>

                        <label className="payment-option">

                            <input
                                type="radio"
                                checked={
                                    paymentMethod === "PhonePe"
                                }
                                onChange={() =>
                                    setPaymentMethod(
                                        "PhonePe"
                                    )
                                }
                            />

                            PhonePe UPI

                        </label>

                        <label className="payment-option">

                            <input
                                type="radio"
                                checked={
                                    paymentMethod === "Google Pay"
                                }
                                onChange={() =>
                                    setPaymentMethod(
                                        "Google Pay"
                                    )
                                }
                            />

                            Google Pay

                        </label>

                        <label className="payment-option">

                            <input
                                type="radio"
                                checked={
                                    paymentMethod === "SuperMoney"
                                }
                                onChange={() =>
                                    setPaymentMethod(
                                        "SuperMoney"
                                    )
                                }
                            />

                            SuperMoney

                        </label>

                    </div>

                    {/* PAYMENT SUMMARY */}

                    <div className="payment-card">

                        <h3>
                            Payment Details
                        </h3>

                        <div className="info-row">

                            <span>
                                Selected Method
                            </span>

                            <strong>
                                {paymentMethod}
                            </strong>

                        </div>

                        <div className="info-row">

                            <span>
                                Amount To Pay
                            </span>

                            <strong>
                                ₹{totalAmount}
                            </strong>

                        </div>

                        {paymentMethod ===
                            "Wallet" && (
                                <>
                                    <div className="info-row">

                                        <span>
                                            Current Wallet
                                        </span>

                                        <strong>
                                            ₹{walletBalance}
                                        </strong>

                                    </div>

                                    <div className="info-row">

                                        <span>
                                            Balance After Payment
                                        </span>

                                        <strong className="wallet-balance">
                                            ₹{remainingBalance}
                                        </strong>

                                    </div>
                                </>
                            )}

                    </div>

                    {/* BUTTON */}

                    <div className="payment-bottom-action">
                        <button
                            className="pay-btn"
                            onClick={() => navigate("/paymentsuccess")}
                        >
                            Proceed To Pay
                        </button>
                    </div>

                </div>

                {/* FOOTER */}

                <div className="bottom-footer">

                    <div
                        className="footer-item"
                        onClick={() =>
                            navigate("/profile")
                        }
                    >
                        <FaUser />
                        <span>Profile</span>
                    </div>

                    <div
                        className="footer-item"
                        onClick={() =>
                            navigate("/orders")
                        }
                    >
                        <FaClipboardList />
                        <span>Orders</span>
                    </div>

                    <div
                        className="footer-item"
                        onClick={() =>
                            navigate("/coupons")
                        }
                    >
                        <FaTicketAlt />
                        <span>Coupons</span>
                    </div>

                    <div
                        className="footer-item"
                        onClick={() =>
                            navigate("/wallet")
                        }
                    >
                        <FaWallet />
                        <span>Wallet</span>
                    </div>

                    <div
                        className="footer-item"
                        onClick={handleLogout}
                    >
                        <FaSignOutAlt />
                        <span>Logout</span>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Payment;