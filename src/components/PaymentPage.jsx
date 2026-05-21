// src/components/PaymentPage.jsx

import React from "react";
import logo2 from "../assets/logo2.png";

function PaymentPage({ onNext, onSkip }) {
  return (
    <div style={styles.page}>
      {/* Top Image Section */}
      <div style={styles.imageContainer}>
        <img
          src={logo2}
          alt="Dessert"
          style={styles.image}
        />

        {/* Skip */}
        <button
          style={styles.skipButton}
          onClick={onSkip}
        >
          Skip →
        </button>
      </div>

      {/* Bottom Card */}
      <div style={styles.card}>
        {/* Payment Icon */}
        <div style={styles.iconWrapper}>
          <svg
            width="45"
            height="45"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#F4511E"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect
              x="2"
              y="5"
              width="20"
              height="14"
              rx="2"
            />
            <line x1="2" y1="10" x2="22" y2="10" />
            <line x1="6" y1="15" x2="10" y2="15" />
          </svg>
        </div>

        {/* Title */}
        <h1 style={styles.title}>
          Easy Payment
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
          <div style={styles.activeDot}></div>
          <div style={styles.lightDot}></div>
        </div>

        {/* Next Button */}
        <button
          style={styles.nextButton}
          onClick={onNext}
        >
          Next
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#F4511E",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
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
    background: "transparent",
    border: "none",
    color: "#F4511E",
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
    boxSizing: "border-box",
  },

  iconWrapper: {
    marginTop: "10px",
    marginBottom: "12px",
  },

  title: {
    fontSize: "clamp(28px, 6vw, 38px)",
    color: "#F4511E",
    fontWeight: "800",
    margin: 0,
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
  },

  description: {
    marginTop: "18px",
    maxWidth: "320px",
    textAlign: "center",
    color: "#333",
    fontSize: "clamp(13px, 3.8vw, 16px)",
    lineHeight: "1.7",
    fontWeight: "500",
    fontFamily: "Arial, sans-serif",
  },

  indicatorWrapper: {
    display: "flex",
    alignItems: "center",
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

export default PaymentPage;