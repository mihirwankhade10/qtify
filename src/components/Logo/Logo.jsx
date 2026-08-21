import React from "react";
import { Link } from "react-router-dom";
import styles from "./Logo.module.css";

const Logo = () => {
  return (
    <Link to="/" className={styles.logoLink}>
      <svg
        width="67"
        height="30"
        viewBox="0 0 67 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.logo}
      >
        <text
          x="0"
          y="24"
          fill="#FFFFFF"
          fontFamily="Poppins, sans-serif"
          fontWeight="700"
          fontSize="22"
        >
          Q
        </text>
        <text
          x="17"
          y="24"
          fill="#34C94B"
          fontFamily="Poppins, sans-serif"
          fontWeight="700"
          fontSize="22"
        >
          Tify
        </text>
      </svg>
    </Link>
  );
};

export default Logo;
