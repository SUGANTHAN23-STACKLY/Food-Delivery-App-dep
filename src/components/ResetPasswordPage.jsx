// src/components/ResetPasswordPage.jsx

import React, { useState } from "react";

const ResetPasswordPage = () => {
  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [password, setPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [errors, setErrors] = useState({});

  // VALIDATION
  const validateForm = () => {
    let newErrors = {};

    // PASSWORD
    if (!password.trim()) {
      newErrors.password =
        "Password is required";
    } else if (password.length < 6) {
      newErrors.password =
        "Password must be at least 6 characters";
    }

    // CONFIRM PASSWORD
    if (!confirmPassword.trim()) {
      newErrors.confirmPassword =
        "Confirm Password is required";
    } else if (
      password !== confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // SUBMIT
  const handleCreatePassword = () => {
    if (validateForm()) {
      alert("Password Reset Successfully");
    }
  };

  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <button style={styles.backButton}>
          ←
        </button>

        <h1 style={styles.headerTitle}>
          Set Password
        </h1>
      </div>

      {/* Main Card */}
      <div style={styles.card}>
        {/* Description */}
        <p style={styles.description}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          sed do eiusmod tempor incididunt ut labore et dolore
          magna aliqua.
        </p>

        {/* PASSWORD */}
        <div style={styles.inputGroup}>
          <label style={styles.label}>
            Password
          </label>

          <div style={styles.passwordWrapper}>
            <input
              type={
                showPassword ? "text" : "password"
              }
              placeholder="************"
              style={styles.passwordInput}
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            <button
              type="button"
              style={styles.eyeButton}
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              👁
            </button>
          </div>

          {errors.password && (
            <span style={styles.errorText}>
              {errors.password}
            </span>
          )}
        </div>

        {/* CONFIRM PASSWORD */}
        <div style={styles.inputGroup}>
          <label style={styles.label}>
            Confirm Password
          </label>

          <div style={styles.passwordWrapper}>
            <input
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              placeholder="************"
              style={styles.passwordInput}
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(
                  e.target.value
                )
              }
            />

            <button
              type="button"
              style={styles.eyeButton}
              onClick={() =>
                setShowConfirmPassword(
                  !showConfirmPassword
                )
              }
            >
              👁
            </button>
          </div>

          {errors.confirmPassword && (
            <span style={styles.errorText}>
              {errors.confirmPassword}
            </span>
          )}
        </div>

        {/* BUTTON */}
        <button
          style={styles.createButton}
          onClick={handleCreatePassword}
        >
          Create New Password
        </button>
      </div>

      {/* Bottom Navigation */}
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
  },

  description: {
    marginTop: "10px",
    color: "#555",
    fontSize: "clamp(13px, 3.8vw, 16px)",
    lineHeight: "1.7",
  },

  // INPUT GROUP
  inputGroup: {
    marginTop: "36px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  label: {
    color: "#333",
    fontSize: "clamp(18px, 4vw, 22px)",
    fontWeight: "700",
  },

  // PASSWORD WRAPPER
  passwordWrapper: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    backgroundColor: "#E8DDA8",
    borderRadius: "16px",
    paddingRight: "12px",
    boxSizing: "border-box",
  },

  passwordInput: {
    flex: 1,
    padding: "16px",
    border: "none",
    background: "transparent",
    fontSize: "16px",
    outline: "none",
  },

  eyeButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: "18px",
  },

  // ERROR
  errorText: {
    color: "red",
    fontSize: "13px",
    marginLeft: "4px",
  },

  // BUTTON
  createButton: {
    width: "100%",
    marginTop: "60px",
    padding: "16px",
    borderRadius: "50px",
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    fontSize: "clamp(18px, 5vw, 26px)",
    fontWeight: "700",
    cursor: "pointer",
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
    flexShrink: 0,
  },
};

export default ResetPasswordPage;