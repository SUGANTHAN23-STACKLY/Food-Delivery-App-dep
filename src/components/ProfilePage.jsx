// src/components/ProfilePage.jsx

import React, { useState } from "react";

const ProfilePage = ({
  onBack,
  onLogout,
  onMyOrders,
  onMyProfile,
  onDeliveryAddress,
  onPaymentMethods,
  onContactUs,
  onHelpFAQs,
  onSettings,
}) => {
  // LOGOUT POPUP
  const [
    showLogoutPopup,
    setShowLogoutPopup,
  ] = useState(false);

  return (
    <div style={styles.page}>
      {/* BACK BUTTON */}
      <button
        style={styles.backButton}
        onClick={onBack}
      >
        ←
      </button>

      {/* PROFILE SECTION */}
      <div style={styles.profileSection}>
        {/* PROFILE IMAGE */}
        <img
          src="https://i.pravatar.cc/300"
          alt="Profile"
          style={styles.profileImage}
        />

        {/* USER DETAILS */}
        <div style={styles.userInfo}>
          <h2 style={styles.userName}>
            John Smith
          </h2>

          <p style={styles.userEmail}>
            loremipsum@email.com
          </p>
        </div>
      </div>

      {/* MENU CONTAINER */}
      <div style={styles.menuContainer}>
        {/* MY ORDERS */}
        <button
          style={styles.menuButton}
          onClick={onMyOrders}
        >
          <div style={styles.menuLeft}>
            <div style={styles.iconBox}>
              🛍
            </div>

            <span style={styles.menuText}>
              My Orders
            </span>
          </div>

          <span style={styles.arrow}>
            ›
          </span>
        </button>

        {/* MY PROFILE */}
        <button
          style={styles.menuButton}
          onClick={onMyProfile}
        >
          <div style={styles.menuLeft}>
            <div style={styles.iconBox}>
              👤
            </div>

            <span style={styles.menuText}>
              My Profile
            </span>
          </div>

          <span style={styles.arrow}>
            ›
          </span>
        </button>

        {/* DELIVERY ADDRESS */}
        <button
          style={styles.menuButton}
          onClick={
            onDeliveryAddress
          }
        >
          <div style={styles.menuLeft}>
            <div style={styles.iconBox}>
              📍
            </div>

            <span style={styles.menuText}>
              Delivery Address
            </span>
          </div>

          <span style={styles.arrow}>
            ›
          </span>
        </button>

        {/* PAYMENT METHOD */}
        <button
          style={styles.menuButton}
          onClick={
            onPaymentMethods
          }
        >
          <div style={styles.menuLeft}>
            <div style={styles.iconBox}>
              💳
            </div>

            <span style={styles.menuText}>
              Payment Methods
            </span>
          </div>

          <span style={styles.arrow}>
            ›
          </span>
        </button>

        {/* CONTACT US */}
        <button
          style={styles.menuButton}
          onClick={onContactUs}
        >
          <div style={styles.menuLeft}>
            <div style={styles.iconBox}>
              📞
            </div>

            <span style={styles.menuText}>
              Contact Us
            </span>
          </div>

          <span style={styles.arrow}>
            ›
          </span>
        </button>

        {/* HELP FAQ */}
        <button
          style={styles.menuButton}
          onClick={onHelpFAQs}
        >
          <div style={styles.menuLeft}>
            <div style={styles.iconBox}>
              💬
            </div>

            <span style={styles.menuText}>
              Help & FAQs
            </span>
          </div>

          <span style={styles.arrow}>
            ›
          </span>
        </button>

        {/* SETTINGS */}
        <button
          style={styles.menuButton}
          onClick={onSettings}
        >
          <div style={styles.menuLeft}>
            <div style={styles.iconBox}>
              ⚙
            </div>

            <span style={styles.menuText}>
              Settings
            </span>
          </div>

          <span style={styles.arrow}>
            ›
          </span>
        </button>

        {/* LOGOUT */}
        <button
          style={styles.menuButton}
          onClick={() =>
            setShowLogoutPopup(
              true
            )
          }
        >
          <div style={styles.menuLeft}>
            <div style={styles.iconBox}>
              ↩
            </div>

            <span style={styles.menuText}>
              Log Out
            </span>
          </div>

          <span style={styles.arrow}>
            ›
          </span>
        </button>
      </div>

      {/* LOGOUT POPUP */}
      {showLogoutPopup && (
        <div style={styles.popupOverlay}>
          <div style={styles.popup}>
            {/* TEXT */}
            <h3 style={styles.popupText}>
              Are you sure you want
              <br />
              to log out?
            </h3>

            {/* BUTTONS */}
            <div
              style={
                styles.popupButtons
              }
            >
              {/* CANCEL */}
              <button
                style={
                  styles.cancelButton
                }
                onClick={() =>
                  setShowLogoutPopup(
                    false
                  )
                }
              >
                Cancel
              </button>

              {/* LOGOUT */}
              <button
                style={
                  styles.logoutButton
                }
                onClick={
                  onLogout
                }
              >
                Yes, logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  // PAGE
  page: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#F4511E",
    padding: "20px",
    boxSizing: "border-box",
    fontFamily: "Arial, sans-serif",
    overflowY: "auto",
    position: "relative",
  },

  // BACK BUTTON
  backButton: {
    border: "none",
    background: "transparent",
    color: "#F6D6CA",
    fontSize: "34px",
    cursor: "pointer",
    marginBottom: "20px",
  },

  // PROFILE SECTION
  profileSection: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginBottom: "30px",
  },

  // PROFILE IMAGE
  profileImage: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    objectFit: "cover",
  },

  // USER INFO
  userInfo: {
    display: "flex",
    flexDirection: "column",
  },

  userName: {
    color: "#FFD2B8",
    fontSize: "24px",
    fontWeight: "700",
    margin: 0,
  },

  userEmail: {
    color: "#FFD2B8",
    fontSize: "16px",
    marginTop: "6px",
  },

  // MENU CONTAINER
  menuContainer: {
    width: "100%",
  },

  // MENU BUTTON
  menuButton: {
    width: "100%",
    minHeight: "92px",
    border: "none",
    borderBottom:
      "1px solid rgba(255,255,255,0.3)",
    background: "transparent",
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
    padding: "0",
    cursor: "pointer",
  },

  // LEFT
  menuLeft: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
  },

  // ICON BOX
  iconBox: {
    width: "52px",
    height: "52px",
    borderRadius: "50%",
    backgroundColor: "#FFD2B8",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "26px",
  },

  // TEXT
  menuText: {
    color: "#FFD2B8",
    fontSize: "20px",
    fontWeight: "500",
  },

  // ARROW
  arrow: {
    color: "#FFD2B8",
    fontSize: "34px",
    fontWeight: "300",
  },

  // POPUP OVERLAY
  popupOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor:
      "rgba(0,0,0,0.35)",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-end",
    zIndex: 999,
  },

  // POPUP
  popup: {
    width: "100%",
    backgroundColor: "#ECECEC",
    borderTopLeftRadius: "28px",
    borderTopRightRadius:
      "28px",
    padding: "36px 24px",
    boxSizing: "border-box",
  },

  // POPUP TEXT
  popupText: {
    textAlign: "center",
    color: "#000000",
    fontSize: "20px",
    fontWeight: "700",
    lineHeight: "1.5",
    marginBottom: "30px",
  },

  // BUTTONS
  popupButtons: {
    display: "flex",
    gap: "16px",
  },

  // CANCEL BUTTON
  cancelButton: {
    flex: 1,
    height: "52px",
    borderRadius: "40px",
    border: "none",
    backgroundColor: "#F6D6CA",
    color: "#F4511E",
    fontSize: "20px",
    fontWeight: "500",
    cursor: "pointer",
  },

  // LOGOUT BUTTON
  logoutButton: {
    flex: 1,
    height: "52px",
    borderRadius: "40px",
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    fontSize: "20px",
    fontWeight: "700",
    cursor: "pointer",
  },
};

export default ProfilePage;