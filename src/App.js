import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Auth from "./pages/Auth";
import Home from "./pages/Home";
import MyBooks from "./pages/MyBooks";
import Profile from "./pages/Profile";
import Moved from "./pages/Moved";
import { ToastContainer } from "react-toastify";
import Navbar from "./components/Navbar";
import { SocketProvider } from "./utils/SocketContext";
import { AuthProvider, useAuth } from "./utils/AuthContext";
import {
  LaundryStatusProvider,
  useLaundryStatus,
} from "./utils/LaundryStatusContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import ProtectedRoute from "./components/ProtectedRoute";
import LoadingSpinner from "./components/LoadingSpinner";
import Admin from "./pages/Admin";
import "./assets/styles/theme.scss";
import "react-toastify/dist/ReactToastify.css";

function AppContent() {
  const { user } = useAuth();
  const { laundryActive, statusLoading } = useLaundryStatus();
  const { pathname } = useLocation();

  if (statusLoading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  // Când spălătoria e dezactivată rămâne accesibil doar panoul de admin
  const isAdminPath = /^\/admin\/?$/i.test(pathname);
  if (!laundryActive && isAdminPath && !user) {
    return (
      <main className="main-content">
        <Auth loginOnly />
      </main>
    );
  }
  if (!laundryActive && !(isAdminPath && user?.role === "admin")) {
    return <Moved />;
  }

  return (
    <>
      <ProtectedRoute requireAuth={false}>
        <Navbar />
      </ProtectedRoute>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Auth />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute requireAuth={true} requireApproval={true}>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute requireAuth={true}>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-books"
            element={
              <ProtectedRoute requireAuth={true}>
                <MyBooks />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute requireAuth={true} adminOnly={true}>
                <Admin />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SocketProvider>
          <BrowserRouter>
            <ToastContainer
              position="top-right"
              autoClose={3000}
              hideProgressBar={false}
              newestOnTop={false}
              stacked={true}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              theme="colored"
              aria-label="Notifications"
            />
            <LaundryStatusProvider>
              <AppContent />
            </LaundryStatusProvider>
          </BrowserRouter>
        </SocketProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
