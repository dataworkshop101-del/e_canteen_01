import { useLocation, useNavigate } from "react-router-dom";
import {
    FaBell,
    FaBoxOpen,
    FaBuilding,
    FaCalendarAlt,
    FaChartLine,
    FaClipboardList,
    FaCog,
    FaCreditCard,
    FaDownload,
    FaFileAlt,
    FaHeadset,
    FaHome,
    FaLandmark,
    FaMoneyBillWave,
    FaQrcode,
    FaReceipt,
    FaSearch,
    FaSignOutAlt,
    FaStore,
    FaUsers,
    FaUtensils,
    FaWallet,
} from "react-icons/fa";
import {
    ResponsiveContainer,
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Line,
    LineChart,
    Pie,
    Area,
    PieChart,
    XAxis,
    YAxis,
    Tooltip
} from "recharts";

import breakfastImg from "../../assets/breakfast/poha.jpg";
import lunchVegImg from "../../assets/lunch/paneer.jpg";
import lunchNonVegImg from "../../assets/lunch/thali.jpg";
import snacksImg from "../../assets/snacks/samosa.jpg";
import "./AdminDashboard.css";
import MenuManagement from "./MenuManagement";
import Store from "../admin/Store";
import Cashbook from "../admin/Cashbook";
import OrdersManagement from "../admin/OrdersManagement";
import WalletManagement from "./WalletManagement";

const blue = "#0b63f6";
const green = "#22b24c";
const orange = "#ff9f1c";
const pink = "#ff3d86";
const purple = "#6d28d9";

const sidebarItems = [
    { label: "Dashboard", icon: FaHome, path: "/admin" },
    { label: "Menu Management", icon: FaUtensils, path: "/admin/menu" },
    { label: "Orders Management", icon: FaClipboardList, path: "/admin/orders" },
    { label: "UPI Payments", icon: FaMoneyBillWave, path: "/admin/payments" },
    {
        label: "Wallet Management",
        icon: FaWallet,
        path: "/admin/wallet"
    },
    { label: "Users / Employees", icon: FaUsers, path: "/admin/users" },
    { label: "Canteen Counters", icon: FaStore, path: "/admin/counters" },
    { label: "Store / Inventory", icon: FaBoxOpen, path: "/admin/store-inventory" },

    { label: "Cashbook", icon: FaWallet, path: "/admin/cashbook" },
    { label: "Reports & Analytics", icon: FaChartLine, path: "/admin/reports" },
    { label: "Notifications", icon: FaBell, path: "/admin/notifications", badge: "8" },
    { label: "Settings", icon: FaCog, path: "/admin/settings" },
    { label: "Audit Logs", icon: FaFileAlt, path: "/admin/audit-logs" },
];

const kpis = [
    { label: "Total Users", value: "1,000", sub: "/ 1,000", note: "Daily Limit", icon: FaUsers, color: blue, progress: 100 },
    { label: "Total Orders Today", value: "982", note: "98.2% of limit", icon: FaClipboardList, color: green },
    { label: "Coupons Issued", value: "982", note: "98.2%", icon: FaQrcode, color: purple },
    { label: "Total Collection", value: "₹1,25,840", note: "Today", icon: FaWallet, color: "#f97316" },
    { label: "UPI Transactions", value: "978", note: "Success", icon: FaCreditCard, color: blue },
    { label: "Meals Served", value: "965", note: "Till Now", icon: FaUtensils, color: green },
];

const orderTrend = [
    { time: "06 AM", orders: 45 },
    { time: "08 AM", orders: 120 },
    { time: "10 AM", orders: 210 },
    { time: "12 PM", orders: 380 },
    { time: "02 PM", orders: 523 },
    { time: "04 PM", orders: 700 },
    { time: "06 PM", orders: 845 },
    { time: "08 PM", orders: 982 },
];

const mealDistribution = [
    { name: "Breakfast", value: 280, percent: "28.5%", color: blue },
    { name: "Lunch Veg", value: 337, percent: "34.3%", color: "#37a1ff" },
    { name: "Lunch Non-Veg", value: 166, percent: "16.9%", color: orange },
    { name: "Snacks", value: 179, percent: "18.2%", color: "#27c56f" },
    { name: "Dinner", value: 0, percent: "0%", color: purple },
];

