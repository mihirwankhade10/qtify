import React from "react";
import styles from "./CarouselNavButton.module.css";

const LeftNavButton = ({ onClick, disabled }) => {
  if (disabled) return null;

  return (
    <button
      className={`${styles.navButton} ${styles.left}`}
      onClick={onClick}
      aria-label="Previous"
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M15.41 7.41L14 6L8 12L14 18L15.41 16.59L10.83 12L15.41 7.41Z"
          fill="currentColor"
        />
      </svg>
    </button>
  );
};

export default LeftNavButton;
