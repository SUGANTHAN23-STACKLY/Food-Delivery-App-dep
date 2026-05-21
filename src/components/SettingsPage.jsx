// src/components/SettingsPage.jsx

import React, { useState } from "react";

import arrowIcon from "../assets/arrow.png";

// ICONS
import bellIcon from "../assets/bell.png";
import passwordIcon from "../assets/password.png";
import deleteIcon from "../assets/delete.png";

const SettingsPage = ({
  onBack,
}) => {
  // PAGE STATES
  const [
    currentView,
    setCurrentView,
  ] = useState("settings");

  // PASSWORD SHOW STATES
  const [
    showCurrentPassword,
    setShowCurrentPassword,
  ] = useState(false);

  const [
    showNewPassword,
    setShowNewPassword,
  ] = useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  // PASSWORD STATES
  const [
    currentPassword,
    setCurrentPassword,
  ] = useState("");

  const [
    newPassword,
    setNewPassword,
  ] = useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  // TOGGLE STATES
  const [
    notificationSettings,
    setNotificationSettings,
  ] = useState({
    general: true,
    sound: true,
    soundCall: true,
    vibrate: false,
    offers: false,
    payments: false,
    promo: false,
    cashback: false,
  });

  // TOGGLE FUNCTION
  const toggleSwitch = (
    key
  ) => {
    setNotificationSettings(
      (prev) => ({
        ...prev,
        [key]: !prev[key],
      })
    );
  };

  // SETTINGS LIST
  const settingsItems = [
    {
      icon: bellIcon,
      title:
        "Notification Setting",
      action: () =>
        setCurrentView(
          "notification"
        ),
    },

    {
      icon: passwordIcon,
      title: "Password Setting",
      action: () =>
        setCurrentView(
          "password"
        ),
    },

    {
      icon: deleteIcon,
      title: "Delete Account",
    },
  ];

  // NOTIFICATION LIST
  const notificationList = [
    {
      key: "general",
      title:
        "General Notification",
    },

    {
      key: "sound",
      title: "Sound",
    },

    {
      key: "soundCall",
      title: "Sound Call",
    },

    {
      key: "vibrate",
      title: "Vibrate",
    },

    {
      key: "offers",
      title: "Special Offers",
    },

    {
      key: "payments",
      title: "Payments",
    },

    {
      key: "promo",
      title:
        "Promo and discount",
    },

    {
      key: "cashback",
      title: "Cashback",
    },
  ];

  // CHANGE PASSWORD
  const handleChangePassword =
    () => {
      if (
        !currentPassword ||
        !newPassword ||
        !confirmPassword
      ) {
        alert(
          "Please fill all fields"
        );
        return;
      }

      if (
        newPassword !==
        confirmPassword
      ) {
        alert(
          "Passwords do not match"
        );
        return;
      }

      alert(
        "Password Changed Successfully"
      );

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    };

  // PAGE TITLE
  const getTitle = () => {
    if (
      currentView ===
      "notification"
    ) {
      return "Notification Setting";
    }

    if (
      currentView ===
      "password"
    ) {
      return "Password Setting";
    }

    return "Settings";
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <button
          style={styles.backButton}
          onClick={() => {
            if (
              currentView !==
              "settings"
            ) {
              setCurrentView(
                "settings"
              );
            } else {
              onBack();
            }
          }}
        >
          ←
        </button>

        <h1 style={styles.headerTitle}>
          {getTitle()}
        </h1>
      </div>

      {/* MAIN CARD */}
      <div style={styles.card}>
        {/* SETTINGS PAGE */}
        {currentView ===
          "settings" && (
          <>
            {settingsItems.map(
              (
                item,
                index
              ) => (
                <button
                  key={index}
                  style={
                    styles.settingItem
                  }
                  onClick={
                    item.action
                  }
                >
                  {/* LEFT */}
                  <div
                    style={
                      styles.left
                    }
                  >
                    {/* ICON */}
                    <div
                      style={
                        styles.iconBox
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
                    <span
                      style={
                        styles.title
                      }
                    >
                      {
                        item.title
                      }
                    </span>
                  </div>

                  {/* ARROW */}
                  <img
                    src={
                      arrowIcon
                    }
                    alt="arrow"
                    style={
                      styles.arrow
                    }
                  />
                </button>
              )
            )}
          </>
        )}

        {/* NOTIFICATION PAGE */}
        {currentView ===
          "notification" && (
          <div>
            {notificationList.map(
              (
                item,
                index
              ) => (
                <div
                  key={index}
                  style={
                    styles.notificationRow
                  }
                >
                  <span
                    style={
                      styles.notificationText
                    }
                  >
                    {item.title}
                  </span>

                  <button
                    style={{
                      ...styles.toggle,
                      justifyContent:
                        notificationSettings[
                          item.key
                        ]
                          ? "flex-end"
                          : "flex-start",

                      backgroundColor:
                        notificationSettings[
                          item.key
                        ]
                          ? "#F4511E"
                          : "#F6D6CA",
                    }}
                    onClick={() =>
                      toggleSwitch(
                        item.key
                      )
                    }
                  >
                    <div
                      style={
                        styles.toggleCircle
                      }
                    />
                  </button>
                </div>
              )
            )}
          </div>
        )}

        {/* PASSWORD PAGE */}
        {currentView ===
          "password" && (
          <div>
            {/* CURRENT PASSWORD */}
            <div
              style={
                styles.inputGroup
              }
            >
              <label
                style={
                  styles.inputLabel
                }
              >
                Current Password
              </label>

              <div
                style={
                  styles.passwordBox
                }
              >
                <input
                  type={
                    showCurrentPassword
                      ? "text"
                      : "password"
                  }
                  value={
                    currentPassword
                  }
                  onChange={(e) =>
                    setCurrentPassword(
                      e.target
                        .value
                    )
                  }
                  style={
                    styles.passwordInput
                  }
                />

                <button
                  style={
                    styles.eyeButton
                  }
                  onClick={() =>
                    setShowCurrentPassword(
                      !showCurrentPassword
                    )
                  }
                >
                  👁
                </button>
              </div>

              <div
                style={
                  styles.forgotContainer
                }
              >
                <button
                  style={
                    styles.forgotButton
                  }
                >
                  Forgot
                  Password?
                </button>
              </div>
            </div>

            {/* NEW PASSWORD */}
            <div
              style={
                styles.inputGroup
              }
            >
              <label
                style={
                  styles.inputLabel
                }
              >
                New Password
              </label>

              <div
                style={
                  styles.passwordBox
                }
              >
                <input
                  type={
                    showNewPassword
                      ? "text"
                      : "password"
                  }
                  value={
                    newPassword
                  }
                  onChange={(e) =>
                    setNewPassword(
                      e.target
                        .value
                    )
                  }
                  style={
                    styles.passwordInput
                  }
                />

                <button
                  style={
                    styles.eyeButton
                  }
                  onClick={() =>
                    setShowNewPassword(
                      !showNewPassword
                    )
                  }
                >
                  👁
                </button>
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            <div
              style={
                styles.inputGroup
              }
            >
              <label
                style={
                  styles.inputLabel
                }
              >
                Confirm New
                Password
              </label>

              <div
                style={
                  styles.passwordBox
                }
              >
                <input
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  value={
                    confirmPassword
                  }
                  onChange={(e) =>
                    setConfirmPassword(
                      e.target
                        .value
                    )
                  }
                  style={
                    styles.passwordInput
                  }
                />

                <button
                  style={
                    styles.eyeButton
                  }
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                >
                  👁
                </button>
              </div>
            </div>

            {/* BUTTON */}
            <button
              style={
                styles.changeButton
              }
              onClick={
                handleChangePassword
              }
            >
              Change Password
            </button>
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
      "clamp(26px, 6vw, 42px)",
    fontWeight: "800",
    margin: 0,
    textAlign: "center",
  },

  card: {
    flex: 1,
    backgroundColor: "#ECECEC",
    borderTopLeftRadius: "40px",
    borderTopRightRadius:
      "40px",
    padding: "35px 24px",
    boxSizing: "border-box",
    overflowY: "auto",
  },

  settingItem: {
    width: "100%",
    minHeight: "90px",
    border: "none",
    background: "transparent",
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
    cursor: "pointer",
    padding: "0",
  },

  left: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
  },

  iconBox: {
    width: "52px",
    height: "52px",
    borderRadius: "50%",
    border:
      "2px solid #F4511E",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  iconImage: {
    width: "24px",
    height: "24px",
    objectFit: "contain",
  },

  title: {
    color: "#3A1F1F",
    fontSize: "20px",
    fontWeight: "600",
  },

  arrow: {
    width: "18px",
    height: "18px",
    objectFit: "contain",
  },

  notificationRow: {
    width: "100%",
    minHeight: "60px",
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
  },

  notificationText: {
    color: "#3A1F1F",
    fontSize: "18px",
    fontWeight: "600",
  },

  toggle: {
    width: "52px",
    height: "28px",
    borderRadius: "30px",
    border: "none",
    display: "flex",
    alignItems: "center",
    padding: "3px",
    cursor: "pointer",
  },

  toggleCircle: {
    width: "22px",
    height: "22px",
    borderRadius: "50%",
    backgroundColor: "#FFFFFF",
  },

  inputGroup: {
    marginBottom: "30px",
  },

  inputLabel: {
    color: "#3A1F1F",
    fontSize: "18px",
    fontWeight: "700",
    marginBottom: "14px",
    display: "block",
  },

  passwordBox: {
    width: "100%",
    height: "56px",
    backgroundColor: "#E8DDA8",
    borderRadius: "16px",
    display: "flex",
    alignItems: "center",
    padding: "0 16px",
    boxSizing: "border-box",
  },

  passwordInput: {
    flex: 1,
    border: "none",
    background: "transparent",
    outline: "none",
    fontSize: "18px",
    color: "#3A1F1F",
  },

  eyeButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: "18px",
    color: "#F4511E",
  },

  forgotContainer: {
    display: "flex",
    justifyContent:
      "flex-end",
    marginTop: "10px",
  },

  forgotButton: {
    border: "none",
    background: "transparent",
    color: "#F4511E",
    fontSize: "16px",
    cursor: "pointer",
  },

  changeButton: {
    width: "100%",
    height: "56px",
    borderRadius: "40px",
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    fontSize: "20px",
    fontWeight: "700",
    cursor: "pointer",
    marginTop: "80px",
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
    flexShrink: 0,
  },
};

export default SettingsPage;