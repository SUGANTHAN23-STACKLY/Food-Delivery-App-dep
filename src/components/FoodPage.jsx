import React from "react";
import pizzaImage from "../assets/pizza.png";
import logo1 from "../assets/logo1.png";

const FoodPage = ({ onNext, onSkip }) => {
  return (
    <div style={styles.nextPage}>
      {/* Top Pizza Image */}
      <div style={styles.imageWrapper}>
        <img
          src={pizzaImage}
          alt="Pizza"
          style={styles.pizzaImage}
        />

        {/* Skip Button */}
        <button
          style={styles.skipButton}
          onClick={onSkip}
        >
          Skip →
        </button>
      </div>

      {/* Bottom Container */}
      <div style={styles.bottomCard}>
        {/* Drag Bar */}
        <div style={styles.dragBar}></div>

        {/* Logo */}
        <img
          src={logo1}
          alt="Logo"
          style={styles.logo}
        />

        {/* Title */}
        <h1 style={styles.title}>Order For Food</h1>

        {/* Description */}
        <p style={styles.subText}>
          Lorem ipsum dolor sit amet, conse ctetur adipiscing elit,
          sed do eiusmod tempor incididunt ut labore et dolore magna.
        </p>

        {/* NEXT BUTTON */}
        <button
          type="button"
          style={styles.nextButton}
          onClick={onNext}
        >
          Next
        </button>
      </div>
    </div>
  );
};

const styles = {
  nextPage: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#F4511E",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },

  imageWrapper: {
    width: "100%",
    height: "48vh",
    position: "relative",
  },

  pizzaImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  // SKIP BUTTON
  skipButton: {
    position: "absolute",
    top: "18px",
    right: "18px",
    background: "transparent",
    border: "none",
    color: "#FFFFFF",
    fontSize: "18px",
    fontWeight: "700",
    cursor: "pointer",
  },

  bottomCard: {
    flex: 1,
    backgroundColor: "#F4F4F4",
    borderTopLeftRadius: "40px",
    borderTopRightRadius: "40px",
    marginTop: "-25px",
    padding: "24px 22px 40px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    boxSizing: "border-box",
  },

  dragBar: {
    width: "60px",
    height: "6px",
    borderRadius: "20px",
    backgroundColor: "#C7C7C7",
    marginBottom: "20px",
  },

  logo: {
    width: "clamp(55px, 16vw, 75px)",
    height: "auto",
    marginBottom: "14px",
  },

  title: {
    fontSize: "clamp(22px, 5vw, 30px)",
    fontWeight: "800",
    color: "#F4511E",
    margin: 0,
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
  },

  subText: {
    marginTop: "14px",
    fontSize: "clamp(12px, 3.5vw, 15px)",
    lineHeight: "1.7",
    color: "#666",
    textAlign: "center",
    maxWidth: "320px",
    fontFamily: "Arial, sans-serif",
  },

  nextButton: {
    marginTop: "30px",
    width: "100%",
    maxWidth: "300px",
    padding: "14px 20px",
    borderRadius: "50px",
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    fontSize: "clamp(16px, 4vw, 20px)",
    fontWeight: "700",
    cursor: "pointer",
  },
};

export default FoodPage;