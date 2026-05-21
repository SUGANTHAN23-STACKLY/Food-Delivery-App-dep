// src/components/SignupPage.jsx

import React, { useState } from "react";

import googleIcon from "../assets/google.png";
import fbIcon from "../assets/fb.png";
import fingerprintIcon from "../assets/fingerprint.png";

const SignupPage = ({ onLogin }) => {
  const [showPassword, setShowPassword] =
    useState(false);

  // FORM STATES
  const [fullName, setFullName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [mobile, setMobile] =
    useState("");

  const [dob, setDob] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [errors, setErrors] =
    useState({});

  // VALIDATION
  const validateForm = () => {
    let newErrors = {};

    // FULL NAME
    if (!fullName.trim()) {
      newErrors.fullName =
        "Full Name is required";
    }

    // EMAIL
    if (!email.trim()) {
      newErrors.email =
        "Email is required";
    } else if (
      !/\S+@\S+\.\S+/.test(email)
    ) {
      newErrors.email =
        "Enter valid email";
    }

    // MOBILE
    if (!mobile.trim()) {
      newErrors.mobile =
        "Mobile number is required";
    } else if (
      !/^[0-9]{10}$/.test(mobile)
    ) {
      newErrors.mobile =
        "Enter valid 10 digit mobile number";
    }

    // DOB
    if (!dob.trim()) {
      newErrors.dob =
        "Date of birth is required";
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

  // SIGNUP
  const handleSignup = () => {
    if (validateForm()) {

      // USER DATA
      const userData = {
        fullName,
        email,
        mobile,
        dob,
        password,
      };

      // SAVE USER DATA
      localStorage.setItem(
        "foodUser",
        JSON.stringify(userData)
      );

      // SAVE SIGNUP STATUS
      localStorage.setItem(
        "isSignedUp",
        "true"
      );

      // SUCCESS ALERT
      alert(
        "Signup Successful! Please login."
      );

      // CLEAR FORM
      setFullName("");
      setEmail("");
      setMobile("");
      setDob("");
      setPassword("");

      // GO TO LOGIN
      onLogin();
    }
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <button
          style={styles.backButton}
          onClick={onLogin}
        >
          ←
        </button>

        <h1 style={styles.headerTitle}>
          New Account
        </h1>
      </div>

      {/* CARD */}
      <div style={styles.card}>
        {/* FULL NAME */}
        <div style={styles.inputGroup}>
          <label style={styles.label}>
            Full name
          </label>

          <input
            type="text"
            placeholder="Enter your full name"
            style={styles.input}
            value={fullName}
            onChange={(e) =>
              setFullName(
                e.target.value
              )
            }
          />

          {errors.fullName && (
            <span
              style={
                styles.errorText
              }
            >
              {
                errors.fullName
              }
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

        {/* EMAIL */}
        <div style={styles.inputGroup}>
          <label style={styles.label}>
            Email
          </label>

          <input
            type="email"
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

        {/* MOBILE */}
        <div style={styles.inputGroup}>
          <label style={styles.label}>
            Mobile Number
          </label>

          <input
            type="text"
            placeholder="9876543210"
            style={styles.input}
            value={mobile}
            onChange={(e) =>
              setMobile(
                e.target.value
              )
            }
          />

          {errors.mobile && (
            <span
              style={
                styles.errorText
              }
            >
              {errors.mobile}
            </span>
          )}
        </div>

        {/* DOB */}
        <div style={styles.inputGroup}>
          <label style={styles.label}>
            Date of birth
          </label>

          <input
            type="text"
            placeholder="DD / MM / YYYY"
            style={styles.input}
            value={dob}
            onChange={(e) =>
              setDob(
                e.target.value
              )
            }
          />

          {errors.dob && (
            <span
              style={
                styles.errorText
              }
            >
              {errors.dob}
            </span>
          )}
        </div>

        {/* TERMS */}
        <p style={styles.terms}>
          By continuing, you agree
          to{" "}
          <span
            style={
              styles.orangeText
            }
          >
            Terms of Use
          </span>{" "}
          and{" "}
          <span
            style={
              styles.orangeText
            }
          >
            Privacy Policy
          </span>
        </p>

        {/* SIGNUP BUTTON */}
        <button
          style={styles.signupButton}
          onClick={handleSignup}
        >
          Sign Up
        </button>

        {/* SOCIAL */}
        <p style={styles.socialText}>
          or sign up with
        </p>

        <div
          style={
            styles.socialContainer
          }
        >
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

          <button
            style={
              styles.socialButton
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

        {/* LOGIN */}
        <p style={styles.loginText}>
          Already have an account?{" "}
          <span
            style={
              styles.loginLink
            }
            onClick={onLogin}
          >
            Log in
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
  },

  backButton: {
    position: "absolute",
    left: "20px",
    top: "45%",
    transform:
      "translateY(-50%)",
    border: "none",
    background: "transparent",
    fontSize: "30px",
    color: "#F4511E",
    cursor: "pointer",
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize:
      "clamp(28px, 7vw, 42px)",
    fontWeight: "800",
    margin: 0,
  },

  card: {
    flex: 1,
    backgroundColor: "#ECECEC",
    borderTopLeftRadius: "40px",
    borderTopRightRadius:
      "40px",
    padding: "28px",
    boxSizing: "border-box",
  },

  inputGroup: {
    marginTop: "18px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  label: {
    color: "#3A1F1F",
    fontSize:
      "clamp(16px, 4vw, 18px)",
    fontWeight: "700",
  },

  input: {
    width: "100%",
    padding: "15px",
    borderRadius: "16px",
    border: "none",
    backgroundColor: "#E8DDA8",
    fontSize: "16px",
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
    fontSize: "16px",
    outline: "none",
  },

  eyeButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: "18px",
  },

  errorText: {
    color: "red",
    fontSize: "13px",
    marginLeft: "4px",
  },

  terms: {
    marginTop: "18px",
    textAlign: "center",
    fontSize: "12px",
    color: "#666",
    lineHeight: "1.5",
  },

  orangeText: {
    color: "#F4511E",
    fontWeight: "700",
  },

  signupButton: {
    width: "100%",
    marginTop: "22px",
    padding: "16px",
    borderRadius: "50px",
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    fontSize:
      "clamp(22px, 5vw, 30px)",
    fontWeight: "700",
    cursor: "pointer",
  },

  socialText: {
    textAlign: "center",
    marginTop: "18px",
    color: "#666",
    fontSize: "14px",
  },

  socialContainer: {
    marginTop: "14px",
    display: "flex",
    justifyContent: "center",
    gap: "16px",
  },

  socialButton: {
    width: "56px",
    height: "56px",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "#F6D9CF",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
  },

  socialIcon: {
    width: "26px",
    height: "26px",
    objectFit: "contain",
  },

  loginText: {
    marginTop: "20px",
    textAlign: "center",
    color: "#444",
    fontSize: "14px",
  },

  loginLink: {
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
    fontSize: "28px",
  },
};

export default SignupPage;