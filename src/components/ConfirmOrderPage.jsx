// src/components/ConfirmOrderPage.jsx

import React, {
  useState,
  useEffect,
} from "react";

const ConfirmOrderPage = ({
  onBack,
  cartItems,
  setCartItems,
  onPlaceOrder,
}) => {
  // LOCAL ITEMS
  const [items, setItems] =
    useState(cartItems);

  // ADDRESS EDIT
  const [isEditing, setIsEditing] =
    useState(false);

  // ADDRESS
  const [
    shippingAddress,
    setShippingAddress,
  ] = useState(
    "778 Locust View Drive Oakland, CA"
  );

  // UPDATE ITEMS
  useEffect(() => {
    setItems(cartItems);
  }, [cartItems]);

  // REMOVE ITEM
  const removeItem = (
    indexToRemove
  ) => {
    const updatedItems =
      items.filter(
        (_, index) =>
          index !==
          indexToRemove
      );

    // UPDATE LOCAL
    setItems(updatedItems);

    // UPDATE HOME STATE
    if (setCartItems) {
      setCartItems(
        updatedItems
      );
    }
  };

  // INCREASE QTY
  const increaseQty = (
    index
  ) => {
    const updatedItems = [
      ...items,
    ];

    updatedItems[
      index
    ].quantity += 1;

    setItems(updatedItems);

    if (setCartItems) {
      setCartItems(
        updatedItems
      );
    }
  };

  // DECREASE QTY
  const decreaseQty = (
    index
  ) => {
    const updatedItems = [
      ...items,
    ];

    if (
      updatedItems[index]
        .quantity > 1
    ) {
      updatedItems[
        index
      ].quantity -= 1;
    }

    setItems(updatedItems);

    if (setCartItems) {
      setCartItems(
        updatedItems
      );
    }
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
          price *
            item.quantity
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
        <h1 style={styles.title}>
          Confirm Order
        </h1>
      </div>

      {/* CONTENT */}
      <div style={styles.content}>
        {/* SHIPPING ADDRESS */}
        <div style={styles.addressRow}>
          <div
            style={
              styles.addressLeft
            }
          >
            <h2
              style={
                styles.addressTitle
              }
            >
              Shipping Address
            </h2>

            {/* EDIT */}
            <button
              style={
                styles.iconButton
              }
              onClick={() =>
                setIsEditing(
                  !isEditing
                )
              }
            >
              {isEditing
                ? "✓"
                : "✎"}
            </button>
          </div>
        </div>

        {/* ADDRESS */}
        {isEditing ? (
          <textarea
            value={
              shippingAddress
            }
            onChange={(e) =>
              setShippingAddress(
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

        {/* SUMMARY */}
        <div style={styles.summaryRow}>
          <h2
            style={
              styles.summaryTitle
            }
          >
            Order Summary
          </h2>
        </div>

        {/* EMPTY CART */}
        {items.length ===
          0 && (
          <div
            style={
              styles.emptyBox
            }
          >
            No items available
          </div>
        )}

        {/* ITEMS */}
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
                  <h3
                    style={
                      styles.foodName
                    }
                  >
                    {item.name}
                  </h3>

                  {/* DATE */}
                  <p
                    style={
                      styles.dateText
                    }
                  >
                    {item.date} •{" "}
                    {item.time}
                  </p>

                  {/* CANCEL */}
                  <button
                    style={
                      styles.cancelButton
                    }
                    onClick={() =>
                      removeItem(
                        index
                      )
                    }
                  >
                    Cancel Order
                  </button>
                </div>

                {/* RIGHT */}
                <div
                  style={
                    styles.rightInfo
                  }
                >
                  {/* DELETE */}
                  <button
                    style={
                      styles.deleteButton
                    }
                    onClick={() =>
                      removeItem(
                        index
                      )
                    }
                  >
                    🗑
                  </button>

                  {/* PRICE */}
                  <p
                    style={
                      styles.price
                    }
                  >
                    {item.price}
                  </p>

                  {/* COUNT */}
                  <p
                    style={
                      styles.itemCount
                    }
                  >
                    {
                      item.quantity
                    }{" "}
                    items
                  </p>

                  {/* QTY */}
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
                  styles.line
                }
              ></div>
            </div>
          )
        )}

        {/* PRICE DETAILS */}
        {items.length >
          0 && (
          <div
            style={
              styles.priceBox
            }
          >
            {/* SUBTOTAL */}
            <div
              style={
                styles.row
              }
            >
              <span
                style={
                  styles.label
                }
              >
                Subtotal
              </span>

              <span
                style={
                  styles.value
                }
              >
                $
                {subtotal.toFixed(
                  2
                )}
              </span>
            </div>

            {/* TAX */}
            <div
              style={
                styles.row
              }
            >
              <span
                style={
                  styles.label
                }
              >
                Tax and Fees
              </span>

              <span
                style={
                  styles.value
                }
              >
                $
                {tax.toFixed(
                  2
                )}
              </span>
            </div>

            {/* DELIVERY */}
            <div
              style={
                styles.row
              }
            >
              <span
                style={
                  styles.label
                }
              >
                Delivery
              </span>

              <span
                style={
                  styles.value
                }
              >
                $
                {delivery.toFixed(
                  2
                )}
              </span>
            </div>

            {/* DOTTED */}
            <div
              style={
                styles.dotted
              }
            >
              ..........................
            </div>

            {/* TOTAL */}
            <div
              style={
                styles.row
              }
            >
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
                $
                {total.toFixed(
                  2
                )}
              </span>
            </div>
          </div>
        )}

        {/* PLACE ORDER */}
        {items.length >
          0 && (
          <div
            style={
              styles.buttonContainer
            }
          >
            <button
              style={
                styles.placeButton
              }
              onClick={
                onPlaceOrder
              }
            >
              Place Order
            </button>
          </div>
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
    fontFamily:
      "Arial, sans-serif",
  },

  header: {
    height: "140px",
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
    color: "#F4511E",
    fontSize: "30px",
    cursor: "pointer",
  },

  title: {
    color: "#FFFFFF",
    fontSize: "40px",
    fontWeight: "800",
    margin: 0,
  },

  content: {
    flex: 1,
    backgroundColor: "#ECECEC",
    borderTopLeftRadius: "40px",
    borderTopRightRadius:
      "40px",
    padding: "24px",
    overflowY: "auto",
  },

  addressRow: {
    display: "flex",
    alignItems: "center",
  },

  addressLeft: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  addressTitle: {
    color: "#3A1F1F",
    fontSize: "22px",
    fontWeight: "700",
  },

  iconButton: {
    width: "30px",
    height: "30px",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    cursor: "pointer",
  },

  addressInput: {
    width: "100%",
    minHeight: "90px",
    marginTop: "12px",
    border: "none",
    outline: "none",
    resize: "none",
    borderRadius: "20px",
    backgroundColor: "#E8DDA8",
    padding: "16px",
    boxSizing: "border-box",
  },

  addressBox: {
    marginTop: "12px",
    backgroundColor: "#E8DDA8",
    borderRadius: "20px",
    padding: "16px",
  },

  summaryRow: {
    marginTop: "28px",
    marginBottom: "10px",
  },

  summaryTitle: {
    color: "#3A1F1F",
    fontSize: "22px",
    fontWeight: "700",
  },

  emptyBox: {
    marginTop: "60px",
    textAlign: "center",
    fontSize: "22px",
    color: "#777",
    fontWeight: "700",
  },

  cartItem: {
    marginTop: "20px",
    display: "flex",
    gap: "14px",
  },

  foodImage: {
    width: "90px",
    height: "90px",
    borderRadius: "18px",
    objectFit: "cover",
  },

  centerInfo: {
    flex: 1,
  },

  foodName: {
    margin: 0,
    color: "#3A1F1F",
    fontSize: "22px",
    fontWeight: "700",
  },

  dateText: {
    marginTop: "6px",
    color: "#777",
    fontSize: "14px",
  },

  cancelButton: {
    marginTop: "12px",
    border: "none",
    backgroundColor: "#F6D6CA",
    color: "#F4511E",
    padding: "7px 16px",
    borderRadius: "20px",
    cursor: "pointer",
  },

  rightInfo: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
  },

  deleteButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: "18px",
  },

  price: {
    marginTop: "10px",
    color: "#F4511E",
    fontSize: "24px",
    fontWeight: "700",
  },

  itemCount: {
    color: "#777",
    fontSize: "14px",
    marginTop: "4px",
  },

  qtyRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginTop: "10px",
  },

  qtyButton: {
    width: "22px",
    height: "22px",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    fontSize: "16px",
    cursor: "pointer",
  },

  qtyText: {
    color: "#3A1F1F",
    fontWeight: "700",
  },

  line: {
    width: "100%",
    height: "1px",
    backgroundColor: "#E6B3A4",
    marginTop: "22px",
  },

  priceBox: {
    marginTop: "30px",
  },

  row: {
    display: "flex",
    justifyContent:
      "space-between",
    marginBottom: "18px",
  },

  label: {
    color: "#3A1F1F",
    fontSize: "22px",
  },

  value: {
    color: "#3A1F1F",
    fontSize: "22px",
    fontWeight: "700",
  },

  dotted: {
    color: "#D6A08C",
    letterSpacing: "3px",
    marginBottom: "18px",
  },

  totalLabel: {
    color: "#3A1F1F",
    fontSize: "28px",
    fontWeight: "700",
  },

  totalValue: {
    color: "#3A1F1F",
    fontSize: "28px",
    fontWeight: "700",
  },

  buttonContainer: {
    marginTop: "40px",
    display: "flex",
    justifyContent: "center",
  },

  placeButton: {
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    padding: "16px 50px",
    borderRadius: "40px",
    fontSize: "24px",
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

export default ConfirmOrderPage;