
// src/components/MyOrdersPage.jsx

import React, { useState } from "react";

const MyOrdersPage = ({
  onBack,
  orders,
  onCancelOrder,
}) => {
  const [activeTab, setActiveTab] =
    useState("active");

  // FILTER ORDERS
  const activeOrders = orders.filter(
    (order) =>
      order.status === "active"
  );

  const completedOrders =
    orders.filter(
      (order) =>
        order.status ===
        "completed"
    );

  const cancelledOrders =
    orders.filter(
      (order) =>
        order.status ===
        "cancelled"
    );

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
          My Orders
        </h1>
      </div>

      {/* CARD */}
      <div style={styles.card}>
        {/* TABS */}
        <div style={styles.tabContainer}>
          <button
            style={{
              ...styles.tabButton,
              ...(activeTab ===
              "active"
                ? styles.activeTab
                : {}),
            }}
            onClick={() =>
              setActiveTab("active")
            }
          >
            Active
          </button>

          <button
            style={{
              ...styles.tabButton,
              ...(activeTab ===
              "completed"
                ? styles.activeTab
                : {}),
            }}
            onClick={() =>
              setActiveTab(
                "completed"
              )
            }
          >
            Completed
          </button>

          <button
            style={{
              ...styles.tabButton,
              ...(activeTab ===
              "cancelled"
                ? styles.activeTab
                : {}),
            }}
            onClick={() =>
              setActiveTab(
                "cancelled"
              )
            }
          >
            Cancelled
          </button>
        </div>

        {/* ACTIVE TAB */}
        {activeTab === "active" && (
          <div style={styles.ordersList}>
            {activeOrders.length >
            0 ? (
              activeOrders.map(
                (order) => (
                  <div
                    key={order.id}
                    style={
                      styles.orderCard
                    }
                  >
                    <div
                      style={
                        styles.orderTop
                      }
                    >
                      {/* IMAGE */}
                      <img
                        src={
                          order.image
                        }
                        alt={
                          order.name
                        }
                        style={
                          styles.foodImage
                        }
                      />

                      {/* CONTENT */}
                      <div
                        style={
                          styles.orderContent
                        }
                      >
                        <div
                          style={
                            styles.orderHeader
                          }
                        >
                          <div>
                            <h2
                              style={
                                styles.foodName
                              }
                            >
                              {
                                order.name
                              }
                            </h2>

                            <p
                              style={
                                styles.orderDate
                              }
                            >
                              {order.date} ,
                              {order.time}
                            </p>
                          </div>

                          <div
                            style={
                              styles.priceBox
                            }
                          >
                            <h3
                              style={
                                styles.price
                              }
                            >
                              {
                                order.price
                              }
                            </h3>

                            <p
                              style={
                                styles.items
                              }
                            >
                              {
                                order.quantity
                              }{" "}
                              item
                            </p>
                          </div>
                        </div>

                        {/* BUTTONS */}
                        <div
                          style={
                            styles.buttonRow
                          }
                        >
                          <button
                            style={
                              styles.cancelButton
                            }
                            onClick={() =>
                              onCancelOrder(
                                order
                              )
                            }
                          >
                            Cancel Order
                          </button>

                          <button
                            style={
                              styles.trackButton
                            }
                          >
                            Track Driver
                          </button>
                        </div>
                      </div>
                    </div>

                    <div
                      style={
                        styles.line
                      }
                    ></div>
                  </div>
                )
              )
            ) : (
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
                  📄
                </div>

                <h2
                  style={
                    styles.emptyText
                  }
                >
                  You don't have any
                  active orders at this
                  time
                </h2>
              </div>
            )}
          </div>
        )}

        {/* COMPLETED */}
        {activeTab ===
          "completed" && (
          <div style={styles.ordersList}>
            {completedOrders.length >
            0 ? (
              completedOrders.map(
                (order) => (
                  <div
                    key={order.id}
                    style={
                      styles.orderCard
                    }
                  >
                    <div
                      style={
                        styles.orderTop
                      }
                    >
                      <img
                        src={
                          order.image
                        }
                        alt={
                          order.name
                        }
                        style={
                          styles.foodImage
                        }
                      />

                      <div
                        style={
                          styles.orderContent
                        }
                      >
                        <div
                          style={
                            styles.orderHeader
                          }
                        >
                          <div>
                            <h2
                              style={
                                styles.foodName
                              }
                            >
                              {
                                order.name
                              }
                            </h2>

                            <p
                              style={
                                styles.orderDate
                              }
                            >
                              {order.date} ,
                              {order.time}
                            </p>

                            <p
                              style={{
                                color:
                                  "green",
                                fontWeight:
                                  "700",
                              }}
                            >
                              ✓ Order
                              Completed
                            </p>
                          </div>

                          <div
                            style={
                              styles.priceBox
                            }
                          >
                            <h3
                              style={
                                styles.price
                              }
                            >
                              {
                                order.price
                              }
                            </h3>

                            <p
                              style={
                                styles.items
                              }
                            >
                              {
                                order.quantity
                              }{" "}
                              item
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div
                      style={
                        styles.line
                      }
                    ></div>
                  </div>
                )
              )
            ) : (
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
                  ✅
                </div>

                <h2
                  style={
                    styles.emptyText
                  }
                >
                  No completed orders
                </h2>
              </div>
            )}
          </div>
        )}

        {/* CANCELLED TAB */}
        {activeTab ===
          "cancelled" && (
          <div style={styles.ordersList}>
            {cancelledOrders.length >
            0 ? (
              cancelledOrders.map(
                (order) => (
                  <div
                    key={order.id}
                    style={
                      styles.orderCard
                    }
                  >
                    <div
                      style={
                        styles.orderTop
                      }
                    >
                      <img
                        src={
                          order.image
                        }
                        alt={
                          order.name
                        }
                        style={
                          styles.foodImage
                        }
                      />

                      <div
                        style={
                          styles.orderContent
                        }
                      >
                        <div
                          style={
                            styles.orderHeader
                          }
                        >
                          <div>
                            <h2
                              style={
                                styles.foodName
                              }
                            >
                              {
                                order.name
                              }
                            </h2>

                            <p
                              style={
                                styles.orderDate
                              }
                            >
                              {order.date} ,
                              {order.time}
                            </p>

                            <p
                              style={
                                styles.cancelledText
                              }
                            >
                              ⓧ Order
                              cancelled
                            </p>
                          </div>

                          <div
                            style={
                              styles.priceBox
                            }
                          >
                            <h3
                              style={
                                styles.price
                              }
                            >
                              {
                                order.price
                              }
                            </h3>

                            <p
                              style={
                                styles.items
                              }
                            >
                              {
                                order.quantity
                              }{" "}
                              item
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div
                      style={
                        styles.line
                      }
                    ></div>
                  </div>
                )
              )
            ) : (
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
                  ❌
                </div>

                <h2
                  style={
                    styles.emptyText
                  }
                >
                  No cancelled orders
                </h2>
              </div>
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
  page: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#E8C65B",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    fontFamily: "Arial, sans-serif",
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

  card: {
    flex: 1,
    backgroundColor: "#ECECEC",
    borderTopLeftRadius: "40px",
    borderTopRightRadius: "40px",
    padding: "24px 18px",
    boxSizing: "border-box",
  },

  tabContainer: {
    display: "flex",
    gap: "10px",
  },

  tabButton: {
    flex: 1,
    padding: "12px",
    borderRadius: "30px",
    border: "none",
    backgroundColor: "#F3D8CB",
    color: "#F4511E",
    fontSize: "15px",
    fontWeight: "700",
    cursor: "pointer",
  },

  activeTab: {
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
  },

  ordersList: {
    marginTop: "18px",
  },

  orderCard: {
    width: "100%",
  },

  orderTop: {
    display: "flex",
    gap: "12px",
    alignItems: "flex-start",
  },

  foodImage: {
    width: "74px",
    height: "92px",
    borderRadius: "20px",
    objectFit: "cover",
    flexShrink: 0,
  },

  orderContent: {
    flex: 1,
  },

  orderHeader: {
    display: "flex",
    justifyContent: "space-between",
    gap: "10px",
  },

  foodName: {
    margin: 0,
    color: "#3A1F1F",
    fontSize: "18px",
    fontWeight: "700",
  },

  orderDate: {
    marginTop: "6px",
    marginBottom: "4px",
    color: "#666",
    fontSize: "13px",
  },

  cancelledText: {
    margin: 0,
    color: "#F4511E",
    fontSize: "14px",
    fontWeight: "500",
  },

  priceBox: {
    textAlign: "right",
  },

  price: {
    margin: 0,
    color: "#F4511E",
    fontSize: "18px",
    fontWeight: "700",
  },

  items: {
    marginTop: "8px",
    color: "#666",
    fontSize: "13px",
  },

  buttonRow: {
    display: "flex",
    gap: "10px",
    marginTop: "14px",
  },

  cancelButton: {
    flex: 1,
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    padding: "11px",
    borderRadius: "24px",
    fontSize: "13px",
    fontWeight: "700",
    cursor: "pointer",
  },

  trackButton: {
    flex: 1,
    border: "none",
    backgroundColor: "#F3D8CB",
    color: "#F4511E",
    padding: "11px",
    borderRadius: "24px",
    fontSize: "13px",
    fontWeight: "700",
    cursor: "pointer",
  },

  line: {
    width: "100%",
    height: "1px",
    backgroundColor: "#E5B5A6",
    marginTop: "18px",
    marginBottom: "18px",
  },

  emptyContainer: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    marginTop: "100px",
  },

  emptyIcon: {
    fontSize: "100px",
    opacity: 0.25,
    marginBottom: "20px",
  },

  emptyText: {
    color: "#F4511E",
    fontSize: "26px",
    lineHeight: "1.4",
    margin: 0,
    fontWeight: "700",
  },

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

export default MyOrdersPage;
