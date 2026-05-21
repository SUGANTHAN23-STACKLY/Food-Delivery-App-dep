// src/components/PaymentMethodsPage.jsx

import React, {
  useState,
} from "react";

const PaymentMethodsPage = ({
  onBack,
  selectedMethod,
  onSelectMethod,
}) => {
  // ACTIVE METHOD
  const [activeMethod, setActiveMethod] =
    useState(selectedMethod);

  // SHOW ADD CARD PAGE
  const [showAddCard, setShowAddCard] =
    useState(false);

  // FORM STATES
  const [cardHolder, setCardHolder] =
    useState("John Smith");

  const [cardNumber, setCardNumber] =
    useState("0000 0000 0000 0000");

  const [expiryDate, setExpiryDate] =
    useState("04/28");

  const [cvv, setCvv] =
    useState("000");

  // PAYMENT METHODS
  const paymentMethods = [
    {
      icon: "💳",
      name: "*** *** *** 43",
    },

    {
      icon: "",
      name: "Apple Pay",
    },

    {
      icon: "🅿",
      name: "Paypal",
    },

    {
      icon: "▶",
      name: "Google Pay",
    },
  ];

  // SAVE CARD
  const handleSaveCard = () => {
    if (
      !cardHolder ||
      !cardNumber ||
      !expiryDate ||
      !cvv
    ) {
      alert(
        "Please fill all fields"
      );

      return;
    }

    // NEW METHOD
    const newMethod =
      "**** " +
      cardNumber.slice(-4);

    // UPDATE METHOD
    setActiveMethod(
      newMethod
    );

    onSelectMethod(
      newMethod
    );

    alert("Card Saved");
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        {/* BACK */}
        <button
          style={styles.backButton}
          onClick={() => {
            if (showAddCard) {
              setShowAddCard(false);
            } else {
              onBack();
            }
          }}
        >
          ←
        </button>

        {/* TITLE */}
        <h1 style={styles.headerTitle}>
          {showAddCard
            ? "Add Card"
            : "Payment Methods"}
        </h1>
      </div>

      {/* MAIN CARD */}
      <div style={styles.card}>
        {/* ADD CARD PAGE */}
        {showAddCard ? (
          <>
            {/* CARD PREVIEW */}
            <div style={styles.cardPreview}>
              <div
                style={
                  styles.cardTop
                }
              ></div>

              <div
                style={
                  styles.cardBottom
                }
              ></div>

              <div
                style={
                  styles.cardChip
                }
              ></div>

              {/* NUMBER */}
              <div
                style={
                  styles.cardNumber
                }
              >
                {cardNumber}
              </div>

              {/* INFO */}
              <div
                style={
                  styles.cardInfo
                }
              >
                <div>
                  <p
                    style={
                      styles.cardLabel
                    }
                  >
                    Card Holder
                  </p>

                  <h4
                    style={
                      styles.cardValue
                    }
                  >
                    {cardHolder}
                  </h4>
                </div>

                <div>
                  <p
                    style={
                      styles.cardLabel
                    }
                  >
                    Expiry
                  </p>

                  <h4
                    style={
                      styles.cardValue
                    }
                  >
                    {expiryDate}
                  </h4>
                </div>
              </div>

              {/* CARD */}
              <div
                style={
                  styles.masterCard
                }
              >
                💳
              </div>
            </div>

            {/* CARD HOLDER */}
            <div
              style={
                styles.inputGroup
              }
            >
              <label
                style={styles.label}
              >
                Card Holder Name
              </label>

              <input
                type="text"
                value={cardHolder}
                onChange={(e) =>
                  setCardHolder(
                    e.target.value
                  )
                }
                style={styles.input}
              />
            </div>

            {/* CARD NUMBER */}
            <div
              style={
                styles.inputGroup
              }
            >
              <label
                style={styles.label}
              >
                Card Number
              </label>

              <input
                type="text"
                value={cardNumber}
                onChange={(e) =>
                  setCardNumber(
                    e.target.value
                  )
                }
                style={styles.input}
              />
            </div>

            {/* ROW */}
            <div style={styles.row}>
              {/* EXPIRY */}
              <div
                style={
                  styles.smallInputGroup
                }
              >
                <label
                  style={
                    styles.label
                  }
                >
                  Expiry Date
                </label>

                <input
                  type="text"
                  value={
                    expiryDate
                  }
                  onChange={(e) =>
                    setExpiryDate(
                      e.target.value
                    )
                  }
                  style={
                    styles.smallInput
                  }
                />
              </div>

              {/* CVV */}
              <div
                style={
                  styles.smallInputGroup
                }
              >
                <label
                  style={
                    styles.label
                  }
                >
                  CVV
                </label>

                <input
                  type="text"
                  value={cvv}
                  onChange={(e) =>
                    setCvv(
                      e.target.value
                    )
                  }
                  style={
                    styles.smallInput
                  }
                />
              </div>
            </div>

            {/* SAVE BUTTON */}
            <button
              style={
                styles.saveButton
              }
              onClick={
                handleSaveCard
              }
            >
              Save Card
            </button>
          </>
        ) : (
          <>
            {/* METHODS */}
            {paymentMethods.map(
              (
                item,
                index
              ) => (
                <div
                  key={index}
                  style={
                    styles.paymentItem
                  }
                >
                  {/* LEFT */}
                  <div
                    style={
                      styles.left
                    }
                  >
                    <div
                      style={
                        styles.icon
                      }
                    >
                      {
                        item.icon
                      }
                    </div>

                    <span
                      style={
                        styles.methodText
                      }
                    >
                      {
                        item.name
                      }
                    </span>
                  </div>

                  {/* RADIO */}
                  <button
                    style={
                      styles.radioButton
                    }
                    onClick={() => {
                      setActiveMethod(
                        item.name
                      );

                      onSelectMethod(
                        item.name
                      );
                    }}
                  >
                    {activeMethod ===
                    item.name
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
                setShowAddCard(
                  true
                )
              }
            >
              Add New Card
            </button>
          </>
        )}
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
    padding: "35px",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    overflowY: "auto",
  },

  paymentItem: {
    width: "100%",
    minHeight: "82px",
    borderBottom:
      "1px solid #F4CBBE",
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
  },

  left: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
  },

  icon: {
    fontSize: "46px",
    color: "#F4511E",
    width: "50px",
    display: "flex",
    justifyContent: "center",
  },

  methodText: {
    color: "#3A1F1F",
    fontSize: "20px",
    fontWeight: "500",
  },

  radioButton: {
    border: "none",
    background: "transparent",
    fontSize: "28px",
    color: "#F4511E",
    cursor: "pointer",
  },

  addButton: {
    marginTop: "auto",
    alignSelf: "center",
    padding: "14px 28px",
    borderRadius: "40px",
    border: "none",
    backgroundColor: "#F6D6CA",
    color: "#F4511E",
    fontSize: "20px",
    cursor: "pointer",
  },

  cardPreview: {
    width: "100%",
    height: "195px",
    borderRadius: "24px",
    backgroundColor: "#EDC84E",
    position: "relative",
    overflow: "hidden",
    marginBottom: "40px",
  },

  cardTop: {
    position: "absolute",
    width: "100%",
    height: "100%",
    background:
      "linear-gradient(150deg,#F4511E 40%,transparent 40%)",
  },

  cardBottom: {
    position: "absolute",
    right: 0,
    top: 0,
    width: "45%",
    height: "45%",
    backgroundColor: "#F5E7A3",
    clipPath:
      "polygon(100% 0,100% 100%,0 0)",
  },

  cardChip: {
    position: "absolute",
    right: "18px",
    top: "16px",
    width: "48px",
    height: "18px",
    border: "3px solid #4A1E0A",
    borderRadius: "4px",
  },

  cardNumber: {
    position: "absolute",
    left: "28px",
    bottom: "72px",
    fontSize: "28px",
    color: "#222",
    fontWeight: "700",
  },

  cardInfo: {
    position: "absolute",
    left: "28px",
    bottom: "20px",
    display: "flex",
    gap: "50px",
  },

  cardLabel: {
    margin: 0,
    fontSize: "12px",
    color: "#222",
  },

  cardValue: {
    margin: 0,
    marginTop: "4px",
    fontSize: "18px",
    color: "#111",
  },

  masterCard: {
    position: "absolute",
    right: "20px",
    bottom: "20px",
    fontSize: "42px",
  },

  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "28px",
  },

  label: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#3A1F1F",
  },

  input: {
    width: "100%",
    padding: "16px",
    borderRadius: "18px",
    border: "none",
    backgroundColor: "#E8DDA8",
    fontSize: "20px",
    outline: "none",
    boxSizing: "border-box",
  },

  row: {
    display: "flex",
    gap: "24px",
  },

  smallInputGroup: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  smallInput: {
    width: "100%",
    padding: "16px",
    borderRadius: "18px",
    border: "none",
    backgroundColor: "#E8DDA8",
    fontSize: "20px",
    outline: "none",
    boxSizing: "border-box",
  },

  saveButton: {
    marginTop: "50px",
    alignSelf: "center",
    padding: "14px 34px",
    borderRadius: "40px",
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFF",
    fontSize: "22px",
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
    flexShrink: 0,
  },
};

export default PaymentMethodsPage;