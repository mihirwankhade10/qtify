import React, { useState, useEffect } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import axios from "axios";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Section from "./components/Section/Section";
import Songs from "./components/Songs/Songs";
import "./App.css";

function App() {
  const [topAlbums, setTopAlbums] = useState([]);
  const [newAlbums, setNewAlbums] = useState([]);

  useEffect(() => {
    const fetchAlbums = async () => {
      try {
        const [topRes, newRes] = await Promise.all([
          axios.get("https://qtify-backend.labs.crio.do/albums/top"),
          axios.get("https://qtify-backend.labs.crio.do/albums/new"),
        ]);
        setTopAlbums(topRes.data);
        setNewAlbums(newRes.data);
      } catch (error) {
        console.error("Error fetching albums:", error);
      }
    };
    fetchAlbums();
  }, []);

  const allAlbums = [...topAlbums, ...newAlbums];

  return (
    <Router>
      <div className="app">
        <Navbar albums={allAlbums} />
        <Hero />
        <div className="sections">
          <Section
            title="Top Albums"
            data={topAlbums}
            type="album"
            showToggle={true}
          />
          <div className="divider" />
          <Section
            title="New Albums"
            data={newAlbums}
            type="album"
            showToggle={true}
          />
          <div className="divider" />
          <Songs />
        </div>
      </div>
    </Router>
  );
}

export default App;
