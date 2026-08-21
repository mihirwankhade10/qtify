import React, { useState } from "react";
import Carousel from "../Carousel/Carousel";
import Card from "../Card/Card";
import styles from "./Section.module.css";

const Section = ({ title, data = [], type = "album", showToggle = true }) => {
  const [isCollapsed, setIsCollapsed] = useState(true);

  const toggleView = () => {
    setIsCollapsed((prev) => !prev);
  };

  const renderCard = (item) => <Card data={item} type={type} />;

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        {showToggle && (
          <button className={styles.toggleButton} onClick={toggleView}>
            {isCollapsed ? "Show All" : "Collapse"}
          </button>
        )}
      </div>
      <div className={styles.content}>
        {isCollapsed ? (
          <Carousel data={data} renderItem={renderCard} />
        ) : (
          <div className={styles.grid}>
            {data.map((item) => (
              <Card key={item.id} data={item} type={type} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Section;
