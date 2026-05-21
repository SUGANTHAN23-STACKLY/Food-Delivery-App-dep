
// src/components/RecommendationPage.jsx

import React, { useState } from "react";

import image1 from "../assets/image1.png";
import image2 from "../assets/image2.png";
import image3 from "../assets/image3.png";
import image4 from "../assets/image4.png";
import image5 from "../assets/image5.png";

const RecommendationPage = ({
  onBack,
  onCart,
  onAddToCart,
}) => {
  const [cart, setCart] = useState({});

  const foods = [
    {
      id: 1,
      image: image1,
      title: "Chocolate and Fresh Fruit Crepes",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      price: "$15.00",
      rating: "5.0",
      tag: "New Product",
    },

    {
      id: 2,
      image: image2,
      title: "Bean and vegetable burger",
      description:
        "Lorem ipsum dolor sit amet, consectetur...",
      price: "$15.00",
      rating: "4.0",
      icon: "🍔",
    },

    {
      id: 3,
      image: image3,
      title: "Creamy milkshakes",
      description:
        "Lorem ipsum dolor sit amet, consectetur...",
      price: "$15.00",
      rating: "4.8",
      icon: "🥤",
    },

    {
      id: 4,
      image: image4,
      title: "Special chicken curry",
      description:
        "Lorem ipsum dolor sit amet, consectetur...",
      price: "$15.00",
      rating: "4.9",
      icon: "🍜",
    },

    {
      id: 5,
      image: image5,
      title: "Rice bowl special",
      description:
        "Lorem ipsum dolor sit amet, consectetur...",
      price: "$15.00",
      rating: "4.7",
      icon: "🍛",
    },
  ];

  // START FROM 0
  const increaseQty = (id) => {
    setCart((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  // NEVER GO BELOW 0
  const decreaseQty = (id) => {
    setCart((prev) => ({
      ...prev,
      [id]:
        prev[id] > 0
          ? prev[id] - 1
          : 0,
    }));
  };

  // DEFAULT 0
  const getQty = (id) => {
    return cart[id] || 0;
  };

  const addToCart = (item) => {
    const quantity =
      getQty(item.id);

    // PREVENT EMPTY ADD
    if (quantity === 0) {
      alert(
        "Please select quantity"
      );
      return;
    }

    // SEND ITEM TO HOME.JSX CART
    if (onAddToCart) {
      for (
        let i = 0;
        i < quantity;
        i++
      ) {
        onAddToCart(item);
      }
    }

    alert(
      `${item.title} added to cart`
    );

    // MOVE TO CART PAGE
    if (onCart) {
      onCart();
    }
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <button
          style={styles.backButton}
          onClick={onBack}
        >
          ‹
        </button>

        <h1 style={styles.headerTitle}>
          Recommendations
        </h1>
      </div>

      {/* CONTENT */}
      <div style={styles.content}>
        <div style={styles.topText}>
          <p style={styles.topDescription}>
            Discover the dishes
            <br />
            recommended by the chef.
          </p>
        </div>

        {/* FEATURED CARD */}
        <div style={styles.featuredCard}>
          <div style={styles.featuredImageBox}>
            <img
              src={foods[0].image}
              alt={foods[0].title}
              style={styles.featuredImage}
            />

            <div style={styles.foodIcon}>
              👨‍🍳
            </div>

            <div style={styles.ratingBadge}>
              {foods[0].rating} ⭐
            </div>
          </div>

          <div style={styles.featuredInfo}>
            <div style={styles.tag}>
              {foods[0].tag}
            </div>

            <h2 style={styles.featuredTitle}>
              {foods[0].title}
            </h2>

            <p style={styles.featuredDescription}>
              {foods[0].description}
            </p>

            <div style={styles.bottomRow}>
              <span style={styles.price}>
                {foods[0].price}
              </span>

              <div style={styles.rightActions}>
                <div style={styles.actionRow}>
                  <span
                    style={styles.iconBtn}
                    onClick={() =>
                      decreaseQty(
                        foods[0].id
                      )
                    }
                  >
                    −
                  </span>

                  <span style={styles.qty}>
                    {getQty(foods[0].id)}
                  </span>

                  <span
                    style={styles.iconBtn}
                    onClick={() =>
                      increaseQty(
                        foods[0].id
                      )
                    }
                  >
                    +
                  </span>
                </div>

                <button
                  style={styles.cartBtn}
                  onClick={() =>
                    addToCart(foods[0])
                  }
                >
                  🛒
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* GRID */}
        <div style={styles.grid}>
          {foods
            .slice(1)
            .map((item) => (
              <div
                key={item.id}
                style={styles.card}
              >
                <div
                  style={
                    styles.cardImageBox
                  }
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    style={styles.cardImage}
                  />

                  <div
                    style={
                      styles.smallIcon
                    }
                  >
                    {item.icon}
                  </div>

                  <div
                    style={
                      styles.smallRating
                    }
                  >
                    {item.rating} ⭐
                  </div>
                </div>

                <div
                  style={styles.cardBody}
                >
                  <h3
                    style={styles.cardTitle}
                  >
                    {item.title}
                  </h3>

                  <p
                    style={
                      styles.cardDescription
                    }
                  >
                    {item.description}
                  </p>

                  <div
                    style={
                      styles.bottomPriceRow
                    }
                  >
                    <span
                      style={
                        styles.cardPrice
                      }
                    >
                      {item.price}
                    </span>

                    <div
                      style={
                        styles.smallActions
                      }
                    >
                      <span
                        style={
                          styles.smallBtn
                        }
                        onClick={() =>
                          decreaseQty(
                            item.id
                          )
                        }
                      >
                        −
                      </span>

                      <span
                        style={
                          styles.smallQty
                        }
                      >
                        {getQty(item.id)}
                      </span>

                      <span
                        style={
                          styles.smallBtn
                        }
                        onClick={() =>
                          increaseQty(
                            item.id
                          )
                        }
                      >
                        +
                      </span>

                      <button
                        style={
                          styles.smallCart
                        }
                        onClick={() =>
                          addToCart(item)
                        }
                      >
                        🛒
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* BOTTOM NAV */}
      <div style={styles.bottomNav}>
        <span style={styles.navIcon}>
          ⌂
        </span>

        <span style={styles.navIcon}>
          ⌘
        </span>

        <span style={styles.navIcon}>
          ♡
        </span>

        <span style={styles.navIcon}>
          ☰
        </span>

        <span style={styles.navIcon}>
          ◉
        </span>
      </div>
    </div>
  );
};

const styles = {
  page: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#E6C45A",
    fontFamily: "Poppins, sans-serif",
    overflow: "hidden",
  },

  header: {
    paddingTop: "45px",
    paddingLeft: "20px",
    paddingRight: "20px",
    paddingBottom: "20px",
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },

  backButton: {
    border: "none",
    background: "none",
    color: "#F4511E",
    fontSize: "30px",
    fontWeight: "700",
    cursor: "pointer",
  },

  headerTitle: {
    margin: 0,
    color: "#FFFFFF",
    fontSize: "30px",
    fontWeight: "700",
  },

  content: {
    backgroundColor: "#F2F2F2",
    borderTopLeftRadius: "40px",
    borderTopRightRadius: "40px",
    padding: "20px",
    paddingBottom: "100px",
    minHeight: "100vh",
  },

  topText: {
    textAlign: "center",
    marginBottom: "22px",
  },

  topDescription: {
    margin: 0,
    color: "#F4511E",
    fontSize: "22px",
    lineHeight: "30px",
    fontWeight: "700",
  },

  featuredCard: {
    display: "flex",
    gap: "14px",
    marginBottom: "18px",
    alignItems: "center",
  },

  featuredImageBox: {
    position: "relative",
    width: "45%",
  },

  featuredImage: {
    width: "100%",
    height: "145px",
    borderRadius: "24px",
    objectFit: "cover",
  },

  featuredInfo: {
    flex: 1,
  },

  tag: {
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    display: "inline-block",
    padding: "6px 14px",
    borderRadius: "10px",
    fontSize: "12px",
    fontWeight: "600",
    marginBottom: "10px",
  },

  featuredTitle: {
    margin: 0,
    color: "#222",
    fontSize: "18px",
    lineHeight: "22px",
    fontWeight: "700",
  },

  featuredDescription: {
    color: "#777",
    fontSize: "12px",
    lineHeight: "18px",
    marginTop: "8px",
    marginBottom: "12px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
  },

  card: {
    display: "flex",
    flexDirection: "column",
  },

  cardImageBox: {
    position: "relative",
  },

  cardImage: {
    width: "100%",
    height: "150px",
    borderRadius: "22px",
    objectFit: "cover",
  },

  cardBody: {
    paddingTop: "10px",
  },

  cardTitle: {
    margin: 0,
    color: "#222",
    fontSize: "16px",
    lineHeight: "22px",
    fontWeight: "700",
  },

  cardDescription: {
    marginTop: "6px",
    marginBottom: "10px",
    color: "#777",
    fontSize: "12px",
    lineHeight: "18px",
  },

  foodIcon: {
    position: "absolute",
    top: "8px",
    left: "8px",
    width: "30px",
    height: "30px",
    borderRadius: "50%",
    backgroundColor: "#FFFFFF",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
  },

  smallIcon: {
    position: "absolute",
    top: "8px",
    left: "8px",
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    backgroundColor: "#FFFFFF",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
  },

  ratingBadge: {
    position: "absolute",
    bottom: "8px",
    left: "8px",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    padding: "4px 10px",
    borderRadius: "12px",
    fontSize: "11px",
    fontWeight: "600",
  },

  smallRating: {
    position: "absolute",
    bottom: "8px",
    left: "8px",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    padding: "3px 8px",
    borderRadius: "10px",
    fontSize: "10px",
    fontWeight: "600",
  },

  bottomRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  rightActions: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  bottomPriceRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  price: {
    color: "#F4511E",
    fontSize: "18px",
    fontWeight: "700",
  },

  cardPrice: {
    color: "#F4511E",
    fontSize: "16px",
    fontWeight: "700",
  },

  actionRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },

  smallActions: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },

  iconBtn: {
    width: "22px",
    height: "22px",
    borderRadius: "50%",
    backgroundColor: "#F6D6C8",
    color: "#F4511E",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    fontWeight: "700",
    cursor: "pointer",
  },

  smallBtn: {
    width: "18px",
    height: "18px",
    borderRadius: "50%",
    backgroundColor: "#F6D6C8",
    color: "#F4511E",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    fontWeight: "700",
    cursor: "pointer",
  },

  qty: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#444",
  },

  smallQty: {
    fontSize: "12px",
    fontWeight: "600",
    color: "#444",
  },

  cartBtn: {
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    width: "30px",
    height: "30px",
    borderRadius: "50%",
    fontSize: "14px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  smallCart: {
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    fontSize: "12px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  bottomNav: {
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    height: "72px",
    backgroundColor: "#F4511E",
    borderTopLeftRadius: "30px",
    borderTopRightRadius: "30px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-around",
    paddingBottom: "8px",
  },

  navIcon: {
    color: "#FFFFFF",
    fontSize: "28px",
  },
};

export default RecommendationPage;
