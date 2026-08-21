import React from "react";
import { Chip } from "@mui/material";
import styles from "./Card.module.css";

const Card = ({ data, type = "album" }) => {
  const { image, title, follows, likes } = data;
  const chipLabel = type === "song"
    ? `${likes} Likes`
    : `${follows} Follows`;

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img
          src={image}
          alt={title}
          className={styles.cardImage}
          loading="lazy"
        />
      </div>
      <div className={styles.cardInfo}>
        <Chip
          label={chipLabel}
          size="small"
          sx={{
            backgroundColor: "var(--color-chip-bg)",
            color: "var(--color-chip-text)",
            fontFamily: "var(--font-family)",
            fontSize: "10px",
            fontWeight: 600,
            height: "22px",
            borderRadius: "4px",
            "& .MuiChip-label": {
              padding: "0 8px",
            },
          }}
        />
        <p className={styles.cardTitle} title={title}>
          {title}
        </p>
      </div>
    </div>
  );
};

export default Card;
