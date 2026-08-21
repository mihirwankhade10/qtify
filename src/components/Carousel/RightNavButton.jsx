import React from "react";
import styles from "./CarouselNavButton.module.css";

const RightNavButton = ({ onClick, disabled }) => {
  if (disabled) return null;

  return (
    <button
      className={`${styles.navButton} ${styles.right}`}
      onClick={onClick}
      aria-label="Next"
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M8.59 16.59L10 18L16 12L10 6L8.59 7.41L13.17 12L8.59 16.59Z"
          fill="currentColor"
        />
      </svg>
    </button>
  );
};

export default RightNavButton;
