
// src/components/HomeFoodPage.jsx

import React from "react";

// TOP ICONS
import shoppingButton from "../assets/shoppingbutton.png";
import notificationButton from "../assets/notificationbutton.png";
import profileButton from "../assets/profilebutton.png";

// OFFER IMAGE
import offerPic from "../assets/offerpic.png";

// RECOMMEND IMAGES
import recommend1 from "../assets/recommend 1.png";
import recommend2 from "../assets/recommend2.png";

// BEST SELLER IMAGE
import image6 from "../assets/image6.png";

// BOTTOM NAVIGATION
import BottomNavigation from "./BottomNavigation";

const HomeFoodPage = ({
  onProfile,
  onCart,
  addOrder,
  onAddToCart,

  // BEST SELLER PAGE
  onBestSeller,

  // RECOMMEND PAGE
  onRecommendationPage,

  // FILTER PAGES
  onFilterPage,
  onMealFilterPage,
  onVeganFilterPage,
  onDessertFilterPage,
  onDrinksFilterPage,
}) => {
  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        {/* SEARCH ROW */}
        <div style={styles.searchRow}>
          {/* SEARCH */}
          <input
            type="text"
            placeholder="Search"
            style={styles.searchInput}
            onChange={(e) => {
              const value =
                e.target.value;

              // MEAL PAGE
              if (
                value
                  .toLowerCase()
                  .includes("meal")
              ) {
                onMealFilterPage();
              }

              // SNACK PAGE
              if (
                value
                  .toLowerCase()
                  .includes(
                    "snack"
                  )
              ) {
                onFilterPage();
              }

              // VEGAN PAGE
              if (
                value
                  .toLowerCase()
                  .includes(
                    "vegan"
                  )
              ) {
                onVeganFilterPage();
              }

              // DESSERT PAGE
              if (
                value
                  .toLowerCase()
                  .includes(
                    "dessert"
                  )
              ) {
                onDessertFilterPage();
              }

              // DRINKS PAGE
              if (
                value
                  .toLowerCase()
                  .includes(
                    "drink"
                  )
              ) {
                onDrinksFilterPage();
              }

              if (
                value
                  .toLowerCase()
                  .includes(
                    "drinks"
                  )
              ) {
                onDrinksFilterPage();
              }
            }}
          />

          {/* CART */}
          <div
            style={
              styles.iconContainer
            }
            onClick={onCart}
          >
            <img
              src={shoppingButton}
              alt="shopping"
              style={styles.topIcon}
            />
          </div>

          {/* NOTIFICATION */}
          <div
            style={
              styles.iconContainer
            }
          >
            <img
              src={
                notificationButton
              }
              alt="notification"
              style={styles.topIcon}
            />
          </div>

          {/* PROFILE */}
          <div
            style={
              styles.iconContainer
            }
            onClick={onProfile}
          >
            <img
              src={profileButton}
              alt="profile"
              style={styles.topIcon}
            />
          </div>
        </div>

        {/* GREETING */}
        <h1 style={styles.greeting}>
          Good Morning
        </h1>

        <p style={styles.subGreeting}>
          Rise And Shine! It's
          Breakfast Time
        </p>
      </div>

      {/* CONTENT */}
      <div style={styles.content}>
        {/* CATEGORY */}
        <div style={styles.categoryRow}>
          {/* SNACKS */}
          <div
            style={
              styles.categoryItem
            }
            onClick={
              onFilterPage
            }
          >
            <div
              style={
                styles.categoryCircle
              }
            >
              🍜
            </div>

            <span
              style={
                styles.categoryText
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
            onClick={
              onMealFilterPage
            }
          >
            <div
              style={
                styles.categoryCircle
              }
            >
              🍴
            </div>

            <span
              style={
                styles.categoryText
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
            onClick={
              onVeganFilterPage
            }
          >
            <div
              style={
                styles.categoryCircle
              }
            >
              🥦
            </div>

            <span
              style={
                styles.categoryText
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
            onClick={
              onDessertFilterPage
            }
          >
            <div
              style={
                styles.categoryCircle
              }
            >
              🧁
            </div>

            <span
              style={
                styles.categoryText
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
            onClick={
              onDrinksFilterPage
            }
          >
            <div
              style={
                styles.categoryCircle
              }
            >
              🥤
            </div>

            <span
              style={
                styles.categoryText
              }
            >
              Drinks
            </span>
          </div>
        </div>

        {/* LINE */}
        <div style={styles.line}></div>

        {/* BEST SELLER */}
        <div
          style={
            styles.bestSellerSection
          }
        >
          {/* HEADER */}
          <div
            style={
              styles.bestSellerHeader
            }
          >
            <h2
              style={
                styles.bestSellerHeading
              }
            >
              Best Seller
            </h2>

            <div
              style={
                styles.viewAllRow
              }
              onClick={() => {
                if (
                  onBestSeller
                ) {
                  onBestSeller();
                }
              }}
            >
              <span
                style={
                  styles.viewAllText
                }
              >
                View All
              </span>

              <span
                style={
                  styles.arrowIcon
                }
              >
                ›
              </span>
            </div>
          </div>

          {/* FOOD ROW */}
          <div
            style={
              styles.bestSellerRow
            }
          >
            {/* CARD 1 */}
            <div
              style={
                styles.bestFoodCard
              }
              onClick={() => {
                if (
                  onBestSeller
                ) {
                  onBestSeller();
                }
              }}
            >
              <img
                src={recommend1}
                alt="food"
                style={
                  styles.bestFoodImage
                }
              />

              <div
                style={
                  styles.priceTag
                }
              >
                $103.0
              </div>
            </div>

            {/* CARD 2 */}
            <div
              style={
                styles.bestFoodCard
              }
              onClick={() => {
                if (
                  onBestSeller
                ) {
                  onBestSeller();
                }
              }}
            >
              <img
                src={recommend2}
                alt="food"
                style={
                  styles.bestFoodImage
                }
              />

              <div
                style={
                  styles.priceTag
                }
              >
                $50.0
              </div>
            </div>

            {/* CARD 3 */}
            <div
              style={
                styles.bestFoodCard
              }
              onClick={() => {
                if (
                  onBestSeller
                ) {
                  onBestSeller();
                }
              }}
            >
              <img
                src={recommend1}
                alt="food"
                style={
                  styles.bestFoodImage
                }
              />

              <div
                style={
                  styles.priceTag
                }
              >
                $12.99
              </div>
            </div>

            {/* CARD 4 */}
            <div
              style={
                styles.bestFoodCard
              }
              onClick={() => {
                if (
                  onBestSeller
                ) {
                  onBestSeller();
                }
              }}
            >
              <img
                src={image6}
                alt="food"
                style={
                  styles.bestFoodImage
                }
              />

              <div
                style={
                  styles.priceTag
                }
              >
                $8.20
              </div>
            </div>
          </div>
        </div>

        {/* OFFER */}
        <div style={styles.offerBanner}>
          <div style={styles.offerLeft}>
            <p style={styles.offerText}>
              Experience our
              <br />
              delicious new dish
            </p>

            <h2
              style={
                styles.offerDiscount
              }
            >
              30% OFF
            </h2>
          </div>

          <img
            src={offerPic}
            alt="offer"
            style={styles.offerImage}
          />
        </div>

        {/* RECOMMEND */}
        <h2
          style={{
            ...styles.sectionTitle,
            marginTop: "24px",
          }}
        >
          Recommend
        </h2>

        <div style={styles.recommendRow}>
          {/* CARD 1 */}
          <div style={styles.recommendCard}>
            <img
              src={recommend1}
              alt="recommend"
              style={
                styles.recommendImage
              }
              onClick={() => {
                if (
                  onRecommendationPage
                ) {
                  onRecommendationPage();
                }
              }}
            />
          </div>

          {/* CARD 2 */}
          <div style={styles.recommendCard}>
            <img
              src={recommend2}
              alt="recommend"
              style={
                styles.recommendImage
              }
              onClick={() => {
                if (
                  onRecommendationPage
                ) {
                  onRecommendationPage();
                }
              }}
            />
          </div>
        </div>
      </div>

      {/* CUSTOM BOTTOM NAVIGATION */}
      <BottomNavigation
        onHome={() =>
          console.log("Home")
        }

        onBestSeller={() => {
          if (onBestSeller) {
            onBestSeller();
          }
        }}

        onFavorite={() =>
          console.log("Favorite")
        }

        onOrders={() =>
          console.log("Orders")
        }

        onSupport={() =>
          console.log("Support")
        }
      />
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
    padding: "20px",
    paddingTop: "50px",
  },

  searchRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  searchInput: {
    flex: 1,
    height: "44px",
    borderRadius: "30px",
    border: "none",
    padding: "0 16px",
    outline: "none",
    backgroundColor: "#FFFFFF",
    fontSize: "15px",
  },

  iconContainer: {
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    backgroundColor: "#FFFFFF",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
  },

  topIcon: {
    width: "22px",
    height: "22px",
    objectFit: "contain",
  },

  greeting: {
    marginTop: "16px",
    marginBottom: "6px",
    color: "#FFFFFF",
    fontSize: "36px",
    fontWeight: "800",
  },

  subGreeting: {
    color: "#F4511E",
    fontWeight: "600",
    margin: 0,
  },

  content: {
    flex: 1,
    backgroundColor: "#ECECEC",
    borderTopLeftRadius: "40px",
    borderTopRightRadius:
      "40px",
    padding: "20px",
    paddingBottom: "120px",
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
    cursor: "pointer",
  },

  categoryCircle: {
    width: "58px",
    height: "58px",
    borderRadius: "50%",
    backgroundColor: "#EFE3B2",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "26px",
  },

  categoryText: {
    marginTop: "8px",
    fontSize: "13px",
  },

  line: {
    height: "1px",
    backgroundColor: "#E3B3A3",
    marginTop: "16px",
  },

  bestSellerSection: {
    marginTop: "20px",
  },

  bestSellerHeader: {
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
  },

  bestSellerHeading: {
    margin: 0,
    color: "#3A1F1F",
    fontSize: "18px",
    fontWeight: "700",
  },

  viewAllRow: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    cursor: "pointer",
  },

  viewAllText: {
    color: "#F4511E",
    fontSize: "14px",
    fontWeight: "600",
  },

  arrowIcon: {
    color: "#F4511E",
    fontSize: "18px",
    fontWeight: "700",
  },

  bestSellerRow: {
    display: "flex",
    gap: "12px",
    overflowX: "auto",
    marginTop: "16px",
    paddingBottom: "4px",
  },

  bestFoodCard: {
    minWidth: "72px",
    height: "105px",
    borderRadius: "22px",
    overflow: "hidden",
    position: "relative",
    cursor: "pointer",
  },

  bestFoodImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  priceTag: {
    position: "absolute",
    bottom: "8px",
    right: "0px",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    padding: "4px 10px",
    borderTopLeftRadius: "12px",
    borderBottomLeftRadius:
      "12px",
    fontSize: "12px",
    fontWeight: "700",
  },

  sectionTitle: {
    margin: 0,
    color: "#3A1F1F",
    fontSize: "30px",
    fontWeight: "800",
  },

  offerBanner: {
    marginTop: "24px",
    backgroundColor: "#F4511E",
    borderRadius: "24px",
    overflow: "hidden",
    display: "flex",
    height: "150px",
  },

  offerLeft: {
    flex: 1,
    padding: "18px",
    color: "#FFFFFF",
  },

  offerText: {
    margin: 0,
  },

  offerDiscount: {
    marginTop: "12px",
    fontSize: "40px",
    fontWeight: "800",
  },

  offerImage: {
    width: "48%",
    height: "100%",
    objectFit: "cover",
  },

  recommendRow: {
    marginTop: "16px",
    display: "flex",
    gap: "14px",
  },

  recommendCard: {
    flex: 1,
    height: "140px",
    borderRadius: "22px",
    overflow: "hidden",
  },

  recommendImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    cursor: "pointer",
  },
};

export default HomeFoodPage;
