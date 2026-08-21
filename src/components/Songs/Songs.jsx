import React, { useState, useEffect } from "react";
import axios from "axios";
import { Tabs, Tab } from "@mui/material";
import Carousel from "../Carousel/Carousel";
import Card from "../Card/Card";
import styles from "./Songs.module.css";

const Songs = () => {
  const [songs, setSongs] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("all");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [songsRes, genresRes] = await Promise.all([
          axios.get("https://qtify-backend.labs.crio.do/songs"),
          axios.get("https://qtify-backend.labs.crio.do/genres"),
        ]);
        setSongs(songsRes.data);
        setGenres(genresRes.data.data || []);
      } catch (error) {
        console.error("Error fetching songs/genres:", error);
      }
    };
    fetchData();
  }, []);

  const handleTabChange = (event, newValue) => {
    setSelectedGenre(newValue);
  };

  const filteredSongs =
    selectedGenre === "all"
      ? songs
      : songs.filter((song) => song.genre.key === selectedGenre);

  const renderCard = (item) => <Card data={item} type="song" />;

  return (
    <section className={styles.songsSection}>
      <div className={styles.header}>
        <h2 className={styles.title}>Songs</h2>
      </div>
      <div className={styles.tabsContainer}>
        <Tabs
          value={selectedGenre}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          TabIndicatorProps={{
            style: {
              backgroundColor: "var(--color-green)",
              height: "3px",
              borderRadius: "3px",
            },
          }}
          sx={{
            "& .MuiTab-root": {
              fontFamily: "var(--font-family)",
              fontWeight: 600,
              fontSize: "14px",
              color: "var(--color-white)",
              textTransform: "none",
              padding: "8px 20px",
              minWidth: "auto",
              opacity: 0.7,
              transition: "all 0.2s ease",
              "&.Mui-selected": {
                color: "var(--color-green)",
                opacity: 1,
              },
              "&:hover": {
                opacity: 1,
              },
            },
            "& .MuiTabs-scrollButtons": {
              color: "var(--color-white)",
            },
            borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          <Tab label="All" value="all" />
          {genres.map((genre) => (
            <Tab key={genre.key} label={genre.label} value={genre.key} />
          ))}
        </Tabs>
      </div>
      <div className={styles.carouselContainer}>
        {filteredSongs.length > 0 ? (
          <Carousel data={filteredSongs} renderItem={renderCard} />
        ) : (
          <p className={styles.emptyMessage}>No songs found for this genre.</p>
        )}
      </div>
    </section>
  );
};

export default Songs;
