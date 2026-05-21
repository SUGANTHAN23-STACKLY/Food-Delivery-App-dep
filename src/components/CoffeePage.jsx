import React from "react";
import coffeeImage from "../assets/coffee.png";

const CoffeePage = ({ onNext, onSkip }) => {
  return (
    <div style={styles.page}>
      {/* Image */}
      <div style={styles.imageContainer}>
        <img
          src={coffeeImage}
          alt="Coffee"
          style={styles.image}
        />

        {/* Skip */}
        <button
          type="button"
          style={styles.skipButton}
          onClick={onSkip}
        >
          Skip →
        </button>
      </div>

      {/* Card */}
      <div style={styles.card}>
        {/* Icon */}
        <div style={styles.iconWrapper}>
          ☕
        </div>

        {/* Title */}
        <h1 style={styles.title}>
          Fresh Coffee
        </h1>

        {/* Description */}
        <p style={styles.description}>
          Lorem ipsum dolor sit amet, conse ctetur
          adipiscing elit, sed do eiusmod tempor
          incididunt ut labore et dolore magna.
        </p>

        {/* Indicators */}
        <div style={styles.indicatorWrapper}>
          <div style={styles.lightDot}></div>
          <div style={styles.lightDot}></div>
          <div style={styles.activeDot}></div>
        </div>

        {/* Get Started */}
        <button
          type="button"
          style={styles.nextButton}
          onClick={onNext}
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

const styles = {
  page: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#F4511E",
    display: "flex",
    flexDirection: "column",
  },

  imageContainer: {
    position: "relative",
    width: "100%",
    height: "58vh",
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  skipButton: {
    position: "absolute",
    top: "18px",
    right: "18px",
    border: "none",
    background: "transparent",
    color: "#FFFFFF",
    fontSize: "18px",
    fontWeight: "700",
    cursor: "pointer",
  },

  card: {
    flex: 1,
    backgroundColor: "#ECECEC",
    borderTopLeftRadius: "38px",
    borderTopRightRadius: "38px",
    marginTop: "-25px",
    padding: "30px 24px 40px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  iconWrapper: {
    fontSize: "40px",
    marginBottom: "12px",
  },

  title: {
    fontSize: "32px",
    color: "#F4511E",
    fontWeight: "800",
    margin: 0,
  },

  description: {
    marginTop: "18px",
    maxWidth: "320px",
    textAlign: "center",
    color: "#333",
    fontSize: "15px",
    lineHeight: "1.7",
  },

  indicatorWrapper: {
    display: "flex",
    gap: "8px",
    marginTop: "28px",
  },

  lightDot: {
    width: "20px",
    height: "4px",
    borderRadius: "10px",
    backgroundColor: "#E8D89A",
  },

  activeDot: {
    width: "20px",
    height: "4px",
    borderRadius: "10px",
    backgroundColor: "#F4511E",
  },

  nextButton: {
    marginTop: "34px",
    width: "100%",
    maxWidth: "250px",
    padding: "15px",
    borderRadius: "50px",
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    fontSize: "20px",
    fontWeight: "700",
    cursor: "pointer",
  },
};

export default CoffeePage;