
// src/components/DessertFoodPage.jsx

import React, {
  useState,
} from "react";

import brownieImg from "../assets/image7.png";
import macaronImg from "../assets/image8.png";

// ================= DESSERT ITEMS =================

const dessertItems = [
  {
    id: 1,

    title: "Chocolate Brownie",

    image: brownieImg,

    rating: "4.8",

    price: 15,

    description:
      "Premium cocoa, melted chocolate, and a hint of vanilla, creating a moist, fudgy center with a crisp, crackly top.",
  },

  {
    id: 2,

    title: "Macarons",

    image: macaronImg,

    rating: "4.6",

    price: 12.99,

    description:
      "Delicate vanilla and chocolate macarons, featuring a crisp outer shell and a smooth creamy filling.",
  },
];

// ================= INGREDIENTS =================

const ingredientsList = [
  {
    name: "Sliced Nuts",
    price: 3.99,
  },

  {
    name: "Whipped Cream",
    price: 1.0,
  },

  {
    name: "Sliced Strawberries",
    price: 4.0,
  },

  {
    name: "Lemon Zest",
    price: 1.25,
  },
];

// ================= MAIN COMPONENT =================

function DessertFoodPage({
  onBack,
  onAddToCart,
}) {
  const [
    selectedDessert,
    setSelectedDessert,
  ] = useState(null);

  // ================= DETAIL PAGE =================

  if (selectedDessert) {
    return (
      <DessertDetailPage
        dessert={
          selectedDessert
        }
        onBack={() =>
          setSelectedDessert(
            null
          )
        }
        onAddToCart={
          onAddToCart
        }
      />
    );
  }

  // ================= HOME PAGE =================

  return (
    <div style={styles.page}>
      {/* HEADER */}

      <div style={styles.header}>
        <button
          style={styles.backBtn}
          onClick={onBack}
        >
          ←
        </button>

        <h1 style={styles.heading}>
          Desserts
        </h1>
      </div>

      {/* CONTENT */}

      <div style={styles.content}>
        {dessertItems.map(
          (dessert) => (
            <div
              key={dessert.id}
              style={
                styles.foodCard
              }
            >
              {/* IMAGE */}

              <img
                src={
                  dessert.image
                }
                alt={
                  dessert.title
                }
                style={
                  styles.foodImage
                }
                onClick={() =>
                  setSelectedDessert(
                    dessert
                  )
                }
              />

              {/* TITLE ROW */}

              <div
                style={
                  styles.titleRow
                }
              >
                {/* LEFT */}

                <div
                  style={
                    styles.leftTitle
                  }
                >
                  <h2
                    style={
                      styles.foodTitle
                    }
                  >
                    {
                      dessert.title
                    }
                  </h2>

                  {/* RATING */}

                  <span
                    style={
                      styles.rating
                    }
                  >
                    ⭐{" "}
                    {
                      dessert.rating
                    }
                  </span>
                </div>

                {/* PRICE */}

                <h2
                  style={
                    styles.price
                  }
                >
                  $
                  {
                    dessert.price
                  }
                </h2>
              </div>

              {/* DESCRIPTION */}

              <p style={styles.desc}>
                {
                  dessert.description
                }
              </p>
            </div>
          )
        )}
      </div>
    </div>
  );
}

// ================= DETAIL PAGE =================

