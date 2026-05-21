
// src/components/YumQuickSplash.jsx

import React from "react";

function YumQuickSplash({
  onLogin,
  onSignup,
}) {
  const handleSignup = () => {
    onSignup();
  };

  return (
    <div style={styles.container}>
      {/* LOGO */}
      <div style={styles.logoWrapper}>
        <svg
          style={styles.logo}
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M100 150
               C70 120, 20 90, 40 50
               C55 20, 95 30, 100 60
               C105 30, 145 20, 160 50
               C180 90, 130 120, 100 150"
            stroke="#F8D25C"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle
            cx="55"
            cy="110"
            r="18"
            stroke="#F8D25C"
            strokeWidth="7"
          />

          <path
            d="M145 105 L165 85
               M155 115 L175 95
               M165 125 L185 105"
            stroke="#F8D25C"
            strokeWidth="7"
            strokeLinecap="round"
          />

          <path
            d="M85 150 Q100 165 115 150"
            stroke="#F8D25C"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* BRAND */}
      <div style={styles.textWrapper}>
        <span style={styles.yum}>YUM</span>

        <span style={styles.quick}>QUICK</span>
      </div>

      {/* DESCRIPTION */}
      <p style={styles.description}>
        Lorem ipsum dolor sit amet,
        consectetur adipiscing elit,
        sed do eiusmod.
      </p>

      {/* BUTTONS */}
      <div style={styles.buttonContainer}>
        {/* LOGIN */}
        <button
          style={styles.loginButton}
          onClick={onLogin}
        >
          Log In
        </button>

        {/* SIGNUP */}
        <button
          style={styles.signupButton}
          onClick={handleSignup}
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    width: "100%",
    backgroundColor: "#F4511E",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    boxSizing: "border-box",
  },

  logoWrapper: {
    marginBottom: "20px",
  },

  logo: {
    width: "180px",
  },

  textWrapper: {
    display: "flex",
    fontSize: "42px",
    fontWeight: "800",
    fontFamily: "Arial",
  },

  yum: {
    color: "#F8D25C",
  },

  quick: {
    color: "#FFFFFF",
  },

  description: {
    color: "#FFFFFF",
    textAlign: "center",
    maxWidth: "320px",
    lineHeight: "1.7",
    marginTop: "20px",
    marginBottom: "40px",
  },

  buttonContainer: {
    width: "100%",
    maxWidth: "320px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },

  loginButton: {
    width: "100%",
    padding: "15px",
    borderRadius: "50px",
    border: "none",
    backgroundColor: "#F8D25C",
    color: "#F4511E",
    fontSize: "20px",
    fontWeight: "700",
    cursor: "pointer",
  },

  signupButton: {
    width: "100%",
    padding: "15px",
    borderRadius: "50px",
    border: "none",
    backgroundColor: "#EFE0A7",
    color: "#F4511E",
    fontSize: "20px",
    fontWeight: "700",
    cursor: "pointer",
  },
};

export default YumQuickSplash;
