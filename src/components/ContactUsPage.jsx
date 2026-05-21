// src/components/ContactUsPage.jsx

import React, { useState } from "react";

// ICONS
import customerServiceIcon from "../assets/customerservice.png";
import websiteIcon from "../assets/website.png";
import whatsappIcon from "../assets/whatsapp.png";
import facebookIcon from "../assets/facebook.png";
import instagramIcon from "../assets/instagram.png";
import arrowIcon from "../assets/arrow.png";

const ContactUsPage = ({
  onBack,
}) => {
  const [activeTab, setActiveTab] =
    useState("contact");

  // CONTACT ITEMS
  const contactItems = [
    {
      icon: customerServiceIcon,
      title: "Customer service",
    },

    {
      icon: websiteIcon,
      title: "Website",
    },

    {
      icon: whatsappIcon,
      title: "Whatsapp",
    },

    {
      icon: facebookIcon,
      title: "Facebook",
    },

    {
      icon: instagramIcon,
      title: "Instagram",
    },
  ];

  // FAQ ITEMS
  const faqItems = [
    "How to place order?",
    "How to cancel order?",
    "How to add payment?",
    "How to track order?",
    "How to contact driver?",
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
          Contact Us
        </h1>
      </div>

      {/* MAIN CARD */}
      <div style={styles.card}>
        {/* TABS */}
        <div style={styles.tabs}>
          {/* FAQ BUTTON */}
          <button
            style={{
              ...styles.tabButton,
              backgroundColor:
                activeTab === "faq"
                  ? "#F4511E"
                  : "#F6D6CA",

              color:
                activeTab === "faq"
                  ? "#FFFFFF"
                  : "#F4511E",
            }}
            onClick={() =>
              setActiveTab("faq")
            }
          >
            FAQ
          </button>

          {/* CONTACT BUTTON */}
          <button
            style={{
              ...styles.tabButton,
              backgroundColor:
                activeTab ===
                "contact"
                  ? "#F4511E"
                  : "#F6D6CA",

              color:
                activeTab ===
                "contact"
                  ? "#FFFFFF"
                  : "#F4511E",
            }}
            onClick={() =>
              setActiveTab(
                "contact"
              )
            }
          >
            Contact Us
          </button>
        </div>

        {/* FAQ SECTION */}
        {activeTab === "faq" && (
          <div>
            {faqItems.map(
              (
                item,
                index
              ) => (
                <button
                  key={index}
                  style={
                    styles.item
                  }
                >
                  <h3
                    style={
                      styles.itemTitle
                    }
                  >
                    {item}
                  </h3>

                  <img
                    src={arrowIcon}
                    alt="arrow"
                    style={
                      styles.arrowImage
                    }
                  />
                </button>
              )
            )}
          </div>
        )}

        {/* CONTACT SECTION */}
        {activeTab ===
          "contact" && (
          <div>
            {contactItems.map(
              (
                item,
                index
              ) => (
                <button
                  key={index}
                  style={
                    styles.item
                  }
                >
                  {/* LEFT SIDE */}
                  <div
                    style={
                      styles.left
                    }
                  >
                    {/* ICON */}
                    <div
                      style={
                        styles.iconWrapper
                      }
                    >
                      <img
                        src={
                          item.icon
                        }
                        alt={
                          item.title
                        }
                        style={
                          styles.iconImage
                        }
                      />
                    </div>

                    {/* TITLE */}
                    <h3
                      style={
                        styles.itemTitle
                      }
                    >
                      {
                        item.title
                      }
                    </h3>
                  </div>

                  {/* ARROW */}
                  <img
                    src={arrowIcon}
                    alt="arrow"
                    style={
                      styles.arrowImage
                    }
                  />
                </button>
              )
            )}
          </div>
        )}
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
  // PAGE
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

  // HEADER
  header: {
    height: "20vh",
    minHeight: "130px",
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  // BACK BUTTON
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

  // TITLE
  headerTitle: {
    color: "#FFFFFF",
    fontSize:
      "clamp(30px, 7vw, 42px)",
    fontWeight: "800",
    margin: 0,
  },

  // CARD
  card: {
    flex: 1,
    backgroundColor: "#ECECEC",
    borderTopLeftRadius: "40px",
    borderTopRightRadius:
      "40px",
    padding: "30px 24px",
    boxSizing: "border-box",
  },

  // TABS
  tabs: {
    display: "flex",
    gap: "14px",
    marginBottom: "30px",
  },

  tabButton: {
    flex: 1,
    padding: "14px",
    borderRadius: "40px",
    border: "none",
    fontSize: "18px",
    fontWeight: "700",
    cursor: "pointer",
  },

  // ITEM
  item: {
    width: "100%",
    minHeight: "90px",
    border: "none",
    borderBottom:
      "1px solid #D9D9D9",
    background: "transparent",
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
    padding: "0",
    cursor: "pointer",
  },

  // LEFT SIDE
  left: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
  },

  // ICON WRAPPER
  iconWrapper: {
    width: "58px",
    height: "58px",
    borderRadius: "50%",
    border:
      "2px solid #F4511E",
    backgroundColor: "#FFFFFF",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },

  // ICON IMAGE
  iconImage: {
    width: "28px",
    height: "28px",
    objectFit: "contain",
  },

  // TITLE
  itemTitle: {
    margin: 0,
    color: "#3A1F1F",
    fontSize: "18px",
    fontWeight: "700",
    textAlign: "left",
  },

  // ARROW
  arrowImage: {
    width: "20px",
    height: "20px",
    objectFit: "contain",
  },

  // BOTTOM NAV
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
    flexShrink: 0,
  },
};

export default ContactUsPage;