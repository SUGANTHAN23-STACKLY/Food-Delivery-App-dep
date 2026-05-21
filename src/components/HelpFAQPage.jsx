// src/components/HelpFAQPage.jsx

import React, { useState } from "react";

import arrowIcon from "../assets/arrow.png";

const HelpFAQPage = ({
  onBack,
  onContactUs,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState("General");

  const [openIndex, setOpenIndex] =
    useState(0);

  // FAQ DATA
  const faqList = [
    {
      question:
        "How to place order?",
      answer:
        "Choose your favorite food and click add button.",
    },

    {
      question:
        "How to cancel order?",
      answer:
        "Open My Orders page and click cancel order.",
    },

    {
      question:
        "How to add payment?",
      answer:
        "Go to payment methods and add your card.",
    },

    {
      question:
        "How to track order?",
      answer:
        "Open active orders to track your delivery.",
    },

    {
      question:
        "How to contact driver?",
      answer:
        "Open active order and click contact driver.",
    },
  ];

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
          Help & FAQs
        </h1>

        <p style={styles.subTitle}>
          How Can We Help You?
        </p>
      </div>

      {/* MAIN CARD */}
      <div style={styles.card}>
        {/* TOP BUTTONS */}
        <div style={styles.topTabs}>
          {/* FAQ */}
          <button
            style={{
              ...styles.topButton,
              backgroundColor:
                "#F4511E",
              color: "#FFFFFF",
            }}
          >
            FAQ
          </button>

          {/* CONTACT */}
          <button
            style={{
              ...styles.topButton,
              backgroundColor:
                "#F6D6CA",

              color: "#F4511E",
            }}
            onClick={onContactUs}
          >
            Contact Us
          </button>
        </div>

        {/* CATEGORY BUTTONS */}
        <div style={styles.categoryRow}>
          {[
            "General",
            "Account",
            "Services",
          ].map((item) => (
            <button
              key={item}
              style={{
                ...styles.categoryButton,

                backgroundColor:
                  selectedCategory ===
                  item
                    ? "#F4511E"
                    : "#F6D6CA",

                color:
                  selectedCategory ===
                  item
                    ? "#FFFFFF"
                    : "#F4511E",
              }}
              onClick={() =>
                setSelectedCategory(
                  item
                )
              }
            >
              {item}
            </button>
          ))}
        </div>

        {/* SEARCH BAR */}
        <div style={styles.searchBar}>
          <input
            type="text"
            placeholder="Search"
            style={styles.searchInput}
          />

          <button
            style={styles.searchButton}
          >
            ⚙
          </button>
        </div>

        {/* FAQ LIST */}
        <div>
          {faqList.map(
            (item, index) => (
              <div
                key={index}
                style={
                  styles.faqContainer
                }
              >
                {/* QUESTION */}
                <button
                  style={
                    styles.questionRow
                  }
                  onClick={() =>
                    setOpenIndex(
                      openIndex ===
                        index
                        ? null
                        : index
                    )
                  }
                >
                  <h3
                    style={{
                      ...styles.question,

                      color:
                        openIndex ===
                        index
                          ? "#3A1F1F"
                          : "#F4511E",
                    }}
                  >
                    {
                      item.question
                    }
                  </h3>

                  <img
                    src={arrowIcon}
                    alt="arrow"
                    style={{
                      ...styles.arrow,

                      transform:
                        openIndex ===
                        index
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                    }}
                  />
                </button>

                {/* ANSWER */}
                {openIndex ===
                  index && (
                  <p
                    style={
                      styles.answer
                    }
                  >
                    {
                      item.answer
                    }
                  </p>
                )}
              </div>
            )
          )}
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
    fontFamily:
      "Arial, sans-serif",
  },

  header: {
    height: "22vh",
    minHeight: "150px",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },

  backButton: {
    position: "absolute",
    left: "20px",
    top: "45%",
    border: "none",
    background: "transparent",
    fontSize: "30px",
    color: "#F4511E",
    cursor: "pointer",
  },

  headerTitle: {
    margin: 0,
    color: "#FFFFFF",
    fontSize: "42px",
    fontWeight: "800",
  },

  subTitle: {
    marginTop: "10px",
    color: "#F4511E",
    fontSize: "20px",
  },

  card: {
    flex: 1,
    backgroundColor: "#ECECEC",
    borderTopLeftRadius: "40px",
    borderTopRightRadius:
      "40px",
    padding: "35px 25px",
    overflowY: "auto",
  },

  topTabs: {
    display: "flex",
    gap: "14px",
  },

  topButton: {
    flex: 1,
    border: "none",
    borderRadius: "40px",
    padding: "14px",
    fontSize: "20px",
    fontWeight: "700",
    cursor: "pointer",
  },

  categoryRow: {
    display: "flex",
    gap: "10px",
    marginTop: "20px",
  },

  categoryButton: {
    flex: 1,
    border: "none",
    borderRadius: "40px",
    padding: "12px",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
  },

  searchBar: {
    width: "100%",
    height: "58px",
    backgroundColor: "#FFFFFF",
    borderRadius: "40px",
    marginTop: "24px",
    display: "flex",
    alignItems: "center",
    padding: "0 10px 0 20px",
    boxSizing: "border-box",
  },

  searchInput: {
    flex: 1,
    border: "none",
    outline: "none",
    fontSize: "20px",
    background: "transparent",
  },

  searchButton: {
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    fontSize: "18px",
    cursor: "pointer",
  },

  faqContainer: {
    borderBottom:
      "1px solid #E6B8A8",
    padding: "20px 0",
  },

  questionRow: {
    width: "100%",
    border: "none",
    background: "transparent",
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
    cursor: "pointer",
    padding: 0,
  },

  question: {
    margin: 0,
    fontSize: "18px",
    fontWeight: "700",
    textAlign: "left",
  },

  arrow: {
    width: "18px",
    height: "18px",
    transition: "0.3s",
  },

  answer: {
    marginTop: "18px",
    color: "#666",
    fontSize: "15px",
    lineHeight: "1.6",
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

export default HelpFAQPage;