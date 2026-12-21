import React from "react";
import Logo from "../components/Logo";
import { useTheme } from "../contexts/ThemeContext";
import "../assets/styles/pages/Moved.scss";

const NEW_LAUNDRY_HOST = "spalatorie.osfiir.ro";

function Moved() {
  const { theme } = useTheme();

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
      </div>
    </main>
  );
}

export default Moved;
