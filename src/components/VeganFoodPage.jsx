
// src/components/VeganFoodPage.jsx

import React, {
  useState,
} from "react";

import image5 from "../assets/image5.png";
import image6 from "../assets/image6.png";

// ================= FOOD ITEMS =================

const foodItems = [
  {
    id: 1,

    title: "Mushroom Risotto",

    image: image5,

    rating: "4.8",

    price: 15,

    description:
      "Creamy mushroom risotto, cooked to perfection with arborio rice, wild mushrooms, Parmesan cheese, and white wine.",
  },

  {
    id: 2,

    title: "Broccoli Lasagna",

    image: image6,

    rating: "4.0",

    price: 12.99,

    description:
      "Tender broccoli florets, creamy ricotta cheese, savory marinara sauce, and topped with melted mozzarella.",
  },
];

// ================= TOPPINGS =================

const toppingsList = [
  {
    name: "Vegan Mayo",
    price: 2.99,
  },

  {
    name: "Sliced Tomatoes",
    price: 1.99,
  },

  {
    name: "Whole Wheat Buns",
    price: 2.0,
  },

  {
    name: "Bell Peppers",
    price: 1.25,
  },
];

// ================= MAIN COMPONENT =================

function VeganFoodPage({
  onBack,
  onAddToCart,
}) {
  const [selectedFood, setSelectedFood] =
    useState(null);

  // ================= DETAIL PAGE =================

  if (selectedFood) {
    return (
      <FoodDetailPage
        food={selectedFood}
        onBack={() =>
          setSelectedFood(null)
        }
        onAddToCart={onAddToCart}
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

        <input
          type="text"
          placeholder="Search vegan food..."
          style={styles.searchInput}
        />
      </div>

      {/* FOOD LIST */}

      <div style={styles.content}>
        {foodItems.map((food) => (
          <div
            key={food.id}
            style={styles.foodCard}
          >
            {/* IMAGE */}

            <img
              src={food.image}
              alt={food.title}
              style={styles.foodImage}
              onClick={() =>
                setSelectedFood(food)
              }
            />

            {/* TITLE */}

            <div style={styles.titleRow}>
              <div>
                <h2 style={styles.foodTitle}>
                  {food.title}
                </h2>

                <span style={styles.rating}>
                  ⭐ {food.rating}
                </span>
              </div>

              <h2 style={styles.price}>
                ${food.price}
              </h2>
            </div>

            {/* DESCRIPTION */}

            <p style={styles.desc}>
              {food.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ================= DETAIL PAGE =================

function FoodDetailPage({
  food,
  onBack,
  onAddToCart,
}) {
  const [count, setCount] =
    useState(1);

  const [
    selectedToppings,
    setSelectedToppings,
  ] = useState([]);

  // ================= TOGGLE TOPPINGS =================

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

  // ================= TOTAL =================

  const toppingsTotal =
    selectedToppings.reduce(
      (acc, item) =>
        acc + item.price,
      0
    );

  const total = (
    (food.price +
      toppingsTotal) *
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
          {food.title}
        </h1>
      </div>

      {/* BODY */}

      <div style={styles.content}>
        {/* IMAGE */}

        <img
          src={food.image}
          alt={food.title}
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
              style={styles.counterBtn}
              onClick={() =>
                count > 1 &&
                setCount(count - 1)
              }
            >
              -
            </button>

            <span style={styles.count}>
              {count}
            </span>

            <button
              style={styles.counterBtn}
              onClick={() =>
                setCount(count + 1)
              }
            >
              +
            </button>
          </div>
        </div>

        {/* DESCRIPTION */}

        <p style={styles.desc}>
          {food.description}
        </p>

        {/* TOPPINGS */}

        <h3 style={styles.sectionTitle}>
          Add Ingredients
        </h3>

        {toppingsList.map(
          (topping, index) => {
            const checked =
              selectedToppings.find(
                (item) =>
                  item.name ===
                  topping.name
              );

            return (
              <div
                key={index}
                style={
                  styles.toppingRow
                }
              >
                <span>
                  {topping.name}
                </span>

                <div
                  style={
                    styles.toppingRight
                  }
                >
                  <span>
                    $
                    {
                      topping.price
                    }
                  </span>

                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      toggleTopping(
                        topping
                      )
                    }
                  />
                </div>
              </div>
            );
          }
        )}

        {/* ADD TO CART BUTTON */}

        <button
          style={styles.cartBtn}
          onClick={() =>
            onAddToCart({
              name: food.title,

              image: food.image,

              price: total,

              quantity: count,

              toppings:
                selectedToppings,
            })
          }
        >
          Add To Cart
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
    gap: "10px",
  },

  detailHeader: {
    padding: "20px",
  },

  searchInput: {
    flex: 1,
    height: "50px",
    borderRadius: "20px",
    border: "none",
    padding: "0 15px",
    fontSize: "16px",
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

  foodTitle: {
    margin: 0,
    color: "#3A1F1F",
  },

  rating: {
    backgroundColor:
      "#F4511E",
    color: "white",
    padding: "5px 10px",
    borderRadius: "20px",
    display: "inline-block",
    marginTop: "10px",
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
  },

  toppingRight: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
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

export default VeganFoodPage;
