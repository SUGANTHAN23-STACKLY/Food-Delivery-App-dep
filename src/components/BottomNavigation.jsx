
// src/components/BottomNavigation.jsx

import React from "react";

// IMPORT BUTTON IMAGES
import homebutton from "../assets/homebutton.png";
import bestsellerbutton from "../assets/bestsellerbutton.png";
import likebutton from "../assets/likebutton.png";

const BottomNavigation = ({
  onHome,
  onBestSeller,
  onFavorite,
  onOrders,
  onSupport,

  // NEW
  likedItems = [],
}) => {
  return (
    <div style={styles.bottomNav}>
      {/* HOME */}
      <div
        style={styles.navItem}
        onClick={onHome}
      >
        <img
          src={homebutton}
          alt="home"
          style={styles.navIcon}
        />
      </div>

      {/* BEST SELLER */}
      <div
        style={styles.navItem}
        onClick={onBestSeller}
      >
        <img
          src={bestsellerbutton}
          alt="best seller"
          style={styles.navIcon}
        />
      </div>

      {/* FAVORITE */}
      <div
        style={styles.navItem}
        onClick={onFavorite}
      >
        <img
          src={likebutton}
          alt="favorite"
          style={styles.navIcon}
        />

        {/* BADGE */}
        {likedItems.length > 0 && (
          <div style={styles.badge}>
            {likedItems.length}
          </div>
        )}
      </div>

      {/* ORDERS */}
      <div
        style={styles.navItem}
        onClick={onOrders}
      >
        📋
      </div>

      {/* SUPPORT */}
      <div
        style={styles.navItem}
        onClick={onSupport}
      >
        🎧
      </div>
    </div>
  );
};

const styles = {
  bottomNav: {
    position: "fixed",
    bottom: "0",
    left: "0",
    right: "0",
    height: "78px",
    backgroundColor: "#F4511E",
    borderTopLeftRadius: "35px",
    borderTopRightRadius: "35px",
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    zIndex: 999,
    boxShadow:
      "0 -2px 10px rgba(0,0,0,0.15)",
  },

  navItem: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    position: "relative",
  },

  navIcon: {
    width: "34px",
    height: "34px",
    objectFit: "contain",
  },

  // NEW BADGE
  badge: {
    position: "absolute",
    top: "-5px",
    right: "-10px",
    backgroundColor: "#FFFFFF",
    color: "#F4511E",
    width: "20px",
    height: "20px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "11px",
    fontWeight: "700",
  },
};

export default BottomNavigation;
