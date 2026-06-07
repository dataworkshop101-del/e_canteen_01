import React, { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    FaArrowLeft,
    FaUser,
    FaClipboardList,
    FaTicketAlt,
    FaWallet,
    FaSignOutAlt,
    FaMinus,
    FaPlus,
} from "react-icons/fa";

import breakfastBanner from "../../assets/images/breakfast.jpg";
import lunchBanner from "../../assets/images/lunch.jpg";
import snacksBanner from "../../assets/images/snacks.jpg";

/* BREAKFAST */
import chaiImg from "../../assets/breakfast/chai.jpg";
import omletteImg from "../../assets/breakfast/omlette.jpg";
import parathaImg from "../../assets/breakfast/paratha.jpg";
import pohaImg from "../../assets/breakfast/poha.jpg";

/* LUNCH */
import paneerImg from "../../assets/lunch/paneer.jpg";
import rajmaImg from "../../assets/lunch/rajma.jpg";
import rotiImg from "../../assets/lunch/roti.jpg";
import thaliImg from "../../assets/lunch/thali.jpg";

/* SNACKS */
import burgerImg from "../../assets/snacks/burger.jpg";
import friesImg from "../../assets/snacks/fries.jpg";
import samosaImg from "../../assets/snacks/samosa.jpg";

import "./MenuDetails.css";

function MenuDetails() {
    const navigate = useNavigate();
    const { mealType } = useParams();

    const user = JSON.parse(localStorage.getItem("user"));

    const menuData = {
        breakfast: {
            title: "Breakfast Menu",
            time: "06:00 AM - 10:00 AM",
            banner: breakfastBanner,
            items: [
                {
                    id: 1,
                    name: "Poha",
                    price: 25,
                    image: pohaImg,
                },
                {
                    id: 2,
                    name: "Paratha",
                    price: 35,
                    image: parathaImg,
                },
                {
                    id: 3,
                    name: "Omlette",
                    price: 30,
                    image: omletteImg,
                },
                {
                    id: 4,
                    name: "Chai",
                    price: 10,
                    image: chaiImg,
                },
            ],
        },

        lunch: {
            title: "Lunch Menu",
            time: "11:30 AM - 02:30 PM",
            banner: lunchBanner,
            items: [
                {
                    id: 1,
                    name: "Paneer Curry",
                    price: 60,
                    image: paneerImg,
                },
                {
                    id: 2,
                    name: "Rajma",
                    price: 40,
                    image: rajmaImg,
                },
                {
                    id: 3,
                    name: "Roti",
                    price: 10,
                    image: rotiImg,
                },
                {
                    id: 4,
                    name: "Special Thali",
                    price: 90,
                    image: thaliImg,
                },
            ],
        },

        snacks: {
            title: "Snacks Menu",
            time: "04:00 PM - 06:00 PM",
            banner: snacksBanner,
            items: [
                {
                    id: 1,
                    name: "Burger",
                    price: 50,
                    image: burgerImg,
                },
                {
                    id: 2,
                    name: "French Fries",
                    price: 40,
                    image: friesImg,
                },
                {
                    id: 3,
                    name: "Samosa",
                    price: 15,
                    image: samosaImg,
                },
            ],
        },
    };

    const selectedMenu =
        menuData[mealType?.toLowerCase()];

    const [quantities, setQuantities] = useState({});

    const increaseQty = (id) => {
        setQuantities((prev) => ({
            ...prev,
            [id]: (prev[id] || 0) + 1,
        }));
    };

    const decreaseQty = (id) => {
        setQuantities((prev) => ({
            ...prev,
            [id]:
                (prev[id] || 0) > 0
                    ? prev[id] - 1
                    : 0,
        }));
    };

    const totalItems = useMemo(() => {
        return Object.values(quantities).reduce(
            (a, b) => a + b,
            0
        );
    }, [quantities]);

    const totalAmount = useMemo(() => {
        if (!selectedMenu) return 0;

        return selectedMenu.items.reduce(
            (sum, item) =>
                sum +
                item.price *
                (quantities[item.id] || 0),
            0
        );
    }, [quantities, selectedMenu]);

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };

    if (!selectedMenu) {
        return (
            <div className="menu-error">
                Menu Not Found
            </div>
        );
    }

    return (
        <div className="menu-page">

            <div className="menu-main-card">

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
                            Accountant General (A&E),
                            W.B.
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

                <div className="menu-content">

                    <button
                        className="back-button"
                        onClick={() => navigate(-1)}
                    >
                        <FaArrowLeft />
                        Back
                    </button>

                    <div className="banner-card">
                        <img
                            src={selectedMenu.banner}
                            alt={selectedMenu.title}
                        />
                    </div>

                    <div className="menu-title-section">
                        <h2>{selectedMenu.title}</h2>
                        <p>{selectedMenu.time}</p>
                    </div>

                    {selectedMenu.items.map((item) => (
                        <div
                            className="food-item-card"
                            key={item.id}
                        >
                            <div className="food-left">

                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="food-item-image"
                                />

                                <div>
                                    <h4>{item.name}</h4>
                                    <span>
                                        ₹{item.price}
                                    </span>
                                </div>

                            </div>

                            <div className="qty-section">

                                <button
                                    onClick={() =>
                                        decreaseQty(item.id)
                                    }
                                >
                                    <FaMinus />
                                </button>

                                <span>
                                    {quantities[item.id] || 0}
                                </span>

                                <button
                                    onClick={() =>
                                        increaseQty(item.id)
                                    }
                                >
                                    <FaPlus />
                                </button>

                            </div>
                        </div>
                    ))}

                    <div className="cart-summary">

                        <h3>
                            Items Selected : {totalItems}
                        </h3>

                        <h2>
                            Total Amount : ₹{totalAmount}
                        </h2>

                        <button
                            className="cart-btn"
                            onClick={() => {

                                const selectedItems = selectedMenu.items
                                    .filter(
                                        (item) => (quantities[item.id] || 0) > 0
                                    )
                                    .map((item) => ({
                                        id: item.id,
                                        name: item.name,
                                        qty: quantities[item.id],
                                        amount:
                                            item.price *
                                            quantities[item.id],
                                    }));

                                const cartData = {
                                    mealType,
                                    selectedItems,
                                    totalItems,
                                    totalAmount,
                                };

                                localStorage.setItem(
                                    "cart",
                                    JSON.stringify(cartData)
                                );

                                navigate("/payment");
                            }}
                        >
                            Add To Cart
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

export default MenuDetails;