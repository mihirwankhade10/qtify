import React from "react";
import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <div className={styles.textContent}>
          <h1 className={styles.headline}>
            100 Thousand Songs, ad-free
          </h1>
          <p className={styles.subtitle}>
            Over thousands podcast episodes
          </p>
        </div>
        <div className={styles.imageContainer}>
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop"
            alt="Headphones"
            className={styles.heroImage}
            width={212}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
