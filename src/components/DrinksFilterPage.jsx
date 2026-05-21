
// src/components/DrinksFilterPage.jsx

import React, {
  useState,
} from "react";

const DrinksFilterPage = ({
  onBack,
  onCart,
  onProfile,
  onApply,
}) => {
  const [selectedSort, setSelectedSort] =
    useState(5);

  const [price, setPrice] =
    useState(10);

  const [selectedTags, setSelectedTags] =
    useState([
      "Coffee",
    ]);

  const tags = [
    "Coffee",
    "Cocktail",
    "Juice",
    "Milkshake",
    "Wine",
    "Piña Colada",
    "Mojito",
    "Craft Beer",
    "Ice Tea",
  ];

  // TOGGLE TAG
  const toggleTag = (
    tag
  ) => {
    if (
      selectedTags.includes(
        tag
      )
    ) {
      setSelectedTags(
        selectedTags.filter(
          (item) =>
            item !== tag
        )
      );
    } else {
      setSelectedTags([
        ...selectedTags,
        tag,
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

        {/* TITLE */}
        <h1 style={styles.title}>
          Filter
        </h1>

        {/* ICONS */}
        <div
          style={
            styles.headerIcons
          }
        >
          {/* CART */}
          <button
            style={
              styles.circleButton
            }
            onClick={onCart}
          >
            🛒
          </button>

          {/* PROFILE */}
          <button
            style={
              styles.circleButton
            }
            onClick={onProfile}
          >
            👤
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div style={styles.content}>
        {/* CATEGORY */}
        <h2 style={styles.heading}>
          Categories
        </h2>

        <div
          style={
            styles.categoryRow
          }
        >
          {/* SNACKS */}
          <div
            style={
              styles.categoryItem
            }
          >
            <div
              style={
                styles.disabledCategoryCircle
              }
            >
              🍜
            </div>

            <span
              style={
                styles.disabledCategoryText
              }
            >
              Snacks
            </span>
          </div>

          {/* MEAL */}
          <div
            style={
              styles.categoryItem
            }
          >
            <div
              style={
                styles.disabledCategoryCircle
              }
            >
              🍴
            </div>

            <span
              style={
                styles.disabledCategoryText
              }
            >
              Meal
            </span>
          </div>

          {/* VEGAN */}
          <div
            style={
              styles.categoryItem
            }
          >
            <div
              style={
                styles.disabledCategoryCircle
              }
            >
              🥦
            </div>

            <span
              style={
                styles.disabledCategoryText
              }
            >
              Vegan
            </span>
          </div>

          {/* DESSERT */}
          <div
            style={
              styles.categoryItem
            }
          >
            <div
              style={
                styles.disabledCategoryCircle
              }
            >
              🧁
            </div>

            <span
              style={
                styles.disabledCategoryText
              }
            >
              Dessert
            </span>
          </div>

          {/* DRINKS */}
          <div
            style={
              styles.categoryItem
            }
          >
            <div
              style={
                styles.activeCategoryCircle
              }
            >
              🥤
            </div>

            <span
              style={
                styles.activeCategoryText
              }
            >
              Drinks
            </span>
          </div>
        </div>

        {/* LINE */}
        <div style={styles.line}></div>

        {/* SORT */}
        <h2 style={styles.heading}>
          Sort by
        </h2>

        <div style={styles.sortRow}>
          <span
            style={
              styles.topRated
            }
          >
            Top Rated
          </span>

          {[1, 2, 3, 4, 5].map(
            (star) => (
              <button
                key={star}
                style={
                  styles.starButton
                }
                onClick={() =>
                  setSelectedSort(
                    star
                  )
                }
              >
                <span
                  style={{
                    color:
                      star <=
                      selectedSort
                        ? "#F4511E"
                        : "#BDBDBD",

                    fontSize:
                      "24px",
                  }}
                >
                  ★
                </span>
              </button>
            )
          )}
        </div>

        {/* LINE */}
        <div style={styles.line}></div>

        {/* TAGS */}
        <p style={styles.smallTitle}>
          Categories
        </p>

        <div style={styles.tagWrap}>
          {tags.map((tag) => (
            <button
              key={tag}
              style={{
                ...styles.tagButton,

                backgroundColor:
                  selectedTags.includes(
                    tag
                  )
                    ? "#F4511E"
                    : "#F6D6CA",

                color:
                  selectedTags.includes(
                    tag
                  )
                    ? "#FFFFFF"
                    : "#F4511E",
              }}
              onClick={() =>
                toggleTag(tag)
              }
            >
              {tag}
            </button>
          ))}
        </div>

        {/* LINE */}
        <div style={styles.line}></div>

        {/* PRICE */}
        <h2 style={styles.priceTitle}>
          Price
        </h2>

        <div
          style={
            styles.sliderWrap
          }
        >
          <input
            type="range"
            min="1"
            max="100"
            value={price}
            onChange={(e) =>
              setPrice(
                e.target.value
              )
            }
            style={styles.slider}
          />
        </div>

        {/* PRICE ROW */}
        <div
          style={
            styles.priceRow
          }
        >
          <span>$1</span>
          <span>$10</span>
          <span>$50</span>
          <span>$100 &gt;</span>
        </div>

        {/* APPLY */}
        <div
          style={
            styles.applyWrap
          }
        >
          <button
            style={
              styles.applyButton
            }
            onClick={() => {
              if (onApply) {
                onApply();
              }
            }}
          >
            Apply
          </button>
        </div>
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
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    padding: "0 20px",
  },

  backButton: {
    position: "absolute",
    left: "20px",
    border: "none",
    background: "transparent",
    color: "#F4511E",
    fontSize: "28px",
    cursor: "pointer",
  },

  title: {
    color: "#FFFFFF",
    fontSize: "42px",
    fontWeight: "800",
    margin: 0,
  },

  headerIcons: {
    position: "absolute",
    right: "20px",
    display: "flex",
    gap: "10px",
  },

  circleButton: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "#FFFFFF",
    color: "#F4511E",
    fontSize: "20px",
    cursor: "pointer",
  },

  content: {
    flex: 1,
    backgroundColor: "#ECECEC",
    borderTopLeftRadius: "40px",
    borderTopRightRadius:
      "40px",
    padding: "24px",
  },

  heading: {
    color: "#3A1F1F",
    fontSize: "32px",
    fontWeight: "700",
    marginBottom: "18px",
  },

  categoryRow: {
    display: "flex",
    justifyContent:
      "space-between",
  },

  categoryItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  activeCategoryCircle: {
    width: "62px",
    height: "62px",
    borderRadius: "50%",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "28px",
  },

  activeCategoryText: {
    marginTop: "8px",
    fontSize: "13px",
    color: "#F4511E",
    fontWeight: "700",
  },

  disabledCategoryCircle: {
    width: "62px",
    height: "62px",
    borderRadius: "50%",
    backgroundColor: "#EFE3B2",
    color: "#999999",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "28px",
  },

  disabledCategoryText: {
    marginTop: "8px",
    fontSize: "13px",
    color: "#999999",
  },

  line: {
    height: "1px",
    backgroundColor: "#E6C5B7",
    marginTop: "20px",
    marginBottom: "20px",
  },

  sortRow: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },

  topRated: {
    color: "#777",
    marginRight: "10px",
  },

  starButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
  },

  smallTitle: {
    color: "#777",
    fontSize: "18px",
  },

  tagWrap: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    marginTop: "14px",
  },

  tagButton: {
    border: "none",
    padding: "10px 18px",
    borderRadius: "20px",
    fontWeight: "600",
    cursor: "pointer",
  },

  priceTitle: {
    color: "#F4511E",
    fontSize: "32px",
    fontWeight: "700",
  },

  sliderWrap: {
    marginTop: "20px",
  },

  slider: {
    width: "100%",
    accentColor: "#F4511E",
  },

  priceRow: {
    display: "flex",
    justifyContent:
      "space-between",
    marginTop: "10px",
    color: "#555",
  },

  applyWrap: {
    marginTop: "60px",
    display: "flex",
    justifyContent: "center",
  },

  applyButton: {
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    padding: "16px 70px",
    borderRadius: "40px",
    fontSize: "28px",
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

export default DrinksFilterPage;
