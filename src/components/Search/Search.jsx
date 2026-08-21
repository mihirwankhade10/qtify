import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Search.module.css";
import { truncate, formatArtists } from "../../helpers/helpers";

const Search = ({ albums = [] }) => {
  const [inputValue, setInputValue] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const filteredAlbums = albums.filter((album) =>
    album.title.toLowerCase().includes(inputValue.toLowerCase())
  );

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    setShowDropdown(e.target.value.length > 0);
  };

  const handleSelect = (album) => {
    setInputValue("");
    setShowDropdown(false);
    navigate(`/album/${album.slug}`);
  };

  const handleBlur = () => {
    // Delay to allow click on dropdown items
    setTimeout(() => setShowDropdown(false), 200);
  };

  return (
    <div className={styles.searchWrapper}>
      <div className={styles.searchContainer}>
        <input
          type="text"
          placeholder="Search a song of your choice"
          className={styles.searchInput}
          value={inputValue}
          onChange={handleInputChange}
          onFocus={() => inputValue.length > 0 && setShowDropdown(true)}
          onBlur={handleBlur}
          id="search-input"
        />
        <button className={styles.searchButton} aria-label="Search">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15.5 14H14.71L14.43 13.73C15.41 12.59 16 11.11 16 9.5C16 5.91 13.09 3 9.5 3C5.91 3 3 5.91 3 9.5C3 13.09 5.91 16 9.5 16C11.11 16 12.59 15.41 13.73 14.43L14 14.71V15.5L19 20.49L20.49 19L15.5 14ZM9.5 14C7.01 14 5 11.99 5 9.5C5 7.01 7.01 5 9.5 5C11.99 5 14 7.01 14 9.5C14 11.99 11.99 14 9.5 14Z"
              fill="#FFFFFF"
            />
          </svg>
        </button>
      </div>
      {showDropdown && filteredAlbums.length > 0 && (
        <ul className={styles.dropdown} role="listbox">
          {filteredAlbums.slice(0, 8).map((album) => (
            <li
              key={album.id}
              className={styles.dropdownItem}
              onClick={() => handleSelect(album)}
              role="option"
              aria-selected={false}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                className={styles.itemIcon}
              >
                <path
                  d="M15.5 14H14.71L14.43 13.73C15.41 12.59 16 11.11 16 9.5C16 5.91 13.09 3 9.5 3C5.91 3 3 5.91 3 9.5C3 13.09 5.91 16 9.5 16C11.11 16 12.59 15.41 13.73 14.43L14 14.71V15.5L19 20.49L20.49 19L15.5 14ZM9.5 14C7.01 14 5 11.99 5 9.5C5 7.01 7.01 5 9.5 5C11.99 5 14 7.01 14 9.5C14 11.99 11.99 14 9.5 14Z"
                  fill="#929292"
                />
              </svg>
              <div className={styles.itemText}>
                <span className={styles.itemTitle}>{album.title}</span>
                <span className={styles.itemArtists}>
                  {truncate(formatArtists(album.songs?.slice(0, 2).map(s => s.artists[0]) || []), 30)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Search;