const todayMenu = [
    { meal: "Breakfast", desc: "Poha + Tea", limit: "280/300", price: "₹30", image: breakfastImg, progress: 93 },
    { meal: "Lunch Veg", desc: "Rice + Dal + Paneer", limit: "337/500", price: "₹80", image: lunchVegImg, progress: 67 },
    { meal: "Lunch Non-Veg", desc: "Rice + Chicken Curry", limit: "166/300", price: "₹120", image: lunchNonVegImg, progress: 55 },
    { meal: "Snacks", desc: "Samosa + Tea", limit: "179/200", price: "₹20", image: snacksImg, progress: 90 },
];

const todayDate = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
});

const recentOrders = [
    [
        "ORD270526-0982",
        "Amit Kumar",
        "Finance",
        "Lunch - Veg",
        todayDate,
        "11:43 AM",
        "Paid",
        "₹80",
        "UPI"
    ],
    [
        "ORD270526-0981",
        "Neha Singh",
        "Railways",
        "Breakfast",
        todayDate,
        "11:42 AM",
        "Paid",
        "₹30",
        "UPI"
    ],
    [
        "ORD270526-0980",
        "Rajesh Verma",
        "Defence",
        "Lunch Non-Veg",
        todayDate,
        "11:41 AM",
        "Paid",
        "₹120",
        "UPI"
    ],
    [
        "ORD270526-0979",
        "Priya Sharma",
        "HR",
        "Snacks",
        todayDate,
        "11:40 AM",
        "Paid",
        "₹20",
        "UPI"
    ],
    [
        "ORD270526-0978",
        "Sandeep Yadav",
        "Accounts",
        "Lunch - Veg",
        todayDate,
        "11:39 AM",
        "Paid",
        "₹80",
        "UPI"
    ],
];

const activities = [
    ["New Order Placed", "Amit Kumar - Lunch Veg", "11:43 AM", FaClipboardList, green],
    ["Payment Successful", "₹80 via UPI - Google Pay", "11:42 AM", FaWallet, blue],
    ["Coupon Generated", "Token: LUN270526-0982", "11:42 AM", FaQrcode, orange],
    ["Meal Served", "Token: LUN270526-0976", "11:41 AM", FaUtensils, green],
    ["Menu Updated", "Lunch Menu Changed", "10:35 AM", FaCog, purple],
    ["User Registered", "Neha Verma (Finance Dept)", "09:20 AM", FaUsers, blue],
];

const monthlyCollection = [
    { day: "May 21", amount: 85000 },
    { day: "May 22", amount: 112000 },
    { day: "May 23", amount: 135000 },
    { day: "May 24", amount: 121000 },
    { day: "May 25", amount: 153000 },
    { day: "May 27", amount: 170000 },
];

