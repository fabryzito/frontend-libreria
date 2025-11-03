"use client"
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import { useAuth } from "./context/AuthContext"
import { CartProvider } from "./context/CartContext"

// Pages
import Login from "./pages/Login"
import AdminDashboard from "./pages/admin/AdminDashboard"
import ProductsPage from "./pages/admin/ProductsPage"
import CategoriesPage from "./pages/admin/CategoriesPage"
import ProvidersPage from "./pages/admin/ProvidersPage"
import UsersPage from "./pages/admin/UsersPage"
import ClientsPage from "./pages/admin/ClientsPage"
import SalesPage from "./pages/admin/SalesPage"
import ReportsPage from "./pages/admin/ReportsPage"

// Client Pages
import ClientMarketplace from "./pages/client/ClientMarketplace"
import ClientCart from "./pages/client/ClientCart"
import ClientOrders from "./pages/client/ClientOrders"

// Employee Pages
import EmployeeDashboard from "./pages/employee/EmployeeDashboard"
import EmployeeSales from "./pages/employee/EmployeeSales"

function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />
  }

  return children
}

function App() {
  const { user } = useAuth()

  console.log("[v0] App rendering, user:", user)

  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />

          {/* Admin Routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/products"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <ProductsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/categories"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <CategoriesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/providers"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <ProvidersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <UsersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/clients"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <ClientsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/sales"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <SalesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/reports"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <ReportsPage />
              </ProtectedRoute>
            }
          />

          {/* Employee Routes */}
          <Route
            path="/employee"
            element={
              <ProtectedRoute allowedRoles={["employee"]}>
                <EmployeeDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/employee/sales"
            element={
              <ProtectedRoute allowedRoles={["employee"]}>
                <EmployeeSales />
              </ProtectedRoute>
            }
          />

          {/* Client Routes */}
          <Route
            path="/marketplace"
            element={
              <ProtectedRoute allowedRoles={["client"]}>
                <ClientMarketplace />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cart"
            element={
              <ProtectedRoute allowedRoles={["client"]}>
                <ClientCart />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute allowedRoles={["client"]}>
                <ClientOrders />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </CartProvider>
  )
}

export default App
