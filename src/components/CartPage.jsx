// src/components/CartPage.jsx

import React, {
  useEffect,
  useState,
} from "react";

const CartPage = ({
  onBack,
  cartItems,
  onCheckout,
}) => {
  // LOCAL ITEMS
  const [items, setItems] =
    useState([]);

  // LOAD CART ITEMS
  useEffect(() => {
    const updatedItems =
      cartItems.map((item) => ({
        ...item,
        quantity:
          item.quantity || 1,
      }));

    setItems(updatedItems);
  }, [cartItems]);

  // INCREASE QUANTITY
  const increaseQty = (
    index
  ) => {
    const updated = [...items];

    updated[index].quantity += 1;

    setItems(updated);
  };

  // DECREASE QUANTITY
  const decreaseQty = (
    index
  ) => {
    const updated = [...items];

    if (
      updated[index].quantity >
      1
    ) {
      updated[index].quantity -= 1;
    }

    setItems(updated);
  };

  // SUBTOTAL
  const subtotal =
    items.reduce(
      (total, item) => {
        const price = Number(
          item.price.replace(
            "$",
            ""
          )
        );

        return (
          total +
          price * item.quantity
        );
      },
      0
    );

  // EXTRA
  const tax = 5;
  const delivery = 3;

  // TOTAL
  const total =
    subtotal + tax + delivery;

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
        <div style={styles.titleRow}>
          <div
            style={
              styles.cartIcon
            }
          >
            🛒
          </div>

          <h1 style={styles.title}>
            Cart
          </h1>
        </div>
      </div>

      {/* LINE */}
      <div style={styles.line}></div>

      {/* ITEM COUNT */}
      <p style={styles.itemCount}>
        You have {items.length}{" "}
        items in the cart
      </p>

      {/* ITEMS */}
      <div style={styles.itemsBox}>
        {items.map(
          (item, index) => (
            <div key={index}>
              {/* ITEM */}
              <div
                style={
                  styles.cartItem
                }
              >
                {/* IMAGE */}
                <img
                  src={item.image}
                  alt={item.name}
                  style={
                    styles.foodImage
                  }
                />

                {/* CENTER */}
                <div
                  style={
                    styles.centerInfo
                  }
                >
                  {/* NAME */}
                  <h2
                    style={
                      styles.foodName
                    }
                  >
                    {item.name}
                  </h2>

                  {/* PRICE */}
                  <p
                    style={
                      styles.foodPrice
                    }
                  >
                    {item.price}
                  </p>
                </div>

                {/* RIGHT */}
                <div
                  style={
                    styles.rightInfo
                  }
                >
                  {/* LIVE DATE */}
                  <p
                    style={
                      styles.dateText
                    }
                  >
                    {item.date}
                  </p>

                  {/* LIVE TIME */}
                  <p
                    style={
                      styles.timeText
                    }
                  >
                    {item.time}
                  </p>

                  {/* QUANTITY */}
                  <div
                    style={
                      styles.qtyRow
                    }
                  >
                    {/* MINUS */}
                    <button
                      style={
                        styles.qtyButton
                      }
                      onClick={() =>
                        decreaseQty(
                          index
                        )
                      }
                    >
                      −
                    </button>

                    {/* QTY */}
                    <span
                      style={
                        styles.qtyText
                      }
                    >
                      {
                        item.quantity
                      }
                    </span>

                    {/* PLUS */}
                    <button
                      style={
                        styles.qtyButton
                      }
                      onClick={() =>
                        increaseQty(
                          index
                        )
                      }
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* LINE */}
              <div
                style={
                  styles.itemLine
                }
              ></div>
            </div>
          )
        )}
      </div>

      {/* PRICE */}
      <div style={styles.priceBox}>
        {/* SUBTOTAL */}
        <div style={styles.row}>
          <span style={styles.label}>
            Subtotal
          </span>

          <span style={styles.value}>
            $
            {subtotal.toFixed(
              2
            )}
          </span>
        </div>

        {/* TAX */}
        <div style={styles.row}>
          <span style={styles.label}>
            Tax and Fees
          </span>

          <span style={styles.value}>
            $
            {tax.toFixed(2)}
          </span>
        </div>

        {/* DELIVERY */}
        <div style={styles.row}>
          <span style={styles.label}>
            Delivery
          </span>

          <span style={styles.value}>
            $
            {delivery.toFixed(
              2
            )}
          </span>
        </div>

        {/* DOTTED */}
        <div style={styles.dotted}>
          ............................
        </div>

        {/* TOTAL */}
        <div style={styles.row}>
          <span
            style={
              styles.totalLabel
            }
          >
            Total
          </span>

          <span
            style={
              styles.totalValue
            }
          >
            ${total.toFixed(2)}
          </span>
        </div>
      </div>

      {/* CHECKOUT */}
      <div
        style={
          styles.checkoutBox
        }
      >
        <button
          style={
            styles.checkoutButton
          }
          onClick={() =>
            onCheckout(items)
          }
        >
          Checkout
        </button>
      </div>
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
    fontFamily:
      "Arial, sans-serif",
  },

  // HEADER
  header: {
    marginTop: "10px",
  },

  // BACK
  backButton: {
    border: "none",
    background: "transparent",
    color: "#FFFFFF",
    fontSize: "34px",
    cursor: "pointer",
  },

  // TITLE ROW
  titleRow: {
    display: "flex",
    justifyContent:
      "center",
    alignItems: "center",
    gap: "16px",
    marginTop: "10px",
  },

  // ICON
  cartIcon: {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    backgroundColor: "#FFFFFF",
    display: "flex",
    justifyContent:
      "center",
    alignItems: "center",
    fontSize: "32px",
  },

  // TITLE
  title: {
    color: "#FFFFFF",
    fontSize: "46px",
    fontWeight: "800",
    margin: 0,
  },

  // LINE
  line: {
    width: "100%",
    height: "2px",
    backgroundColor: "#F7D36A",
    marginTop: "30px",
  },

  // COUNT
  itemCount: {
    color: "#FFFFFF",
    fontSize: "20px",
    marginTop: "24px",
    fontWeight: "600",
  },

  // ITEMS
  itemsBox: {
    marginTop: "20px",
  },

  cartItem: {
    display: "flex",
    gap: "14px",
  },

  // IMAGE
  foodImage: {
    width: "90px",
    height: "90px",
    borderRadius: "20px",
    objectFit: "cover",
  },

  // CENTER
  centerInfo: {
    flex: 1,
  },

  foodName: {
    color: "#FFFFFF",
    fontSize: "24px",
    fontWeight: "700",
    margin: 0,
  },

  foodPrice: {
    color: "#FFE082",
    fontSize: "22px",
    marginTop: "8px",
  },

  // RIGHT
  rightInfo: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
  },

  // LIVE DATE
  dateText: {
    color: "#FFFFFF",
    margin: 0,
    fontSize: "15px",
  },

  // LIVE TIME
  timeText: {
    color: "#FFFFFF",
    marginTop: "4px",
    fontSize: "15px",
  },

  // QTY
  qtyRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "10px",
  },

  qtyButton: {
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "#FFFFFF",
    color: "#F4511E",
    fontSize: "18px",
    fontWeight: "700",
    cursor: "pointer",
  },

  qtyText: {
    color: "#FFFFFF",
    fontSize: "18px",
    fontWeight: "700",
  },

  // ITEM LINE
  itemLine: {
    width: "100%",
    height: "2px",
    backgroundColor:
      "rgba(255,255,255,0.4)",
    marginTop: "18px",
    marginBottom: "18px",
  },

  // PRICE
  priceBox: {
    marginTop: "40px",
  },

  row: {
    display: "flex",
    justifyContent:
      "space-between",
    marginBottom: "18px",
  },

  label: {
    color: "#FFFFFF",
    fontSize: "22px",
  },

  value: {
    color: "#FFFFFF",
    fontSize: "22px",
    fontWeight: "700",
  },

  dotted: {
    color: "#FFFFFF",
    letterSpacing: "3px",
    marginBottom: "18px",
  },

  totalLabel: {
    color: "#FFFFFF",
    fontSize: "28px",
    fontWeight: "700",
  },

  totalValue: {
    color: "#FFFFFF",
    fontSize: "28px",
    fontWeight: "700",
  },

  // CHECKOUT
  checkoutBox: {
    display: "flex",
    justifyContent:
      "center",
    marginTop: "40px",
    marginBottom: "30px",
  },

  checkoutButton: {
    border: "none",
    backgroundColor: "#E8C65B",
    color: "#F4511E",
    fontSize: "28px",
    fontWeight: "700",
    padding: "16px 50px",
    borderRadius: "40px",
    cursor: "pointer",
  },
};

export default CartPage;