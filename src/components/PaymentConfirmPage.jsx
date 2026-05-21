
// src/components/PaymentConfirmPage.jsx

import React, { useState } from "react";

const PaymentConfirmPage = ({
  onBack,
  cartItems,
  onPayNow,
  selectedPaymentMethod,
  onEditPaymentMethod,
  onEditOrder,
}) => {
  // SUCCESS PAGE
  const [orderSuccess, setOrderSuccess] =
    useState(false);

  // ADDRESS
  const [
    shippingAddress,
    setShippingAddress,
  ] = useState(
    "778 Locust View Drive Oakland, CA"
  );

  // ADDRESS EDIT
  const [isEditing, setIsEditing] =
    useState(false);

  // TEMP ADDRESS
  const [tempAddress, setTempAddress] =
    useState(shippingAddress);

  // TOTAL
  const total =
    cartItems.reduce(
      (total, item) => {
        const price = Number(
          item.price.replace("$", "")
        );

        return (
          total +
          price *
            (item.quantity || 1)
        );
      },
      0
    );

  // PAY NOW
  const handlePayNow = () => {
    setOrderSuccess(true);

    if (onPayNow) {
      onPayNow();
    }
  };

  // EDIT ADDRESS
  const handleEditAddress = () => {
    if (isEditing) {
      setShippingAddress(
        tempAddress
      );
    }

    setIsEditing(!isEditing);
  };

  // LIVE TIME
  const liveTime =
    new Date().toLocaleTimeString(
      [],
      {
        hour: "2-digit",
        minute: "2-digit",
      }
    );

  // LIVE DATE
  const liveDate =
    new Date().toLocaleDateString();

  // =========================
  // SUCCESS PAGE
  // =========================
  if (orderSuccess) {
    return (
      <div style={styles.successPage}>
        {/* BACK */}
        <button
          style={styles.successBack}
          onClick={onBack}
        >
          ←
        </button>

        {/* CENTER */}
        <div
          style={
            styles.successContent
          }
        >
          {/* CIRCLE */}
          <div
            style={
              styles.circleWrap
            }
          >
            <div
              style={
                styles.circle
              }
            >
              <div
                style={
                  styles.dot
                }
              ></div>
            </div>
          </div>

          {/* TITLE */}
          <h1
            style={
              styles.successTitle
            }
          >
            ¡Order Confirmed!
          </h1>

          {/* SUBTEXT */}
          <p
            style={
              styles.successText
            }
          >
            Your order has been
            placed successfully
          </p>

          {/* DELIVERY */}
          <p
            style={
              styles.deliveryDate
            }
          >
            Delivery by{" "}
            {liveDate}{" "}
            {liveTime}
          </p>

          {/* TRACK */}
          <button
            style={
              styles.trackButton
            }
          >
            Track my order
          </button>
        </div>

        {/* FOOTER */}
        <p
          style={
            styles.footerText
          }
        >
          If you have any
          questions, please
          reach out directly to
          our customer support
        </p>

        {/* NAV */}
        <div
          style={
            styles.bottomNav
          }
        >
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
        {/* BACK */}
        <button
          style={styles.backButton}
          onClick={onBack}
        >
          ←
        </button>

        {/* TITLE */}
        <h1 style={styles.title}>
          Payment
        </h1>
      </div>

      {/* CONTENT */}
      <div style={styles.content}>
        {/* SHIPPING ADDRESS */}
        <div style={styles.section}>
          <div
            style={
              styles.sectionHeader
            }
          >
            <h2
              style={
                styles.sectionTitle
              }
            >
              Shipping Address
            </h2>

            <button
              style={
                styles.editIcon
              }
              onClick={
                handleEditAddress
              }
            >
              {isEditing
                ? "✓"
                : "✎"}
            </button>
          </div>

          {/* ADDRESS */}
          {isEditing ? (
            <textarea
              value={tempAddress}
              onChange={(e) =>
                setTempAddress(
                  e.target.value
                )
              }
              style={
                styles.addressInput
              }
            />
          ) : (
            <div
              style={
                styles.addressBox
              }
            >
              {shippingAddress}
            </div>
          )}
        </div>

        {/* ORDER SUMMARY */}
        <div style={styles.section}>
          <div
            style={
              styles.rowBetween
            }
          >
            <h2
              style={
                styles.sectionTitle
              }
            >
              Order Summary
            </h2>

            <button
              style={
                styles.smallEdit
              }
              onClick={
                onEditOrder
              }
            >
              Edit
            </button>
          </div>

          {/* ITEMS */}
          <div
            style={
              styles.summaryRow
            }
          >
            <div>
              {cartItems.map(
                (
                  item,
                  index
                ) => (
                  <div
                    key={index}
                    style={
                      styles.itemRow
                    }
                  >
                    <span>
                      {item.name}
                    </span>

                    <span
                      style={
                        styles.itemQty
                      }
                    >
                      {
                        item.quantity
                      }{" "}
                      items
                    </span>
                  </div>
                )
              )}
            </div>

            <div
              style={
                styles.totalPrice
              }
            >
              $
              {total.toFixed(2)}
            </div>
          </div>
        </div>

        {/* PAYMENT METHOD */}
        <div style={styles.section}>
          <div
            style={
              styles.rowBetween
            }
          >
            <h2
              style={
                styles.sectionTitle
              }
            >
              Payment Method
            </h2>

            <button
              style={
                styles.smallEdit
              }
              onClick={
                onEditPaymentMethod
              }
            >
              Edit
            </button>
          </div>

          {/* PAYMENT */}
          <div
            style={
              styles.paymentRow
            }
          >
            <div
              style={
                styles.cardLeft
              }
            >
              <span
                style={
                  styles.cardIcon
                }
              >
                💳
              </span>

              <span
                style={
                  styles.cardText
                }
              >
                {
                  selectedPaymentMethod
                }
              </span>
            </div>

            <div
              style={
                styles.cardNumber
              }
            >
              **** 4589
            </div>
          </div>
        </div>

        {/* DELIVERY */}
        <div style={styles.section}>
          <div
            style={
              styles.deliveryRow
            }
          >
            <div>
              <h2
                style={
                  styles.sectionTitle
                }
              >
                Delivery Time
              </h2>

              <p
                style={
                  styles.deliveryText
                }
              >
                Estimated Delivery
              </p>
            </div>

            <div
              style={
                styles.deliveryTime
              }
            >
              {liveTime}
            </div>
          </div>
        </div>

        {/* PAY NOW */}
        <div
          style={
            styles.buttonContainer
          }
        >
          <button
            style={
              styles.payButton
            }
            onClick={
              handlePayNow
            }
          >
            Pay Now
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  // MAIN PAGE
  page: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#E8C65B",
    fontFamily:
      "Arial, sans-serif",
  },

  // HEADER
  header: {
    height: "140px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  // BACK
  backButton: {
    position: "absolute",
    left: "20px",
    border: "none",
    background: "transparent",
    color: "#F4511E",
    fontSize: "30px",
    cursor: "pointer",
  },

  // TITLE
  title: {
    color: "#FFFFFF",
    fontSize: "42px",
    fontWeight: "800",
  },

  // CONTENT
  content: {
    backgroundColor: "#ECECEC",
    borderTopLeftRadius: "40px",
    borderTopRightRadius:
      "40px",
    padding: "30px",
    minHeight:
      "calc(100vh - 140px)",
  },

  // SECTION
  section: {
    marginBottom: "34px",
    paddingBottom: "24px",
    borderBottom:
      "1px solid #E6C5B7",
  },

  sectionHeader: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  sectionTitle: {
    color: "#3A1F1F",
    fontSize: "24px",
    fontWeight: "700",
  },

  editIcon: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "700",
  },

  addressBox: {
    marginTop: "16px",
    backgroundColor: "#E8DDA8",
    borderRadius: "20px",
    padding: "14px 18px",
    fontSize: "16px",
    lineHeight: "24px",
  },

  addressInput: {
    marginTop: "16px",
    width: "100%",
    minHeight: "90px",
    border: "none",
    outline: "none",
    resize: "none",
    borderRadius: "20px",
    backgroundColor: "#E8DDA8",
    padding: "16px",
    boxSizing: "border-box",
    fontSize: "16px",
    lineHeight: "24px",
  },

  rowBetween: {
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
  },

  smallEdit: {
    border: "none",
    backgroundColor: "#F6D6CA",
    color: "#F4511E",
    padding: "6px 18px",
    borderRadius: "20px",
    cursor: "pointer",
  },

  summaryRow: {
    marginTop: "18px",
    display: "flex",
    justifyContent:
      "space-between",
  },

  itemRow: {
    display: "flex",
    gap: "12px",
    marginBottom: "8px",
  },

  itemQty: {
    color: "#F4511E",
  },

  totalPrice: {
    fontSize: "38px",
    fontWeight: "700",
    color: "#3A1F1F",
  },

  paymentRow: {
    marginTop: "18px",
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
  },

  cardLeft: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  cardIcon: {
    fontSize: "30px",
  },

  cardText: {
    fontSize: "18px",
    fontWeight: "600",
  },

  cardNumber: {
    backgroundColor: "#E8DDA8",
    padding: "10px 18px",
    borderRadius: "20px",
  },

  deliveryRow: {
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
  },

  deliveryText: {
    color: "#777",
  },

  deliveryTime: {
    color: "#F4511E",
    fontSize: "34px",
    fontWeight: "700",
  },

  buttonContainer: {
    marginTop: "60px",
    display: "flex",
    justifyContent: "center",
  },

  payButton: {
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    padding: "18px 60px",
    borderRadius: "40px",
    fontSize: "28px",
    fontWeight: "700",
    cursor: "pointer",
  },

  // SUCCESS PAGE
  successPage: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#E8C65B",
    display: "flex",
    flexDirection: "column",
    justifyContent:
      "space-between",
    alignItems: "center",
    padding: "40px 20px",
    boxSizing: "border-box",
    position: "relative",
    fontFamily:
      "Arial, sans-serif",
  },

  successBack: {
    position: "absolute",
    top: "40px",
    left: "20px",
    border: "none",
    background: "transparent",
    color: "#F4511E",
    fontSize: "28px",
    cursor: "pointer",
  },

  successContent: {
    marginTop: "80px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  circleWrap: {
    marginBottom: "40px",
  },

  circle: {
    width: "150px",
    height: "150px",
    borderRadius: "50%",
    border:
      "8px solid #F4511E",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  dot: {
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    backgroundColor: "#F4511E",
  },

  successTitle: {
    color: "#3A1F1F",
    fontSize: "48px",
    fontWeight: "800",
    marginBottom: "12px",
  },

  successText: {
    textAlign: "center",
    color: "#3A1F1F",
    fontSize: "24px",
    lineHeight: "34px",
  },

  deliveryDate: {
    marginTop: "40px",
    color: "#3A1F1F",
    fontSize: "24px",
  },

  trackButton: {
    marginTop: "40px",
    border: "none",
    background: "transparent",
    color: "#F4511E",
    fontSize: "32px",
    fontWeight: "700",
    cursor: "pointer",
  },

  footerText: {
    textAlign: "center",
    color: "#3A1F1F",
    fontSize: "22px",
    maxWidth: "600px",
    marginBottom: "120px",
  },

  bottomNav: {
    width: "100%",
    height: "80px",
    backgroundColor: "#F4511E",
    borderTopLeftRadius: "28px",
    borderTopRightRadius:
      "28px",
    display: "flex",
    justifyContent:
      "space-around",
    alignItems: "center",
    color: "#FFFFFF",
    fontSize: "32px",
    position: "absolute",
    bottom: 0,
    left: 0,
  },
};

export default PaymentConfirmPage;