function DessertDetailPage({
  dessert,
  onBack,
  onAddToCart,
}) {
  const [count, setCount] =
    useState(1);

  const [
    selectedIngredients,
    setSelectedIngredients,
  ] = useState([]);

  // ================= TOGGLE =================

  const toggleIngredient = (
    ingredient
  ) => {
    const exists =
      selectedIngredients.find(
        (item) =>
          item.name ===
          ingredient.name
      );

    if (exists) {
      setSelectedIngredients(
        selectedIngredients.filter(
          (item) =>
            item.name !==
            ingredient.name
        )
      );
    } else {
      setSelectedIngredients([
        ...selectedIngredients,
        ingredient,
      ]);
    }
  };

  // ================= TOTAL =================

  const ingredientsTotal =
    selectedIngredients.reduce(
      (acc, item) =>
        acc + item.price,
      0
    );

  const total = (
    (dessert.price +
      ingredientsTotal) *
    count
  ).toFixed(2);

  return (
    <div style={styles.page}>
      {/* HEADER */}

      <div style={styles.detailHeader}>
        <button
          style={styles.backBtn}
          onClick={onBack}
        >
          ← Back
        </button>

        <h1 style={styles.heading}>
          {dessert.title}
        </h1>
      </div>

      {/* BODY */}

      <div style={styles.content}>
        {/* IMAGE */}

        <img
          src={dessert.image}
          alt={dessert.title}
          style={styles.bigImage}
        />

        {/* PRICE */}

        <div style={styles.priceRow}>
          <h1 style={styles.bigPrice}>
            ${total}
          </h1>

          {/* COUNTER */}

          <div style={styles.counterRow}>
            <button
              style={
                styles.counterBtn
              }
              onClick={() =>
                count > 1 &&
                setCount(
                  count - 1
                )
              }
            >
              −
            </button>

            <span style={styles.count}>
              {count}
            </span>

            <button
              style={
                styles.counterBtn
              }
              onClick={() =>
                setCount(
                  count + 1
                )
              }
            >
              +
            </button>
          </div>
        </div>

        {/* DESCRIPTION */}

        <p style={styles.desc}>
          {dessert.description}
        </p>

        {/* INGREDIENTS */}

        <h3
          style={
            styles.sectionTitle
          }
        >
          Add Ingredients
        </h3>

        {ingredientsList.map(
          (ingredient, index) => {
            const checked =
              selectedIngredients.find(
                (item) =>
                  item.name ===
                  ingredient.name
              );

            return (
              <div
                key={index}
                style={
                  styles.toppingRow
                }
                onClick={() =>
                  toggleIngredient(
                    ingredient
                  )
                }
              >
                <span>
                  {
                    ingredient.name
                  }
                </span>

                <div
                  style={
                    styles.toppingRight
                  }
                >
                  <span>
                    $
                    {
                      ingredient.price
                    }
                  </span>

                  <div
                    style={{
                      ...styles.orangeCircle,

                      backgroundColor:
                        checked
                          ? "#F4511E"
                          : "transparent",
                    }}
                  />
                </div>
              </div>
            );
          }
        )}

        {/* ADD TO CART */}

        <button
          style={styles.cartBtn}
          onClick={() =>
            onAddToCart({
              name:
                dessert.title,

              image:
                dessert.image,

              price: total,

              quantity:
                count,

              ingredients:
                selectedIngredients,
            })
          }
        >
          🛍 Add To Cart
        </button>
      </div>
    </div>
  );
}

// ================= STYLES =================

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor:
      "#E8C65B",
    fontFamily: "Arial",
  },

  header: {
    padding: "20px",
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },

  detailHeader: {
    padding: "20px",
  },

  content: {
    backgroundColor:
      "#ECECEC",
    borderTopLeftRadius:
      "35px",
    borderTopRightRadius:
      "35px",
    padding: "20px",
    minHeight: "100vh",
  },

  foodCard: {
    marginBottom: "30px",
  },

  foodImage: {
    width: "100%",
    borderRadius: "25px",
    cursor: "pointer",
  },

  bigImage: {
    width: "100%",
    borderRadius: "25px",
  },

  titleRow: {
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
    marginTop: "15px",
    flexWrap: "wrap",
  },

  leftTitle: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  foodTitle: {
    margin: 0,
    color: "#3A1F1F",
  },

  rating: {
    backgroundColor:
      "#F4511E",
    color: "white",
    padding: "4px 10px",
    borderRadius: "20px",
    fontSize: "14px",
  },

  price: {
    color: "#F4511E",
  },

  desc: {
    color: "#666",
    lineHeight: "24px",
  },

  heading: {
    color: "#3A1F1F",
    margin: 0,
  },

  backBtn: {
    border: "none",
    background: "transparent",
    fontSize: "22px",
    cursor: "pointer",
  },

  priceRow: {
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
    marginTop: "20px",
    flexWrap: "wrap",
  },

  bigPrice: {
    color: "#F4511E",
  },

  counterRow: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },

  counterBtn: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    border: "none",
    backgroundColor:
      "#F4511E",
    color: "white",
    fontSize: "20px",
    cursor: "pointer",
  },

  count: {
    fontSize: "22px",
    fontWeight: "bold",
  },

  sectionTitle: {
    marginTop: "30px",
  },

  toppingRow: {
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
    padding: "15px 0",
    borderBottom:
      "1px dashed #ccc",
    cursor: "pointer",
  },

  toppingRight: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  orangeCircle: {
    width: "14px",
    height: "14px",
    borderRadius: "50%",
    border: "2px solid #F4511E",
  },

  cartBtn: {
    width: "100%",
    height: "55px",
    borderRadius: "30px",
    border: "none",
    backgroundColor:
      "#F4511E",
    color: "white",
    fontSize: "18px",
    fontWeight: "bold",
    marginTop: "30px",
    cursor: "pointer",
  },
};

// ================= EXPORT =================

export default DessertFoodPage;
