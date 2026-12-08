// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import Catalog from "./components/Catalog";
// import Information from "./components/Information";
// import Footer from "./components/Footer";

import MainLayouts from "./Layouts/MainLayouts";
import HomePage from "./components/pages/HomePage";
import ProductDetailPage from "./components/pages/ProductDetailPage";
import { Routes, Route } from "react-router";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./components/pages/LoginPage";
import RegisterPage from "./components/pages/RegisterPage";
import AdminDashboardPage from "./components/pages/AdminDashboardPage";
import ProfilePage from "./components/pages/ProfilePage";
// import OrdersPage from "./components/pages/OrdersPage";

function App() {
  return (
    <Routes>
      <Route element={<MainLayouts />}>
        <Route path="/" index element={<HomePage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        {/* <Route element={<ProtectedRoute />}>
          <Route path="/orders" element={<OrdersPage />} />
        </Route> */}
        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
          <Route path="/admin" element={<AdminDashboardPage />} />
        </Route>
        <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
