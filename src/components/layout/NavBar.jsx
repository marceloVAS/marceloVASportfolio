import { useState } from "react";
import styles from "./NavBar.module.css";
import { NavLink } from "react-router-dom";
import logoImg from "../../assets/img/vas-logo.svg";

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={styles.nav}>
      <NavLink to="/" onClick={closeMenu}>
        <img src={logoImg} width={150} alt="MarceloVAS home" />
      </NavLink>

      {/* Desktop menu */}
      <div className={styles.menu}>
        <NavLink className={styles.navLink} to="/" end>
          Home
        </NavLink>
        <NavLink className={styles.navLink} to="/about">
          About Me
        </NavLink>
        <NavLink className={styles.navLink} to="/contact">
          Contact
        </NavLink>
      </div>

      {/* Hamburger button */}
      <button
        className={`${styles.hamburger} ${menuOpen ? styles.open : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Mobile menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.show : ""}`}>
        <NavLink className={styles.navLink} to="/" end onClick={closeMenu}>
          Home
        </NavLink>
        <NavLink className={styles.navLink} to="/about" onClick={closeMenu}>
          About Me
        </NavLink>
        <NavLink className={styles.navLink} to="/contact" onClick={closeMenu}>
          Contact
        </NavLink>
      </div>
    </nav>
  );
}