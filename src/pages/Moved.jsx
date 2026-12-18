import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../components/Logo";
import { useAuth } from "../utils/AuthContext";
import { useTheme } from "../contexts/ThemeContext";
import "../assets/styles/pages/Moved.scss";

const NEW_LAUNDRY_HOST = "spalatorie.osfiir.ro";

function Moved() {
  const { user, signInWithGoogle } = useAuth();
  const { theme } = useTheme();
  const { pathname } = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAdminLogin = async () => {
    setIsSubmitting(true);
    try {
      await signInWithGoogle();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="moved">
      <div className="moved__content">
        <div className="moved__logo">
          <Logo color={theme === "dark" ? "#FFFFFF" : "#050505"} />
        </div>
        <h1>Spălătoria a primit un update nou</h1>
        <p>
          Noua spălătorie se află pe <strong>{NEW_LAUNDRY_HOST}</strong>.
          Această pagină nu mai este activă.
        </p>
        <a className="btn btn-primary" href={`https://${NEW_LAUNDRY_HOST}`}>
          Mergi la noua spălătorie
        </a>

        {user?.role === "admin" && (
          <Link className="moved__admin" to="/admin">
            Panoul de administrare
          </Link>
        )}
        {!user && pathname.startsWith("/admin") && (
          <button
            type="button"
            className="moved__admin"
            onClick={handleAdminLogin}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Se conectează..." : "Autentificare administrator"}
          </button>
        )}
      </div>
    </main>
  );
}

export default Moved;