const sectionData = {



    orders: {
        title: "Orders Management",
        icon: FaClipboardList,
        description:
            "Track live orders, payment status, pickup slots and completed meal transactions.",

        metrics: [
            ["Orders Today", "982"],
            ["Completed", "965"],
            ["Pending Pickup", "17"],
        ],

        columns: [
            "Order ID",
            "Employee",
            "Department",
            "Meal",
            "Date",
            "Created At",
            "Status",
            "Amount",
            "Payment Mode",
        ],

        rows: recentOrders,

        action: "Export Orders",
    },
    coupons: {
        title: "Coupons",
        icon: FaQrcode,
        description: "Issue QR coupons, monitor token validity, and manage counter redemption.",
        metrics: [["Issued", "982"], ["Redeemed", "965"], ["Remaining", "18"]],
        columns: ["Token", "Employee", "Meal", "Pickup", "Status"],
        rows: [
            ["LUN270526-0982", "Amit Kumar", "Lunch Veg", "12:30 PM", "Valid"],
            ["BRK270526-0021", "Neha Singh", "Breakfast", "08:30 AM", "Used"],
            ["SNK260526-0187", "Rajesh Verma", "Snacks", "04:30 PM", "Used"],
        ],
        action: "Generate Coupon",
    },
    payments: {
        title: "UPI Payments",
        icon: FaMoneyBillWave,
        description: "Review successful UPI transactions, refunds, failed payments, and settlements.",
        metrics: [["Success", "978"], ["Failed", "0"], ["Collection", "₹1,22,630"]],
        columns: ["Transaction ID", "Employee", "Method", "Amount", "Status"],
        rows: [
            ["UPI270526-982", "Amit Kumar", "Google Pay", "₹80", "Success"],
            ["UPI270526-981", "Neha Singh", "PhonePe", "₹30", "Success"],
            ["UPI270526-980", "Rajesh Verma", "BHIM UPI", "₹120", "Success"],
        ],
        action: "Download Settlement",
    },
    users: {
        title: "Users / Employees",
        icon: FaUsers,
        description: "Register employees, verify department mapping, and manage account status.",
        metrics: [["Total Users", "1,000"], ["Active", "982"], ["Blocked", "0"]],
        columns: ["Employee ID", "Name", "Department", "Mobile", "Status"],
        rows: [
            ["CG123456", "Amit Kumar", "Ministry of Finance", "9876543210", "Active"],
            ["CG123457", "Neha Singh", "Ministry of Railways", "9876500011", "Active"],
            ["CG123458", "Priya Sharma", "Dept. of Defence", "9876500012", "Active"],
        ],
        action: "Register User",
    },
    departments: {
        title: "Departments",
        icon: FaBuilding,
        description: "Maintain office departments and compare canteen usage department-wise.",
        metrics: [["Departments", "14"], ["Top Dept.", "Finance"], ["Orders", "238"]],
        columns: ["Department", "Office", "Users", "Orders", "Status"],
        rows: [
            ["Ministry of Finance", "North Block", "245", "238", "Active"],
            ["Ministry of Railways", "Rail Bhawan", "210", "196", "Active"],
            ["Dept. of Defence", "South Block", "176", "141", "Active"],
        ],
        action: "Add Department",
    },
    counters: {
        title: "Canteen Counters",
        icon: FaStore,
        description: "Monitor counters, active queues, staff assignment, and scan activity.",
        metrics: [["Counters", "3"], ["Active Orders", "962"], ["Staff Online", "8"]],
        columns: ["Counter", "Staff", "Queue", "Served", "Status"],
        rows: [
            ["Main Canteen Counter 1", "Ramesh", "32", "430", "Active"],
            ["Annex Canteen Counter 2", "Kavita", "21", "312", "Active"],
            ["Evening Counter 3", "Imran", "8", "220", "Active"],
        ],
        action: "Assign Staff",
    },
    inventory: {
        title: "Inventory",
        icon: FaBoxOpen,
        description: "Track ingredients and supplies used for daily meals.",
        metrics: [["Items", "48"], ["Low Stock", "4"], ["Updated", "Today"]],
        columns: ["Item", "Category", "Stock", "Reorder Level", "Status"],
        rows: [
            ["Rice", "Grains", "85 kg", "25 kg", "Available"],
            ["Paneer", "Dairy", "12 kg", "15 kg", "Low"],
            ["Tea", "Beverage", "38 kg", "10 kg", "Available"],
        ],
        action: "Update Stock",
    },
    reports: {
        title: "Reports & Analytics",
        icon: FaChartLine,
        description: "View collection trends, meal demand, department usage, and payment mix.",
        metrics: [["Collection", "₹1,25,840"], ["Utilization", "98.2%"], ["Top Meal", "Lunch Veg"]],
        columns: ["Report", "Period", "Generated By", "Status", "Action"],
        rows: [
            ["Daily Collection", todayDate, "Admin", "Ready", "Download"],
            ["Meal Demand", "This Week", "Admin", "Ready", "Download"],
            ["Department Usage", "This Month", "Admin", "Ready", "Download"],
        ],
        action: "Generate Report",
    },
    notifications: {
        title: "Notifications",
        icon: FaBell,
        description: "Send order updates, menu alerts, payment notices, and broadcast messages.",
        metrics: [["Unread", "8"], ["Sent Today", "46"], ["Critical", "0"]],
        columns: ["Title", "Audience", "Time", "Channel", "Status"],
        rows: activities.slice(0, 5).map(([title, msg, time]) => [title, msg, time, "In-App", "Sent"]),
        action: "Send Notice",
    },
    settings: {
        title: "Settings",
        icon: FaCog,
        description: "Configure coupon limits, pickup slots, roles, and payment preferences.",
        metrics: [["Coupon Limit", "1,000"], ["Pickup Slots", "12"], ["Roles", "4"]],
        columns: ["Setting", "Current Value", "Owner", "Updated", "Status"],
        rows: [
            ["Daily Coupon Limit", "1,000", "Super Admin", todayDate, "Active"],
            ["Default Pickup Slot", "12:30 PM", "Admin", todayDate, "Active"],
            ["UPI Gateway", "Enabled", "Finance", todayDate, "Active"],
        ],
        action: "Save Settings",
    },
    "audit-logs": {
        title: "Audit Logs",
        icon: FaFileAlt,
        description: "Review administrative activity with module, actor, and timestamp trail.",
        metrics: [["Events Today", "126"], ["Admins", "3"], ["Risk Alerts", "0"]],
        columns: ["Log ID", "User", "Action", "Module", "Time"],
        rows: [
            ["LOG-1028", "Admin", "Updated lunch menu", "Menu", "10:35 AM"],
            ["LOG-1027", "Admin", "Generated report", "Reports", "10:10 AM"],
            ["LOG-1026", "Staff", "Redeemed coupon", "Counters", "09:58 AM"],
        ],
        action: "Export Logs",
    },
    support: {
        title: "Support / Help",
        icon: FaHeadset,
        description: "Track help requests from employees, counters, and department admins.",
        metrics: [["Open Tickets", "5"], ["Resolved", "42"], ["Avg Time", "18m"]],
        columns: ["Ticket", "Raised By", "Issue", "Priority", "Status"],
        rows: [
            ["SUP-201", "Amit Kumar", "Coupon not visible", "Medium", "Open"],
            ["SUP-202", "Counter 1", "Scanner sync delay", "High", "In Progress"],
            ["SUP-203", "Neha Singh", "Payment receipt needed", "Low", "Resolved"],
        ],
        action: "Create Ticket",
    },
};

