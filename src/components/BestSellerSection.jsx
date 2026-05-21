
// src/components/BestSellerSection.jsx

import React, {
  useState,
} from "react";

import bestseller1 from "../assets/bestseller1.png";
import bestseller2 from "../assets/bestseller2.png";
import bestseller3 from "../assets/bestseller3.png";
import bestseller4 from "../assets/bestseller4.png";

const BestSellerSection = ({
  addOrder,
  onAddToCart,

  onBack,
  onCart,

  // GLOBAL LIKE STATE
  likedItems = [],
  setLikedItems,
}) => {
  const [search, setSearch] =
    useState("");

  // CART ICON
  const CartIcon = () => (
    <span>🛒</span>
  );

  const bestSellerData = [
    {
      id: 1,
      image: bestseller1,
      name: "Sunny Bruschetta",
      price: "$15.00",
      rating: "5.0",
    },

    {
      id: 2,
      image: bestseller2,
      name: "Gourmet Grilled Skewers",
      price: "$12.00",
      rating: "4.5",
    },

    {
      id: 3,
      image: bestseller3,
      name: "Barbecue tacos",
      price: "$15.00",
      rating: "4.0",
    },

    {
      id: 4,
      image: bestseller4,
      name: "Broccoli lasagna",
      price: "$12.00",
      rating: "4.5",
    },

    {
      id: 5,
      image: bestseller1,
      name: "Coffee Cream",
      price: "$15.00",
      rating: "4.8",
    },

    {
      id: 6,
      image: bestseller2,
      name: "Strawberry Cake",
      price: "$17.00",
      rating: "4.9",
    },
  ];

  // SEARCH FILTER
  const filteredFood =
    bestSellerData.filter(
      (item) =>
        item.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  // ADD TO CART
  const handleAddOrder = (
    item
  ) => {
    const now = new Date();

    const liveDate =
      now.toLocaleDateString(
        "en-GB"
      );

    const liveTime =
      now.toLocaleTimeString(
        [],
        {
          hour: "2-digit",
          minute: "2-digit",
        }
      );

    const foodItem = {
      id: Date.now(),
      title: item.name,
      name: item.name,
      price: item.price,
      image: item.image,
      quantity: 1,
      date: liveDate,
      time: liveTime,
    };

    // ORDER
    if (addOrder) {
      addOrder(foodItem);
    }

    // CART
    if (onAddToCart) {
      onAddToCart(foodItem);
    }

    alert(
      `${item.name} added successfully`
    );
  };

  // TOGGLE LIKE
  const toggleLike = (item) => {
    if (!setLikedItems) return;

    setLikedItems((prev) => {
      const exists = prev.some(
        (liked) =>
          liked.id === item.id
      );

      if (exists) {
        return prev.filter(
          (liked) =>
            liked.id !== item.id
        );
      }

      return [...prev, item];
    });
  };

  return (
    <div style={styles.container}>
      {/* HEADER */}
      <div style={styles.header}>
        {/* BACK BUTTON */}
        <span
          style={styles.backIcon}
          onClick={onBack}
        >
          ‹
        </span>

        <h2 style={styles.headerTitle}>
          Best Seller
        </h2>
      </div>

      {/* WHITE CONTAINER */}
      <div style={styles.whiteContainer}>
        {/* SUBTITLE */}
        <p style={styles.subtitle}>
          Discover our most popular
          dishes!
        </p>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search food..."
          style={styles.searchInput}
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
        />

        {/* GRID */}
        <div style={styles.grid}>
          {filteredFood.map(
            (item) => {
              const isLiked =
                likedItems.some(
                  (liked) =>
                    liked.id ===
                    item.id
                );

              return (
                <div
                  key={item.id}
                  style={styles.card}
                >
                  {/* IMAGE */}
                  <div
                    style={
                      styles.imageWrapper
                    }
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={
                        styles.foodImage
                      }
                    />

                    {/* HEART BUTTON */}
                    <button
                      style={{
                        ...styles.heartIcon,
                        border: "none",
                      }}
                      onClick={() =>
                        toggleLike(
                          item
                        )
                      }
                    >
                      {isLiked
                        ? "❤️"
                        : "🤍"}
                    </button>

                    {/* PRICE */}
                    <div
                      style={
                        styles.priceTag
                      }
                    >
                      {item.price}
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div
                    style={
                      styles.cardContent
                    }
                  >
                    <h3
                      style={
                        styles.foodName
                      }
                    >
                      {item.name}
                    </h3>

                    <p
                      style={
                        styles.description
                      }
                    >
                      Lorem ipsum dolor
                      sit amet,
                      consectetur...
                    </p>

                    {/* BOTTOM */}
                    <div
                      style={
                        styles.bottomRow
                      }
                    >
                      <span
                        style={
                          styles.rating
                        }
                      >
                        {item.rating}
                      </span>

                      {/* CART BUTTON */}
                      <button
                        style={
                          styles.cartButton
                        }
                        onClick={() => {
                          handleAddOrder(
                            item
                          );

                          // GO TO CART
                          if (onCart) {
                            onCart();
                          }
                        }}
                      >
                        <CartIcon />
                      </button>
                    </div>
                  </div>
                </div>
              );
            }
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: "#E8C24E",
    minHeight: "100vh",
    padding: "20px",
  },

  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    marginTop: "10px",
    marginBottom: "20px",
  },

  backIcon: {
    position: "absolute",
    left: "0",
    fontSize: "28px",
    color: "#F4511E",
    cursor: "pointer",
    fontWeight: "700",
  },

  headerTitle: {
    margin: 0,
    color: "#FFFFFF",
    fontSize: "28px",
    fontWeight: "800",
  },

  whiteContainer: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: "35px",
    borderTopRightRadius: "35px",
    padding: "20px",
    minHeight: "85vh",
  },

  subtitle: {
    color: "#F4511E",
    fontWeight: "600",
    fontSize: "16px",
    marginBottom: "20px",
    textAlign: "center",
  },

  searchInput: {
    width: "100%",
    height: "45px",
    borderRadius: "30px",
    border: "1px solid #E5E5E5",
    padding: "0 16px",
    outline: "none",
    marginBottom: "20px",
    fontSize: "15px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(2,1fr)",
    gap: "16px",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: "22px",
    overflow: "hidden",
    boxShadow:
      "0 2px 10px rgba(0,0,0,0.08)",
  },

  imageWrapper: {
    position: "relative",
  },

  foodImage: {
    width: "100%",
    height: "130px",
    objectFit: "cover",
  },

  heartIcon: {
    position: "absolute",
    top: "10px",
    right: "10px",
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    backgroundColor: "#FFFFFF",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "16px",
    cursor: "pointer",
    boxShadow:
      "0 2px 8px rgba(0,0,0,0.15)",
  },

  priceTag: {
    position: "absolute",
    bottom: "10px",
    right: "10px",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    fontSize: "12px",
    padding: "4px 8px",
    borderRadius: "12px",
    fontWeight: "600",
  },

  cardContent: {
    padding: "12px",
  },

  foodName: {
    margin: 0,
    fontSize: "16px",
    fontWeight: "700",
    color: "#222",
  },

  description: {
    fontSize: "11px",
    color: "#777",
    marginTop: "6px",
    lineHeight: "16px",
  },

  bottomRow: {
    marginTop: "10px",
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
  },

  rating: {
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    fontSize: "11px",
    padding: "4px 8px",
    borderRadius: "10px",
    fontWeight: "700",
  },

  cartButton: {
    border: "none",
    backgroundColor: "#FFFFFF",
    cursor: "pointer",
    fontSize: "18px",
  },
};

export default BestSellerSection;
