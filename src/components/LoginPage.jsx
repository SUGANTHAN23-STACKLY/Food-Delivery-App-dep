// src/components/LoginPage.jsx

import React, { useState } from "react";

import googleIcon from "../assets/google.png";
import fbIcon from "../assets/fb.png";
import fingerprintIcon from "../assets/fingerprint.png";

const LoginPage = ({
  onSignup,
  onForgotPassword,
  onFingerprint,
  onLoginSuccess,
}) => {
  const [showPassword, setShowPassword] =
    useState(false);

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [errors, setErrors] =
    useState({});

  // VALIDATION
  const validateForm = () => {
    let newErrors = {};

    // EMAIL
    if (!email.trim()) {
      newErrors.email =
        "Email or Mobile Number is required";
    }

    // PASSWORD
    if (!password.trim()) {
      newErrors.password =
        "Password is required";
    } else if (
      password.length < 6
    ) {
      newErrors.password =
        "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors)
        .length === 0
    );
  };

  // LOGIN
  const handleLogin = () => {

    // FORM VALIDATION
    if (!validateForm()) {
      return;
    }

    // CHECK SIGNUP
    const isSignedUp =
      localStorage.getItem(
        "isSignedUp"
      );

    // GET USER DATA
    const savedUser =
      JSON.parse(
        localStorage.getItem(
          "foodUser"
        )
      );

    // IF USER NOT SIGNED UP
    if (
      !isSignedUp ||
      !savedUser
    ) {
      alert(
        "Please signup first"
      );

      return;
    }

    // CHECK EMAIL + PASSWORD
    if (
      email ===
        savedUser.email &&
      password ===
        savedUser.password
    ) {
      // SAVE LOGIN STATUS
      localStorage.setItem(
        "isLoggedIn",
        "true"
      );

      alert(
        "Login Successful"
      );

      // MOVE HOME
      if (onLoginSuccess) {
        onLoginSuccess();
      }
    } else {
      alert(
        "Invalid email or password"
      );
    }
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <button style={styles.backButton}>
          ←
        </button>

        <h1 style={styles.headerTitle}>
          Log In
        </h1>
      </div>

      {/* CARD */}
      <div style={styles.card}>
        {/* WELCOME */}
        <h2 style={styles.welcome}>
          Welcome
        </h2>

        <p style={styles.description}>
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit,
          sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua.
        </p>

        {/* EMAIL */}
        <div style={styles.inputGroup}>
          <label style={styles.label}>
            Email or Mobile Number
          </label>

          <input
            type="text"
            placeholder="example@example.com"
            style={styles.input}
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
          />

          {errors.email && (
            <span
              style={
                styles.errorText
              }
            >
              {errors.email}
            </span>
          )}
        </div>

        {/* PASSWORD */}
        <div style={styles.inputGroup}>
          <label style={styles.label}>
            Password
          </label>

          <div
            style={
              styles.passwordWrapper
            }
          >
            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="************"
              style={
                styles.passwordInput
              }
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
            />

            <button
              type="button"
              style={
                styles.eyeButton
              }
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
            >
              👁
            </button>
          </div>

          {errors.password && (
            <span
              style={
                styles.errorText
              }
            >
              {
                errors.password
              }
            </span>
          )}
        </div>

        {/* FORGOT PASSWORD */}
        <div
          style={
            styles.forgotContainer
          }
        >
          <button
            type="button"
            style={
              styles.forgotButton
            }
            onClick={
              onForgotPassword
            }
          >
            Forget Password
          </button>
        </div>

        {/* LOGIN BUTTON */}
        <button
          style={styles.loginButton}
          onClick={handleLogin}
        >
          Log In
        </button>

        {/* SOCIAL TEXT */}
        <p style={styles.socialText}>
          or sign up with
        </p>

        {/* SOCIAL BUTTONS */}
        <div
          style={
            styles.socialContainer
          }
        >
          {/* GOOGLE */}
          <button
            style={
              styles.socialButton
            }
          >
            <img
              src={googleIcon}
              alt="Google"
              style={
                styles.socialIcon
              }
            />
          </button>

          {/* FACEBOOK */}
          <button
            style={
              styles.socialButton
            }
          >
            <img
              src={fbIcon}
              alt="Facebook"
              style={
                styles.socialIcon
              }
            />
          </button>

          {/* FINGERPRINT */}
          <button
            style={
              styles.socialButton
            }
            onClick={
              onFingerprint
            }
          >
            <img
              src={
                fingerprintIcon
              }
              alt="Fingerprint"
              style={
                styles.socialIcon
              }
            />
          </button>
        </div>

        {/* SIGNUP */}
        <p style={styles.signupText}>
          Don’t have an account?{" "}
          <span
            style={
              styles.signupLink
            }
            onClick={onSignup}
          >
            Sign Up
          </span>
        </p>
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
    fontFamily:
      "Arial, sans-serif",
  },

  header: {
    height: "22vh",
    minHeight: "140px",
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    paddingTop: "20px",
    boxSizing: "border-box",
  },

  backButton: {
    position: "absolute",
    left: "20px",
    top: "45%",
    transform:
      "translateY(-50%)",
    border: "none",
    background: "transparent",
    fontSize:
      "clamp(24px, 6vw, 34px)",
    color: "#F4511E",
    cursor: "pointer",
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize:
      "clamp(30px, 8vw, 44px)",
    fontWeight: "800",
    margin: 0,
  },

  card: {
    flex: 1,
    backgroundColor: "#ECECEC",
    borderTopLeftRadius: "40px",
    borderTopRightRadius:
      "40px",
    padding:
      "clamp(24px, 6vw, 36px)",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
  },

  welcome: {
    margin: 0,
    color: "#3A1F1F",
    fontSize:
      "clamp(28px, 8vw, 40px)",
    fontWeight: "800",
  },

  description: {
    marginTop: "14px",
    color: "#555",
    fontSize:
      "clamp(13px, 3.8vw, 16px)",
    lineHeight: "1.7",
  },

  inputGroup: {
    marginTop: "30px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  label: {
    color: "#3A1F1F",
    fontSize:
      "clamp(15px, 4vw, 18px)",
    fontWeight: "700",
  },

  input: {
    width: "100%",
    padding: "15px",
    borderRadius: "16px",
    border: "none",
    backgroundColor: "#E8DDA8",
    fontSize:
      "clamp(14px, 4vw, 17px)",
    outline: "none",
    boxSizing: "border-box",
  },

  passwordWrapper: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    backgroundColor: "#E8DDA8",
    borderRadius: "16px",
    paddingRight: "10px",
    boxSizing: "border-box",
  },

  passwordInput: {
    flex: 1,
    padding: "15px",
    border: "none",
    background: "transparent",
    fontSize:
      "clamp(14px, 4vw, 17px)",
    outline: "none",
  },

  eyeButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize:
      "clamp(16px, 4vw, 20px)",
  },

  errorText: {
    color: "red",
    fontSize: "13px",
    marginLeft: "4px",
  },

  forgotContainer: {
    marginTop: "12px",
    display: "flex",
    justifyContent: "flex-end",
  },

  forgotButton: {
    border: "none",
    background: "transparent",
    color: "#F4511E",
    fontWeight: "700",
    fontSize:
      "clamp(12px, 3.5vw, 15px)",
    cursor: "pointer",
  },

  loginButton: {
    width: "100%",
    marginTop: "40px",
    padding: "16px",
    borderRadius: "50px",
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    fontSize:
      "clamp(20px, 5vw, 28px)",
    fontWeight: "700",
    cursor: "pointer",
  },

  socialText: {
    textAlign: "center",
    marginTop: "24px",
    color: "#666",
    fontSize:
      "clamp(13px, 3.8vw, 15px)",
  },

  socialContainer: {
    marginTop: "18px",
    display: "flex",
    justifyContent: "center",
    gap: "16px",
    flexWrap: "wrap",
  },

  socialButton: {
    width:
      "clamp(50px, 14vw, 60px)",
    height:
      "clamp(50px, 14vw, 60px)",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "#F6D9CF",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
  },

  socialIcon: {
    width:
      "clamp(22px, 6vw, 28px)",
    height:
      "clamp(22px, 6vw, 28px)",
    objectFit: "contain",
  },

  signupText: {
    marginTop: "28px",
    textAlign: "center",
    color: "#444",
    fontSize:
      "clamp(13px, 3.8vw, 15px)",
    lineHeight: "1.5",
  },

  signupLink: {
    color: "#F4511E",
    fontWeight: "700",
    cursor: "pointer",
  },

  bottomNav: {
    height: "72px",
    backgroundColor: "#F4511E",
    borderTopLeftRadius: "28px",
    borderTopRightRadius:
      "28px",
    display: "flex",
    justifyContent:
      "space-around",
    alignItems: "center",
    color: "#FFFFFF",
    fontSize:
      "clamp(22px, 6vw, 30px)",
    flexShrink: 0,
  },
};

export default LoginPage;