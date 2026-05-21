// src/components/DeliveryAddressPage.jsx

import React, { useState } from "react";

const DeliveryAddressPage = ({
  onBack,
}) => {
  const [selected, setSelected] =
    useState(null);

  const [showAddForm, setShowAddForm] =
    useState(false);

  const [newName, setNewName] =
    useState("");

  const [newAddress, setNewAddress] =
    useState("");

  // EMPTY ADDRESS LIST
  const [addresses, setAddresses] =
    useState([]);

  // APPLY ADDRESS
  const handleApply = () => {
    if (
      !newName.trim() ||
      !newAddress.trim()
    ) {
      alert(
        "Please fill all fields"
      );
      return;
    }

    const updatedAddresses = [
      ...addresses,
      {
        title: newName,
        address: newAddress,
      },
    ];

    setAddresses(updatedAddresses);

    setNewName("");
    setNewAddress("");

    setShowAddForm(false);

    alert("Address Added");
  };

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

        <h1 style={styles.title}>
          {showAddForm
            ? "Add New Address"
            : "Delivery Address"}
        </h1>
      </div>

      {/* CARD */}
      <div style={styles.card}>
        {/* ADD FORM */}
        {showAddForm ? (
          <>
            {/* ICON */}
            <div style={styles.iconContainer}>
              🏠
            </div>

            {/* NAME */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                Name
              </label>

              <input
                type="text"
                placeholder="Anna House"
                style={styles.input}
                value={newName}
                onChange={(e) =>
                  setNewName(
                    e.target.value
                  )
                }
              />
            </div>

            {/* ADDRESS */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                Address
              </label>

              <textarea
                placeholder="778 Locust View Drive Oakland, CA"
                style={
                  styles.textArea
                }
                value={newAddress}
                onChange={(e) =>
                  setNewAddress(
                    e.target.value
                  )
                }
              />
            </div>

            {/* APPLY BUTTON */}
            <button
              style={styles.applyButton}
              onClick={handleApply}
            >
              Apply
            </button>
          </>
        ) : (
          <>
            {/* EMPTY MESSAGE */}
            {addresses.length ===
              0 && (
              <div
                style={
                  styles.emptyContainer
                }
              >
                <div
                  style={
                    styles.emptyIcon
                  }
                >
                  📍
                </div>

                <p
                  style={
                    styles.emptyText
                  }
                >
                  No address added yet
                </p>
              </div>
            )}

            {/* ADDRESS LIST */}
            {addresses.map(
              (item, index) => (
                <div
                  key={index}
                  style={
                    styles.addressItem
                  }
                >
                  {/* LEFT */}
                  <div
                    style={styles.left}
                  >
                    <div
                      style={
                        styles.homeIcon
                      }
                    >
                      🏠
                    </div>

                    <div>
                      <h3
                        style={
                          styles.addressTitle
                        }
                      >
                        {item.title}
                      </h3>

                      <p
                        style={
                          styles.addressText
                        }
                      >
                        {item.address}
                      </p>
                    </div>
                  </div>

                  {/* RADIO */}
                  <button
                    style={
                      styles.radioButton
                    }
                    onClick={() =>
                      setSelected(
                        index
                      )
                    }
                  >
                    {selected ===
                    index
                      ? "◉"
                      : "◎"}
                  </button>
                </div>
              )
            )}

            {/* ADD BUTTON */}
            <button
              style={
                styles.addButton
              }
              onClick={() =>
                setShowAddForm(
                  true
                )
              }
            >
              Add New Address
            </button>
          </>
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
    fontFamily: "Arial",
  },

  // HEADER
  header: {
    height: "22vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  backButton: {
    position: "absolute",
    left: "20px",
    border: "none",
    background: "transparent",
    fontSize: "32px",
    color: "#F4511E",
    cursor: "pointer",
  },

  title: {
    color: "#FFF",
    fontSize: "40px",
    fontWeight: "800",
  },

  // CARD
  card: {
    flex: 1,
    backgroundColor: "#ECECEC",
    borderTopLeftRadius: "40px",
    borderTopRightRadius: "40px",
    padding: "35px",
    display: "flex",
    flexDirection: "column",
  },

  // EMPTY
  emptyContainer: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "18px",
  },

  emptyIcon: {
    fontSize: "80px",
    color: "#F4511E",
  },

  emptyText: {
    fontSize: "22px",
    color: "#555",
    fontWeight: "600",
  },

  // ADDRESS ITEM
  addressItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom:
      "1px solid #F4CBBE",
    padding: "24px 0",
  },

  left: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },

  homeIcon: {
    fontSize: "34px",
    color: "#F4511E",
  },

  addressTitle: {
    margin: 0,
    fontSize: "22px",
    color: "#3A1F1F",
    fontWeight: "700",
  },

  addressText: {
    marginTop: "6px",
    color: "#555",
    fontSize: "14px",
  },

  radioButton: {
    border: "none",
    background: "transparent",
    fontSize: "28px",
    color: "#F4511E",
    cursor: "pointer",
  },

  // ADD BUTTON
  addButton: {
    marginTop: "auto",
    alignSelf: "center",
    padding: "14px 30px",
    borderRadius: "40px",
    border: "none",
    backgroundColor: "#F7D7CB",
    color: "#F4511E",
    fontSize: "20px",
    cursor: "pointer",
  },

  // FORM ICON
  iconContainer: {
    fontSize: "100px",
    textAlign: "center",
    color: "#F4511E",
    marginBottom: "40px",
  },

  // INPUTS
  inputGroup: {
    marginBottom: "30px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  label: {
    fontSize: "20px",
    fontWeight: "700",
    color: "#3A1F1F",
  },

  input: {
    width: "100%",
    padding: "18px",
    borderRadius: "18px",
    border: "none",
    backgroundColor: "#E8DDA8",
    fontSize: "18px",
    outline: "none",
    boxSizing: "border-box",
  },

  textArea: {
    width: "100%",
    minHeight: "120px",
    padding: "18px",
    borderRadius: "18px",
    border: "none",
    backgroundColor: "#E8DDA8",
    fontSize: "18px",
    outline: "none",
    resize: "none",
    boxSizing: "border-box",
  },

  // APPLY BUTTON
  applyButton: {
    marginTop: "40px",
    alignSelf: "center",
    padding: "14px 60px",
    borderRadius: "40px",
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFF",
    fontSize: "22px",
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
    color: "#FFF",
    fontSize: "28px",
  },
};

export default DeliveryAddressPage;