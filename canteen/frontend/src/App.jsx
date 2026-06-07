import { Routes, Route } from "react-router-dom";

// Auth
import Login from "./pages/auth/Login";

// User Pages
import Home from "./pages/user/Home";
import Menu from "./pages/user/Menu";
import Payment from "./pages/user/Payment";
import PaymentSuccess from "./pages/user/PaymentSuccess";
import Profile from "./pages/user/Profile";
import Orders from "./pages/user/Orders";
import Coupon from "./pages/user/Coupon";
import Wallet from "./pages/user/Wallet";
import MenuDetails from "./pages/employee/MenuDetails";

// Admin Pages
import MenuManagement from "./pages/admin/MenuManagement";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Store from "./pages/admin/Store";
import Cashbook from "./pages/admin/Cashbook";
import OrdersManagement from "./pages/admin/OrdersManagement";

function App() {
  return (
    <Routes>

      {/* Authentication */}
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />

      {/* User Routes */}
      <Route path="/home" element={<Home />} />

      <Route path="/payment" element={<Payment />} />
      <Route
        path="/payment-success"
        element={<PaymentSuccess />}
      />
      <Route path="/orders" element={<Orders />} />
      <Route path="/coupons" element={<Coupon />} />
      <Route path="/wallet" element={<Wallet />} />
      <Route path="/profile" element={<Profile />} />

      <Route
        path="/menu/:mealType"
        element={<MenuDetails />}
      />

      {/* Admin Routes */}


      <Route
        path="/admin"
        element={<AdminDashboard />}
      />

      <Route
        path="/admin/menu"
        element={<AdminDashboard />}
      />

      <Route path="/admin/orders" element={<AdminDashboard />} />

      <Route
        path="/admin/payments"
        element={<AdminDashboard />}
      />

      <Route
        path="/admin/users"
        element={<AdminDashboard />}
      />

      <Route
        path="/admin/counters"
        element={<AdminDashboard />}
      />

      <Route
        path="/admin/store-inventory"
        element={<AdminDashboard />}
      />

      <Route
        path="/admin/cashbook"
        element={<AdminDashboard />}
      />

      <Route
        path="/admin/reports"
        element={<AdminDashboard />}
      />

      <Route
        path="/admin/notifications"
        element={<AdminDashboard />}
      />

      <Route
        path="/admin/settings"
        element={<AdminDashboard />}
      />

      <Route
        path="/admin/audit-logs"
        element={<AdminDashboard />}
      />

      <Route
        path="/admin/wallet"
        element={<AdminDashboard />}
      />

      {/* Fallback */}
      <Route
        path="*"
        element={<Login />}
      />

    </Routes>
  );
}

export default App;