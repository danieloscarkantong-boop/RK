import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router";
import MainLayouts from "./Layouts/MainLayouts";
import ProtectedRoute from "./components/ProtectedRoute";

const HomePage = lazy(() => import("./components/pages/HomePage"));
const ProductDetailPage = lazy(
  () => import("./components/pages/ProductDetailPage"),
);
const LoginPage = lazy(() => import("./components/pages/LoginPage"));
const RegisterPage = lazy(() => import("./components/pages/RegisterPage"));
const AdminDashboardPage = lazy(
  () => import("./components/pages/AdminDashboardPage"),
);
const ProfilePage = lazy(() => import("./components/pages/ProfilePage"));

function PageFallback() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-7xl items-center justify-center px-4 font-mono text-xs uppercase text-brand-600">
      LOADING...
    </div>
  );
}

function App() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route element={<MainLayouts />}>
          <Route path="/" index element={<HomePage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
            <Route path="/admin" element={<AdminDashboardPage />} />
          </Route>
          <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