function AdminDashboard() {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const sectionKey =
        pathname.split("/").filter(Boolean)[1] || "dashboard";
    const isDashboard = sectionKey === "dashboard" || pathname === "/admin";

    const goTo = (path) => navigate(path);

    return (
        <div className="ec-admin">
            <aside className="ec-sidebar">
                <div className="ec-emblem">
                    <FaLandmark />
                </div>
                <div className="ec-profile">
                    <div className="ec-avatar">A</div>
                    <div>
                        <strong>Admin</strong>
                        <span>Super Administrator</span>
                        <small><i /> Online</small>
                    </div>
                </div>
                <nav className="ec-nav">
                    {sidebarItems.map((item) => {
                        const Icon = item.icon;
                        const active = item.path === "/admin" ? isDashboard : pathname.startsWith(item.path);
                        return (
                            <button className={active ? "active" : ""} key={item.path} onClick={() => goTo(item.path)}>
                                <Icon />
                                <span>{item.label}</span>
                                {item.badge && <b>{item.badge}</b>}
                            </button>
                        );
                    })}
                </nav>
                <button className="ec-logout" onClick={() => goTo("/login")}>
                    <FaSignOutAlt />
                    <span>Logout</span>
                </button>
            </aside>
            <div className="ec-workspace">
                <TopBar />

                {isDashboard ? (
                    <DashboardHome navigate={goTo} />
                ) : sectionKey === "menu" ? (
                    <MenuManagement />
                ) : sectionKey === "orders" ? (
                    <OrdersManagement />
                ) : sectionKey === "wallet" ? (
                    <WalletManagement />
                ) : sectionKey === "store-inventory" ? (
                    <Store />
                ) : sectionKey === "cashbook" ? (
                    <Cashbook />
                ) : (
                    <AdminSection sectionKey={sectionKey} />
                )}
            </div>
        </div>
    );
}

