// src/components/CancelOrderPage.jsx

import React, { useState } from "react";

const CancelOrderPage = ({
  onBack,
  onSubmit,
}) => {
  const [selectedReason, setSelectedReason] =
    useState("");

  const [otherReason, setOtherReason] =
    useState("");

  // SUCCESS SCREEN
  const [isSubmitted, setIsSubmitted] =
    useState(false);

  const reasons = [
    "Food delivery is taking too long",
    "Ordered wrong item",
    "Need to change delivery address",
    "Found cheaper elsewhere",
    "Changed my mind",
  ];

  // SUBMIT
  const handleSubmit = () => {
    const reason =
      selectedReason === "Others"
        ? otherReason
        : selectedReason;

    if (!reason.trim()) {
      alert(
        "Please select a reason"
      );
      return;
    }

    // SHOW SUCCESS PAGE
    setIsSubmitted(true);

    // REMOVE ORDER
    setTimeout(() => {
      onSubmit();
    }, 2000);
  };

  // SUCCESS UI
  if (isSubmitted) {
    return (
      <div style={styles.successPage}>
        {/* HEADER */}
        <div style={styles.header}>
          <button
            style={styles.backButton}
            onClick={onBack}
          >
            ←
          </button>
        </div>

        {/* SUCCESS CONTENT */}
        <div style={styles.successContainer}>
          {/* ICON */}
          <div style={styles.circle}>
            <div
              style={styles.smallDot}
            ></div>
          </div>

          {/* TITLE */}
          <h1 style={styles.successTitle}>
            ¡Order Cancelled!
          </h1>

          {/* SUBTITLE */}
          <p style={styles.successText}>
            Your order has been
            successfully cancelled
          </p>

          {/* SUPPORT TEXT */}
          <p style={styles.supportText}>
            If you have any question
            reach directly to our
            customer support
          </p>
        </div>

        {/* NAV */}
        <div style={styles.bottomNav}>
          <span>⌂</span>
          <span>⌘</span>
          <span>♡</span>
          <span>☰</span>
          <span>◉</span>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <button
          style={styles.backButton}
          onClick={onBack}
        >
          ←
        </button>

        <h1 style={styles.headerTitle}>
          Cancel Order
        </h1>
      </div>

      {/* CARD */}
      <div style={styles.card}>
        {/* DESCRIPTION */}
        <p style={styles.description}>
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit.
          Praesent pellentesque congue
          lorem, vel tincidunt tortor.
        </p>

        {/* REASONS */}
        {reasons.map(
          (reason, index) => (
            <div
              key={index}
              style={styles.reasonItem}
              onClick={() =>
                setSelectedReason(
                  reason
                )
              }
            >
              <span
                style={
                  styles.reasonText
                }
              >
                {reason}
              </span>

              <div
                style={{
                  ...styles.radioOuter,
                  ...(selectedReason ===
                  reason
                    ? styles.radioActive
                    : {}),
                }}
              >
                {selectedReason ===
                  reason && (
                  <div
                    style={
                      styles.radioInner
                    }
                  ></div>
                )}
              </div>
            </div>
          )
        )}

        {/* OTHERS */}
        <div style={styles.otherSection}>
          <p style={styles.otherTitle}>
            Others
          </p>

          <textarea
            placeholder="Others reason..."
            style={styles.textArea}
            value={otherReason}
            onChange={(e) => {
              setOtherReason(
                e.target.value
              );

              setSelectedReason(
                "Others"
              );
            }}
          />
        </div>

        {/* SUBMIT */}
        <button
          style={styles.submitButton}
          onClick={handleSubmit}
        >
          Submit
        </button>
      </div>

      {/* NAV */}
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
  // PAGE
  page: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#E8C65B",
    display: "flex",
    flexDirection: "column",
    fontFamily: "Arial, sans-serif",
  },

  // SUCCESS PAGE
  successPage: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#E8C65B",
    display: "flex",
    flexDirection: "column",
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
    fontSize: "36px",
    fontWeight: "800",
    margin: 0,
  },

  // CARD
  card: {
    flex: 1,
    backgroundColor: "#ECECEC",
    borderTopLeftRadius: "40px",
    borderTopRightRadius: "40px",
    padding: "28px 22px",
    boxSizing: "border-box",
  },

  description: {
    color: "#555",
    fontSize: "15px",
    lineHeight: "1.6",
    marginBottom: "24px",
  },

  reasonItem: {
    minHeight: "68px",
    borderTop:
      "1px solid #E8B8A9",
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
    cursor: "pointer",
  },

  reasonText: {
    color: "#3A1F1F",
    fontSize: "15px",
    fontWeight: "600",
    maxWidth: "75%",
  },

  // RADIO
  radioOuter: {
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    border: "2px solid #F4511E",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  radioActive: {
    borderColor: "#F4511E",
  },

  radioInner: {
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    backgroundColor: "#F4511E",
  },

  // OTHER
  otherSection: {
    marginTop: "20px",
  },

  otherTitle: {
    marginBottom: "12px",
    color: "#3A1F1F",
    fontSize: "18px",
    fontWeight: "700",
  },

  textArea: {
    width: "100%",
    minHeight: "120px",
    borderRadius: "20px",
    border: "none",
    backgroundColor: "#E8DDA8",
    padding: "18px",
    fontSize: "15px",
    outline: "none",
    resize: "none",
    boxSizing: "border-box",
  },

  // BUTTON
  submitButton: {
    width: "100%",
    marginTop: "30px",
    padding: "16px",
    borderRadius: "50px",
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    fontSize: "22px",
    fontWeight: "700",
    cursor: "pointer",
  },

  // SUCCESS
  successContainer: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "20px",
    textAlign: "center",
  },

  circle: {
    width: "140px",
    height: "140px",
    borderRadius: "50%",
    border: "8px solid #F4511E",
    position: "relative",
    marginTop: "40px",
  },

  smallDot: {
    width: "22px",
    height: "22px",
    borderRadius: "50%",
    backgroundColor: "#F4511E",
    position: "absolute",
    top: "52px",
    left: "28px",
  },

  successTitle: {
    marginTop: "40px",
    color: "#2B0B0B",
    fontSize: "42px",
    fontWeight: "800",
    marginBottom: "12px",
  },

  successText: {
    color: "#2B0B0B",
    fontSize: "24px",
    fontWeight: "600",
    lineHeight: "1.4",
    maxWidth: "320px",
  },

  supportText: {
    marginTop: "auto",
    marginBottom: "40px",
    color: "#2B0B0B",
    fontSize: "18px",
    fontWeight: "600",
    lineHeight: "1.4",
    maxWidth: "320px",
  },

  // NAV
  bottomNav: {
    height: "72px",
    backgroundColor: "#F4511E",
    borderTopLeftRadius: "28px",
    borderTopRightRadius: "28px",
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    color: "#FFFFFF",
    fontSize: "28px",
  },
};

export default CancelOrderPage;