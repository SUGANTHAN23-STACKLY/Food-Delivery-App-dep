// src/components/FingerprintPage.jsx

import React, { useState } from "react";
import fingerprintIcon from "../assets/fingerprint.png";

const FingerprintPage = ({
  onSkip,
  onContinue,
}) => {
  const [isScanning, setIsScanning] =
    useState(false);

  const [isVerified, setIsVerified] =
    useState(false);

  // HANDLE FINGERPRINT
  const handleFingerprint = () => {
    setIsScanning(true);

    // SIMULATE SCANNING
    setTimeout(() => {
      setIsScanning(false);
      setIsVerified(true);

      alert("Fingerprint Verified");

      // NAVIGATE AFTER SUCCESS
      if (onContinue) {
        onContinue();
      }
    }, 2000);
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <button style={styles.backButton}>
          ←
        </button>

        <h1 style={styles.headerTitle}>
          Set Your Fingerprint
        </h1>
      </div>

      {/* CARD */}
      <div style={styles.card}>
        {/* DESCRIPTION */}
        <p style={styles.description}>
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit,
          sed do eiusmod tempor incididunt
          ut labore et dolore.
        </p>

        {/* FINGERPRINT */}
        <div style={styles.imageWrapper}>
          <button
            style={{
              ...styles.fingerprintButton,

              transform: isScanning
                ? "scale(1.08)"
                : "scale(1)",

              opacity: isVerified ? 1 : 0.5,
            }}
            onClick={handleFingerprint}
          >
            <img
              src={fingerprintIcon}
              alt="Fingerprint"
              style={styles.fingerprintImage}
            />
          </button>
        </div>

        {/* STATUS */}
        <p style={styles.statusText}>
          {isScanning
            ? "Scanning Fingerprint..."
            : isVerified
            ? "Fingerprint Verified"
            : "Tap fingerprint to verify"}
        </p>

        {/* BUTTONS */}
        <div style={styles.buttonContainer}>
          <button
            style={styles.skipButton}
            onClick={onSkip}
          >
            Skip
          </button>

          <button
            style={{
              ...styles.continueButton,

              opacity: isVerified ? 1 : 0.5,
            }}
            disabled={!isVerified}
            onClick={onContinue}
          >
            Continue
          </button>
        </div>
      </div>

      {/* BOTTOM NAV */}
      <div style={styles.bottomNav}>
        <span>⌂</span>
        <span>⌘</span>
        <span>♡</span>
        <span>☰</span>
        <span>◉</span>
      </div>
    </div>
  );
};

const styles = {
  page: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#E8C65B",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    fontFamily: "Arial, sans-serif",
  },

  // HEADER
  header: {
    height: "22vh",
    minHeight: "140px",
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  backButton: {
    position: "absolute",
    left: "20px",
    top: "45%",
    transform: "translateY(-50%)",
    border: "none",
    background: "transparent",
    fontSize: "30px",
    color: "#F4511E",
    cursor: "pointer",
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: "clamp(28px, 7vw, 42px)",
    fontWeight: "800",
    textAlign: "center",
    margin: 0,
  },

  // CARD
  card: {
    flex: 1,
    backgroundColor: "#ECECEC",
    borderTopLeftRadius: "40px",
    borderTopRightRadius: "40px",
    padding: "32px 28px",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
  },

  description: {
    color: "#555",
    fontSize: "clamp(13px, 3.8vw, 16px)",
    lineHeight: "1.7",
  },

  // IMAGE
  imageWrapper: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  fingerprintButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    transition: "0.3s",
  },

  fingerprintImage: {
    width: "clamp(220px, 60vw, 320px)",
    height: "auto",
  },

  // STATUS
  statusText: {
    textAlign: "center",
    color: "#F4511E",
    fontWeight: "700",
    marginBottom: "20px",
    fontSize: "clamp(14px, 4vw, 18px)",
  },

  // BUTTONS
  buttonContainer: {
    display: "flex",
    gap: "14px",
    marginBottom: "20px",
  },

  skipButton: {
    flex: 1,
    padding: "16px",
    borderRadius: "50px",
    border: "none",
    backgroundColor: "#F5D5C7",
    color: "#F4511E",
    fontSize: "clamp(16px, 4vw, 22px)",
    fontWeight: "700",
    cursor: "pointer",
  },

  continueButton: {
    flex: 1,
    padding: "16px",
    borderRadius: "50px",
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    fontSize: "clamp(16px, 4vw, 22px)",
    fontWeight: "700",
    cursor: "pointer",
    transition: "0.3s",
  },

  // BOTTOM NAV
  bottomNav: {
    height: "72px",
    backgroundColor: "#F4511E",
    borderTopLeftRadius: "28px",
    borderTopRightRadius: "28px",
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    color: "#FFFFFF",
    fontSize: "clamp(22px, 6vw, 30px)",
  },
};

export default FingerprintPage;