function TopBar() {
    return (
        <header className="ec-topbar">
            <div className="ec-title">
                <h1>eCanteen Admin Dashboard</h1>
                <p>Central Government Canteen - Food Coupon & Ordering System</p>
            </div>
            <label className="ec-search">
                <input placeholder="Search Employee / Order / Coupon..." />
                <FaSearch />
            </label>
            <div className="ec-actions">
                <IconBadge icon={FaBell} count="12" />
                <IconBadge icon={FaReceipt} count="5" />
                <div className="ec-user">
                    <div className="ec-mini-avatar">A</div>
                    <span><strong>Admin</strong><small>Super Administrator</small></span>
                </div>
                <div className="ec-date">
                    <strong>27 May 2026</strong>
                    <small>Wednesday, 11:45 AM</small>
                </div>
                <FaCalendarAlt className="calendar-icon" />
            </div>
        </header>
    );
}

function IconBadge({ icon: Icon, count }) {
    return (
        <button className="ec-icon-button">
            <Icon />
            <span>{count}</span>
        </button>
    );
}


function DashboardHome({ navigate }) {
    return (
        <main className="ec-dashboard">
            <section className="ec-kpis">
                {kpis.map((card) => {
                    const Icon = card.icon;
                    return (
                        <article className="ec-kpi" key={card.label}>
                            <div className="ec-kpi-icon" style={{ color: card.color, background: `${card.color}15` }}>
                                <Icon />
                            </div>
                            <div>
                                <small>{card.label}</small>
                                <h2>{card.value} <em>{card.sub}</em></h2>
                                <p>{card.note}</p>
                                {card.progress && <div className="thin-progress"><span style={{ width: `${card.progress}%` }} /></div>}
                            </div>
                        </article>
                    );
                })}
                <article className="ec-date-card">
                    <strong>27 May 2026</strong>
                    <span>Wednesday, 11:45 AM</span>
                </article>
            </section>

            <section className="ec-dashboard-layout">

                {/* ================= ROW 1 ================= */}

                <div className="dashboard-row row-1">

                    <Panel title="Today's Orders Overview" className="orders-panel">
                        <div className="chart-legend">
                            <span><i style={{ background: orange }} />Breakfast: 280</span>
                            <span><i style={{ background: blue }} />Lunch: 523</span>
                            <span><i style={{ background: green }} />Snacks: 179</span>
                            <span><i style={{ background: purple }} />Dinner: 0</span>
                        </div>

                        <ResponsiveContainer width="100%" height={260}>
                            <LineChart data={orderTrend}>

                                <defs>
                                    <linearGradient
                                        id="ordersGradient"
                                        x1="0"
                                        y1="0"
                                        x2="0"
                                        y2="1"
                                    >
                                        <stop
                                            offset="0%"
                                            stopColor="#0b63f6"
                                            stopOpacity={0.35}
                                        />

                                        <stop
                                            offset="100%"
                                            stopColor="#0b63f6"
                                            stopOpacity={0}
                                        />
                                    </linearGradient>
                                </defs>

                                <CartesianGrid
                                    stroke="#e8edf7"
                                    vertical={false}
                                />

                                <XAxis dataKey="time" />

                                <YAxis />

                                <Tooltip />

                                <Area
                                    type="monotone"
                                    dataKey="orders"
                                    fill="url(#ordersGradient)"
                                    stroke="none"
                                />

                                <Line
                                    type="monotone"
                                    dataKey="orders"
                                    stroke="#0b63f6"
                                    strokeWidth={4}
                                    dot={{
                                        r: 5,
                                        fill: "#0b63f6"
                                    }}
                                />

                            </LineChart>
                        </ResponsiveContainer>
                    </Panel>

                    <Panel title="Orders by Meal Type">
                        <div className="donut-wrap">
                            <ResponsiveContainer width="54%" height={180}>
                                <PieChart>
                                    <Pie data={mealDistribution} dataKey="value" innerRadius={50} outerRadius={75} paddingAngle={1}>
                                        {mealDistribution.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="donut-center">Total<strong>982</strong></div>
                            <div className="meal-list">
                                {mealDistribution.map((item) => (
                                    <span key={item.name}><i style={{ background: item.color }} />{item.name}<b>{item.percent} ({item.value})</b></span>
                                ))}
                            </div>
                        </div>
                    </Panel>

                    <Panel title="Today's Menu" action="Edit Menu" onAction={() => navigate("/admin/menu")}>
                        <div className="menu-list">
                            {todayMenu.map((item) => (
                                <div className="menu-line" key={item.meal}>
                                    <img src={item.image} alt={item.meal} />
                                    <div>
                                        <strong>{item.meal}</strong>
                                        <span>{item.desc}</span>
                                        <small>Limit: {item.limit.split("/")[1]}</small>
                                    </div>
                                    <b>{item.price}</b>
                                    <div className="menu-progress"><span style={{ width: `${item.progress}%` }} /></div>
                                    <em>{item.limit}</em>
                                </div>
                            ))}
                        </div>
                    </Panel>

                </div>

                {/* ================= ROW 2 ================= */}

                <div className="dashboard-row row-2">

                    <Panel title="Daily Coupon Limit (Max 1000)">
                        <div className="coupon-limit">
                            <div className="gauge"><span>982<strong>Issued</strong><small>1000 Max</small></span></div>
                            <div className="limit-stats">
                                <span>Remaining<b>18</b></span>
                                <span>Utilization<b>98.2%</b></span>
                                <span>Closed<b>0</b></span>
                            </div>
                        </div>
                    </Panel>

                    <Panel
                        className="recent-panel"
                        title="Recent Orders"
                        action="View All"
                        onAction={() => navigate("/admin/orders")}
                    >
                        <DataTable
                            columns={[
                                "Order ID",
                                "Employee",
                                "Department",
                                "Meal",
                                "Date",
                                "Created At",
                                "Status",
                                "Amount",
                                "Payment Mode",
                            ]}
                            rows={recentOrders}
                            compact
                        />
                    </Panel>

                    <Panel
                        title="Payment Summary"
                        className="payment-summary-panel"
                    >
                        <Summary
                            rows={[
                                ["Total Collection", "₹1,25,840.00"],
                                ["UPI Payments", "₹1,22,630.00"],
                                ["Cash Payments", "₹3,210.00"],
                                ["Refunds", "₹0.00"],
                                ["Success Transactions", "978"],
                                ["Failed Transactions", "0"],
                            ]}
                        />
                    </Panel>

                </div>

                {/* ================= ROW 3 ================= */}

                <div className="dashboard-row row-3">

                    <Panel
                        title="Monthly Collection Trend"
                        className="monthly-panel"
                    >
                        <ResponsiveContainer width="100%" height={260}>
                            <BarChart data={monthlyCollection}>
                                <XAxis dataKey="day" />
                                <YAxis />
                                <Tooltip />
                                <Bar
                                    dataKey="amount"
                                    fill={green}
                                    radius={[2, 2, 0, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </Panel>

                    <Panel
                        title="Payment Methods"
                        className="payment-method-panel"
                    >
                        <MiniDonut
                            rows={[
                                ["UPI", "96.5% (978)", blue],
                                ["Net Banking", "2.0% (20)", orange],
                                ["Wallet", "1.0% (10)", green],
                                ["Cash", "0.5% (5)", "#111827"],
                            ]}
                        />
                    </Panel>

                    <Panel title="Live Activity Feed" action="View All" onAction={() => navigate("/admin/notifications")}>
                        <div className="activity-list">
                            {activities.map(([title, desc, time, Icon, color]) => (
                                <div className="activity" key={`${title}-${time}`}>
                                    <span style={{ background: `${color}18`, color }}><Icon /></span>
                                    <p><strong>{title}</strong><small>{desc}</small></p>
                                    <em>{time}</em>
                                </div>
                            ))}
                        </div>
                    </Panel>

                    <Panel title="Canteen Counters Status">
                        <div className="counter-cards">
                            {[
                                ["Main Canteen", "Counter 1", "430", green],
                                ["Annex Canteen", "Counter 2", "312", orange],
                                ["Evening Counter", "Counter 3", "220", blue],
                            ].map(([name, counter, total, color]) => (
                                <span key={name}><strong>{name}</strong><small>{counter}</small><em>Active</em><b style={{ color }}>{total}</b></span>
                            ))}
                        </div>
                    </Panel>

                </div>

            </section>
        </main>
    );
}

function AdminSection({ sectionKey }) {
    const section = sectionData[sectionKey] || sectionData.reports;
    const Icon = section.icon;
    return (
        <main className="ec-section-page">
            <section className="section-hero">
                <div className="section-icon"><Icon /></div>
                <div>
                    <h2>{section.title}</h2>
                    <p>{section.description}</p>
                </div>
                <button>{section.action}</button>
            </section>

            <section className="section-metrics">
                {section.metrics.map(([label, value]) => (
                    <article key={label}>
                        <small>{label}</small>
                        <strong>{value}</strong>
                    </article>
                ))}
            </section>

            <section className="section-grid">
                <Panel
                    className="section-table full-width-table"
                    title={`${section.title} Records`}
                >
                    <DataTable columns={section.columns} rows={section.rows} />
                </Panel>
            </section>
        </main>
    );
}

function Panel({ title, action, onAction, className = "", children }) {
    return (
        <article className={`ec-panel ${className}`}>
            <div className="panel-head">
                <h3>{title}</h3>
                {action && <button onClick={onAction}>{action}</button>}
            </div>
            {children}
        </article>
    );
}

function DataTable({ columns, rows, compact = false }) {
    return (
        <div className="table-scroll">
            <table className={compact ? "compact-table" : ""}>
                <thead>
                    <tr>{columns.map((column) => <th key={column}>{column}</th>)}</tr>
                </thead>
                <tbody>
                    {rows.map((row) => (
                        <tr key={row.join("-")}>
                            {row.map((cell, index) => (
                                <td key={`${cell}-${index}`}>
                                    {String(cell).match(/Paid|Active|Success|Valid|Ready|Available|Sent/) ? <span className="status-pill">{cell}</span> : cell}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function Summary({ rows }) {
    return (
        <div className="summary-list">
            {rows.map(([label, value]) => (
                <span key={label}>{label}<strong>{value}</strong></span>
            ))}
        </div>
    );
}

function DepartmentBars() {
    const rows = [
        ["Ministry of Finance", 238, blue],
        ["Ministry of Railways", 196, purple],
        ["Dept. of Defence", 141, green],
        ["Others", 255, orange],
    ];
    return (
        <div className="dept-bars">
            {rows.map(([label, value, color]) => (
                <div key={label}>
                    <span>{label}<b>{value}</b></span>
                    <i><em style={{ width: `${Math.min(value / 2.6, 100)}%`, background: color }} /></i>
                </div>
            ))}
        </div>
    );
}

function MiniDonut({ center, rows }) {
    const data = rows.map(([name, label, color]) => ({ name, value: Number(label.match(/\d+/)?.[0] || 1), color }));
    return (
        <div className="mini-donut">
            <ResponsiveContainer width="48%" height={180}>
                <PieChart>
                    <Pie data={data} dataKey="value" innerRadius={48} outerRadius={72}>
                        {data.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                    </Pie>
                    <Tooltip />
                </PieChart>
            </ResponsiveContainer>
            {center && <div className="mini-center">Total<strong>{center}</strong></div>}
            <div className="meal-list compact">
                {rows.map(([name, label, color]) => (
                    <span key={name}><i style={{ background: color }} />{name}<b>{label}</b></span>
                ))}
            </div>
        </div>
    );
}

export default AdminDashboard;
