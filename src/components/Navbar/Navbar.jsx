import React from "react";
import Logo from "../Logo/Logo";
import Search from "../Search/Search";
import Button from "../Button/Button";
import styles from "./Navbar.module.css";

const Navbar = ({ albums = [] }) => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navContent}>
        <div className={styles.logoContainer}>
          <Logo />
        </div>
        <Search albums={albums} />
        <div className={styles.buttonContainer}>
          <Button>Give Feedback</Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
