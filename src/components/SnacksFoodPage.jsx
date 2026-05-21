
// src/components/SnacksFoodPage.jsx

import React, {
  useState,
} from "react";

import image1 from "../assets/image1.png";
import image2 from "../assets/image2.png";

const SnacksFoodPage = ({
  onBack,
  onAddToCart,
  onGoToCart,
}) => {
  const [
    selectedFood,
    setSelectedFood,
  ] = useState(null);

  const [
    selectedToppings,
    setSelectedToppings,
  ] = useState([]);

  // TOPPINGS
  const toppings = [
    {
      name: "Guacamole",
      price: 2.99,
    },
    {
      name: "Jalapeños",
      price: 3.99,
    },
    {
      name: "Ground Beef",
      price: 3.99,
    },
    {
      name: "Pico de Gallo",
      price: 2.99,
    },
  ];

  // TOGGLE TOPPING
  const toggleTopping = (
    topping
  ) => {
    const exists =
      selectedToppings.find(
        (item) =>
          item.name ===
          topping.name
      );

    if (exists) {
      setSelectedToppings(
        selectedToppings.filter(
          (item) =>
            item.name !==
            topping.name
        )
      );
    } else {
      setSelectedToppings([
        ...selectedToppings,
        topping,
      ]);
    }
  };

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

        {/* SEARCH */}
        <div style={styles.searchRow}>
          <input
            type="text"
            placeholder="Search"
            style={styles.searchInput}
          />

          <div style={styles.icon}>
            ⚙
          </div>

          <div style={styles.icon}>
            🛍
          </div>

          <div style={styles.icon}>
            🔔
          </div>

          <div style={styles.icon}>
            👤
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div style={styles.content}>
        {/* CATEGORY */}
        <div style={styles.categoryBox}>
          <div
            style={
              styles.categoryItem
            }
          >
            <div
              style={
                styles.activeCircle
              }
            >
              🍜
            </div>

            <span>Snacks</span>
          </div>

          <div
            style={
              styles.categoryItem
            }
          >
            <div
              style={
                styles.circle
              }
            >
              🍴
            </div>

            <span>Meal</span>
          </div>

          <div
            style={
              styles.categoryItem
            }
          >
            <div
              style={
                styles.circle
              }
            >
              🥦
            </div>

            <span>Vegan</span>
          </div>

          <div
            style={
              styles.categoryItem
            }
          >
            <div
              style={
                styles.circle
              }
            >
              🧁
            </div>

            <span>Dessert</span>
          </div>

          <div
            style={
              styles.categoryItem
            }
          >
            <div
              style={
                styles.circle
              }
            >
              🥤
            </div>

            <span>Drinks</span>
          </div>
        </div>

        {/* SORT */}
        <div style={styles.sortRow}>
          <span>Sort By</span>

          <span style={styles.popular}>
            Popular
          </span>
        </div>

        {/* FOOD 1 */}
        <div style={styles.foodCard}>
          <img
            src={image1}
            alt="food"
            style={styles.foodImage}
            onClick={() => {
              setSelectedFood({
                image: image1,
                title:
                  "Mexican Appetizer",
                rating: "5.0",
                price: "$15.00",
                desc:
                  "Tortilla Chips With Toppins",
              });

              setSelectedToppings(
                []
              );
            }}
          />

          <div style={styles.titleRow}>
            <h2 style={styles.foodTitle}>
              Mexican Appetizer
            </h2>

            <span
              style={styles.rating}
            >
              ⭐ 5.0
            </span>
          </div>

          <div style={styles.infoRow}>
            <p style={styles.desc}>
              Tortilla Chips With
              Toppins
            </p>

            <span
              style={styles.price}
            >
              $15.00
            </span>
          </div>
        </div>

        {/* LINE */}
        <div style={styles.line}></div>

        {/* FOOD 2 */}
        <div style={styles.foodCard}>
          <img
            src={image2}
            alt="food"
            style={styles.foodImage}
            onClick={() => {
              setSelectedFood({
                image: image2,
                title:
                  "Pork Skewer",
                rating: "4.0",
                price: "$12.99",
                desc:
                  "Marinated in a rich blend of herbs and spices, then grilled to perfection, served with a side of zesty dipping sauce.",
              });

              setSelectedToppings(
                []
              );
            }}
          />

          <div style={styles.titleRow}>
            <h2 style={styles.foodTitle}>
              Pork Skewer
            </h2>

            <span
              style={styles.rating}
            >
              ⭐ 4.0
            </span>
          </div>

          <div style={styles.infoRow}>
            <p style={styles.desc}>
              Marinated in a rich
              blend of herbs and spices,
              then grilled to perfection,
              served with a side of
              zesty dipping sauce.
            </p>

            <span
              style={styles.price}
            >
              $12.99
            </span>
          </div>
        </div>
      </div>

      {/* DETAILS PAGE */}
      {selectedFood && (
        <div style={styles.overlay}>
          {/* HEADER */}
          <div
            style={
              styles.detailsHeader
            }
          >
            <button
              style={
                styles.closeButton
              }
              onClick={() =>
                setSelectedFood(
                  null
                )
              }
            >
              ←
            </button>

            <div>
              <h2
                style={
                  styles.detailsTitle
                }
              >
                {
                  selectedFood.title
                }
              </h2>

              <span
                style={
                  styles.detailsRating
                }
              >
                ⭐{" "}
                {
                  selectedFood.rating
                }
              </span>
            </div>

            <span
              style={styles.heart}
            >
              ❤
            </span>
          </div>

          {/* IMAGE */}
          <img
            src={
              selectedFood.image
            }
            alt=""
            style={
              styles.detailsImage
            }
          />

          {/* PRICE */}
          <div
            style={
              styles.priceQty
            }
          >
            <span
              style={
                styles.detailsPrice
              }
            >
              {
                selectedFood.price
              }
            </span>

            <div
              style={
                styles.qtyRow
              }
            >
              <button
                style={
                  styles.qtyButton
                }
              >
                −
              </button>

              <span>1</span>

              <button
                style={
                  styles.qtyButton
                }
              >
                +
              </button>
            </div>
          </div>

          {/* DESCRIPTION */}
          <p
            style={
              styles.detailsDesc
            }
          >
            {
              selectedFood.desc
            }
          </p>

          {/* TOPPINGS */}
          <h3
            style={
              styles.toppingTitle
            }
          >
            Toppings
          </h3>

          {toppings.map(
            (topping) => {
              const isSelected =
                selectedToppings.find(
                  (item) =>
                    item.name ===
                    topping.name
                );

              return (
                <div
                  key={
                    topping.name
                  }
                  style={{
                    ...styles.toppingRow,

                    backgroundColor:
                      isSelected
                        ? "#FFF1EB"
                        : "transparent",
                  }}
                  onClick={() =>
                    toggleTopping(
                      topping
                    )
                  }
                >
                  <span>
                    {
                      topping.name
                    }
                  </span>

                  <span
                    style={{
                      color:
                        isSelected
                          ? "#F4511E"
                          : "#777",

                      fontWeight:
                        isSelected
                          ? "700"
                          : "400",
                    }}
                  >
                    $
                    {topping.price.toFixed(
                      2
                    )}{" "}
                    {isSelected
                      ? "●"
                      : "○"}
                  </span>
                </div>
              );
            }
          )}

          {/* ADD TO CART */}
          <button
            style={
              styles.cartButton
            }
            onClick={() => {
              const toppingsPrice =
                selectedToppings.reduce(
                  (
                    total,
                    item
                  ) =>
                    total +
                    item.price,
                  0
                );

              const basePrice =
                Number(
                  selectedFood.price.replace(
                    "$",
                    ""
                  )
                );

              const finalPrice =
                (
                  basePrice +
                  toppingsPrice
                ).toFixed(2);

              onAddToCart({
                name:
                  selectedFood.title,

                image:
                  selectedFood.image,

                price:
                  "$" +
                  finalPrice,

                toppings:
                  selectedToppings,

                quantity: 1,
              });

              setSelectedFood(
                null
              );

              onGoToCart();
            }}
          >
            🛍 Add to Cart
          </button>
        </div>
      )}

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
    minHeight: "100vh",
    backgroundColor: "#E8C65B",
    fontFamily:
      "Arial, sans-serif",
  },

  header: {
    padding: "20px",
    paddingTop: "40px",
  },

  backButton: {
    border: "none",
    background: "transparent",
    fontSize: "28px",
    color: "#F4511E",
    cursor: "pointer",
    marginBottom: "10px",
  },

  searchRow: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
  },

  searchInput: {
    flex: 1,
    height: "40px",
    borderRadius: "20px",
    border: "none",
    padding: "0 14px",
  },

  icon: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    backgroundColor: "#fff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  content: {
    backgroundColor: "#ECECEC",
    borderTopLeftRadius: "40px",
    borderTopRightRadius:
      "40px",
    padding: "20px",
  },

  categoryBox: {
    backgroundColor: "#F4511E",
    borderRadius: "30px",
    padding: "14px",
    display: "flex",
    justifyContent:
      "space-between",
  },

  categoryItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontSize: "12px",
    color: "#fff",
  },

  activeCircle: {
    width: "56px",
    height: "56px",
    borderRadius: "50%",
    backgroundColor: "#EFE3B2",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "24px",
    color: "#000",
  },

  circle: {
    width: "56px",
    height: "56px",
    borderRadius: "50%",
    backgroundColor: "#EFE3B2",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "24px",
    color: "#000",
  },

  sortRow: {
    marginTop: "20px",
    display: "flex",
    gap: "10px",
    fontWeight: "600",
  },

  popular: {
    color: "#F4511E",
  },

  foodCard: {
    marginTop: "20px",
  },

  foodImage: {
    width: "100%",
    borderRadius: "24px",
    cursor: "pointer",
  },

  titleRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "10px",
  },

  foodTitle: {
    margin: 0,
    fontSize: "24px",
    fontWeight: "700",
  },

  rating: {
    color: "#F4511E",
    fontWeight: "700",
    fontSize: "16px",
  },

  infoRow: {
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "flex-start",
    gap: "20px",
    marginTop: "10px",
  },

  price: {
    color: "#F4511E",
    fontWeight: "700",
    fontSize: "20px",
    minWidth: "80px",
    textAlign: "right",
  },

  desc: {
    color: "#666",
    fontSize: "14px",
    lineHeight: "24px",
    margin: 0,
    flex: 1,
  },

  line: {
    height: "1px",
    backgroundColor: "#ddd",
    marginTop: "24px",
  },

  overlay: {
    position: "fixed",
    inset: 0,
    backgroundColor: "#ECECEC",
    zIndex: 999,
    overflowY: "auto",
    padding: "20px",
  },

  detailsHeader: {
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
    marginTop: "40px",
  },

  closeButton: {
    border: "none",
    background: "transparent",
    fontSize: "28px",
    color: "#F4511E",
  },

  detailsTitle: {
    margin: 0,
  },

  detailsRating: {
    color: "#F4511E",
  },

  heart: {
    color: "#F4511E",
    fontSize: "26px",
  },

  detailsImage: {
    width: "100%",
    borderRadius: "30px",
    marginTop: "20px",
  },

  priceQty: {
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
    marginTop: "20px",
  },

  detailsPrice: {
    color: "#F4511E",
    fontSize: "34px",
    fontWeight: "700",
  },

  qtyRow: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },

  qtyButton: {
    width: "34px",
    height: "34px",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "#F4511E",
    color: "#fff",
    fontSize: "20px",
  },

  detailsDesc: {
    color: "#555",
    lineHeight: "28px",
    marginTop: "20px",
  },

  toppingTitle: {
    marginTop: "30px",
  },

  toppingRow: {
    display: "flex",
    justifyContent:
      "space-between",
    padding: "14px",
    borderBottom:
      "1px dashed #ddd",
    cursor: "pointer",
    borderRadius: "12px",
  },

  cartButton: {
    width: "100%",
    height: "60px",
    border: "none",
    borderRadius: "40px",
    backgroundColor: "#F4511E",
    color: "#fff",
    fontSize: "24px",
    fontWeight: "700",
    marginTop: "30px",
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
    marginTop: "20px",
  },
};

export default SnacksFoodPage;

