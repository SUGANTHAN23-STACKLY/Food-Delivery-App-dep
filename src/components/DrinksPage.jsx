
// src/components/DrinksPage.jsx

import React, {
  useState,
} from "react";

import mojitoImg from "../assets/image9.png";
import coffeeImg from "../assets/image10.png";

// ================= DRINK ITEMS =================

const drinkItems = [
  {
    id: 1,

    title: "Mojito",

    image: mojitoImg,

    rating: "5.0",

    price: 15,

    description:
      "Made with white rum, fresh mint leaves, lime juice, simple syrup, and a splash of soda water.",
  },

  {
    id: 2,

    title: "Iced Coffee",

    image: coffeeImg,

    rating: "4.0",

    price: 12.99,

    description:
      "Espresso, chilled milk, and a touch of sweetness, served over ice for a smooth.",
  },
];

// ================= BASE TEA OPTIONS =================

const ingredientsList = [
  {
    name: "Green Tea",
    price: 5.0,
  },

  {
    name: "White Tea",
    price: 10.0,
  },

  {
    name: "Black Tea",
    price: 6.1,
  },

  {
    name: "Herbal Infusion",
    price: 5.25,
  },
];

// ================= MAIN COMPONENT =================

function DrinksPage({
  onBack,
  onAddToCart,
}) {
  const [
    selectedDrink,
    setSelectedDrink,
  ] = useState(null);

  // ================= DETAIL PAGE =================

  if (selectedDrink) {
    return (
      <DrinkDetailPage
        drink={selectedDrink}
        onBack={() =>
          setSelectedDrink(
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
          Drinks
        </h1>
      </div>

      {/* CONTENT */}

      <div style={styles.content}>
        {drinkItems.map(
          (drink) => (
            <div
              key={drink.id}
              style={
                styles.foodCard
              }
            >
              {/* IMAGE */}

              <img
                src={drink.image}
                alt={drink.title}
                style={
                  styles.foodImage
                }
                onClick={() =>
                  setSelectedDrink(
                    drink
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
                    {drink.title}
                  </h2>

                  {/* RATING */}

                  <span
                    style={
                      styles.rating
                    }
                  >
                    ⭐{" "}
                    {
                      drink.rating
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
                  {drink.price}
                </h2>
              </div>

              {/* DESCRIPTION */}

              <p style={styles.desc}>
                {
                  drink.description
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

function DrinkDetailPage({
  drink,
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
    (drink.price +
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
          {drink.title}
        </h1>
      </div>

      {/* BODY */}

      <div style={styles.content}>
        {/* IMAGE */}

        <img
          src={drink.image}
          alt={drink.title}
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
          {drink.description}
        </p>

        {/* BASE TEA */}

        <h3
          style={
            styles.sectionTitle
          }
        >
          Choose your base tea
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
                drink.title,

              image:
                drink.image,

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

export default DrinksPage;
