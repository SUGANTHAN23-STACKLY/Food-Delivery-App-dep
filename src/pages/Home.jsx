// src/pages/Home.jsx

import React, {
  useEffect,
  useState,
} from "react";

import YumQuickSplash from "../components/YumQuickSplash";
import FoodPage from "../components/FoodPage";
import PaymentPage from "../components/PaymentPage";
import CoffeePage from "../components/CoffeePage";

import LoginPage from "../components/LoginPage";
import SignupPage from "../components/SignupPage";
import ResetPasswordPage from "../components/ResetPasswordPage";
import FingerprintPage from "../components/FingerprintPage";

import HomeFoodPage from "../components/HomeFoodPage";

// BEST SELLER
import BestSellerSection from "../components/BestSellerSection";

// RECOMMENDATION
import RecommendationPage from "../components/RecommendationPage";

// SNACKS
import SnacksFilterPage from "../components/snacksFilterPage";
import SnacksFoodPage from "../components/SnacksFoodPage";

// MEAL
import MealFilterPage from "../components/MealFilterPage";
import MealFoodPage from "../components/MealFoodPage";

// VEGAN
import VeganFilterPage from "../components/VeganFilterPage";
import VeganFoodPage from "../components/VeganFoodPage";

// DESSERT
import DessertFilterPage from "../components/DessertFilterPage";
import DessertFoodPage from "../components/DessertFoodPage";

// DRINKS
import DrinksFilterPage from "../components/DrinksFilterPage";
import DrinksPage from "../components/DrinksPage";

// PROFILE
import ProfilePage from "../components/ProfilePage";

// ORDERS
import MyOrdersPage from "../components/MyOrdersPage";
import CancelOrderPage from "../components/CancelOrderPage";

// PROFILE DETAILS
import MyProfilePage from "../components/MyProfilePage";

import DeliveryAddressPage from "../components/DeliveryAddressPage";

import PaymentMethodsPage from "../components/PaymentMethodsPage";

import ContactUsPage from "../components/ContactUsPage";

import HelpFAQPage from "../components/HelpFAQPage";

import SettingsPage from "../components/SettingsPage";

// CART
import CartPage from "../components/CartPage";

import ConfirmOrderPage from "../components/ConfirmOrderPage";

import PaymentConfirmPage from "../components/PaymentConfirmPage";

const Home = () => {
  const [currentPage, setCurrentPage] =
    useState("splash");

  const [cartItems, setCartItems] =
    useState([]);

  // NEW LIKE STATE
  const [likedItems, setLikedItems] =
    useState([]);

  const [
    selectedPaymentMethod,
    setSelectedPaymentMethod,
  ] = useState(
    "*** *** *** 43"
  );

  const [orders, setOrders] =
    useState([]);

  const [
    selectedOrder,
    setSelectedOrder,
  ] = useState(null);

  // LOAD ORDERS
  useEffect(() => {
    const savedOrders =
      localStorage.getItem(
        "foodOrders"
      );

    if (savedOrders) {
      setOrders(
        JSON.parse(savedOrders)
      );
    }
  }, []);

  // SAVE ORDERS
  useEffect(() => {
    localStorage.setItem(
      "foodOrders",
      JSON.stringify(orders)
    );
  }, [orders]);

  // ADD ORDER
  const addOrder = (item) => {
    const newOrder = {
      ...item,
      id: Date.now(),
      status: "active",
    };

    setOrders((prev) => [
      ...prev,
      newOrder,
    ]);
  };

  // ADD TO CART
  const addToCart = (
    foodItem
  ) => {
    const now = new Date();

    const date =
      now.toLocaleDateString(
        "en-GB"
      );

    const time =
      now.toLocaleTimeString(
        [],
        {
          hour: "2-digit",
          minute: "2-digit",
        }
      );

    // CART ITEMS
    setCartItems((prev) => {
      const existing =
        prev.find(
          (item) =>
            item.title ===
            foodItem.title
        );

      if (existing) {
        return prev.map(
          (item) =>
            item.title ===
            foodItem.title
              ? {
                  ...item,
                  quantity:
                    item.quantity +
                    1,
                  date,
                  time,
                }
              : item
        );
      }

      return [
        ...prev,
        {
          ...foodItem,
          quantity: 1,
          date,
          time,
        },
      ];
    });

    // ACTIVE ORDER
    const newOrder = {
      ...foodItem,
      id: Date.now(),
      status: "active",
      quantity: 1,
      date,
      time,
    };

    setOrders((prev) => [
      ...prev,
      newOrder,
    ]);
  };

  // PLACE ORDER
  const handlePlaceOrder =
    () => {
      setCurrentPage(
        "paymentConfirm"
      );
    };

  // PAYMENT SUCCESS
  const handlePayNow = () => {
    // MOVE ACTIVE ORDERS
    // TO COMPLETED
    const updatedOrders =
      orders.map((order) =>
        order.status === "active"
          ? {
              ...order,
              status:
                "completed",
            }
          : order
      );

    setOrders(updatedOrders);

    // CLEAR CART
    setCartItems([]);

    // GO HOME
    setCurrentPage(
      "homeFood"
    );
  };

  // CANCEL ORDER
  const handleCancelClick = (
    order
  ) => {
    setSelectedOrder(order);

    setCurrentPage(
      "cancelOrder"
    );
  };

  // CANCEL SUBMIT
  const handleCancelSubmit = (
    reason
  ) => {
    const updatedOrders =
      orders.map((order) =>
        order.id ===
        selectedOrder.id
          ? {
              ...order,
              status:
                "cancelled",
              cancelReason:
                reason,
            }
          : order
      );

    setOrders(updatedOrders);

    setCurrentPage(
      "myOrders"
    );
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem(
      "isLoggedIn"
    );

    setCurrentPage("login");
  };

  return (
    <>
      {/* SPLASH */}
      {currentPage ===
        "splash" && (
        <YumQuickSplash
          onLogin={() =>
            setCurrentPage("food")
          }

          onSignup={() =>
            setCurrentPage("signup")
          }
        />
      )}

      {/* FOOD */}
      {currentPage ===
        "food" && (
        <FoodPage
          onNext={() =>
            setCurrentPage(
              "payment"
            )
          }

          onSkip={() =>
            setCurrentPage(
              "payment"
            )
          }
        />
      )}

      {/* PAYMENT */}
      {currentPage ===
        "payment" && (
        <PaymentPage
          onNext={() =>
            setCurrentPage(
              "coffee"
            )
          }

          onSkip={() =>
            setCurrentPage(
              "coffee"
            )
          }
        />
      )}

      {/* COFFEE */}
      {currentPage ===
        "coffee" && (
        <CoffeePage
          onNext={() =>
            setCurrentPage(
              "login"
            )
          }

          onSkip={() =>
            setCurrentPage(
              "login"
            )
          }
        />
      )}

      {/* LOGIN */}
      {currentPage ===
        "login" && (
        <LoginPage
          onSignup={() =>
            setCurrentPage(
              "signup"
            )
          }

          onForgotPassword={() =>
            setCurrentPage(
              "resetPassword"
            )
          }

          onFingerprint={() =>
            setCurrentPage(
              "fingerprint"
            )
          }

          onLoginSuccess={() =>
            setCurrentPage(
              "homeFood"
            )
          }
        />
      )}

      {/* SIGNUP */}
      {currentPage ===
        "signup" && (
        <SignupPage
          onLogin={() =>
            setCurrentPage(
              "login"
            )
          }
        />
      )}

      {/* RESET PASSWORD */}
      {currentPage ===
        "resetPassword" && (
        <ResetPasswordPage />
      )}

      {/* FINGERPRINT */}
      {currentPage ===
        "fingerprint" && (
        <FingerprintPage
          onSkip={() =>
            setCurrentPage(
              "homeFood"
            )
          }

          onContinue={() =>
            setCurrentPage(
              "homeFood"
            )
          }
        />
      )}

      {/* HOME FOOD PAGE */}
      {currentPage ===
        "homeFood" && (
        <HomeFoodPage
          addOrder={addOrder}
          onAddToCart={addToCart}

          // NEW
          likedItems={likedItems}
          setLikedItems={
            setLikedItems
          }

          // BEST SELLER
          onBestSeller={() =>
            setCurrentPage(
              "bestSeller"
            )
          }

          // RECOMMENDATION
          onRecommendationPage={() =>
            setCurrentPage(
              "recommendation"
            )
          }

          // PROFILE
          onProfile={() =>
            setCurrentPage(
              "profile"
            )
          }

          // CART
          onCart={() =>
            setCurrentPage(
              "cart"
            )
          }

          // FILTERS
          onFilterPage={() =>
            setCurrentPage(
              "filter"
            )
          }

          onMealFilterPage={() =>
            setCurrentPage(
              "mealFilter"
            )
          }

          onVeganFilterPage={() =>
            setCurrentPage(
              "veganFilter"
            )
          }

          onDessertFilterPage={() =>
            setCurrentPage(
              "dessertFilter"
            )
          }

          onDrinksFilterPage={() =>
            setCurrentPage(
              "drinksFilter"
            )
          }
        />
      )}

      {/* BEST SELLER PAGE */}
      {currentPage ===
        "bestSeller" && (
        <BestSellerSection
          addOrder={addOrder}
          onAddToCart={
            addToCart
          }

          onBack={() =>
            setCurrentPage(
              "homeFood"
            )
          }

          onCart={() =>
            setCurrentPage(
              "cart"
            )
          }

          // NEW
          likedItems={likedItems}
          setLikedItems={
            setLikedItems
          }
        />
      )}

      {/* RECOMMENDATION PAGE */}
      {currentPage ===
        "recommendation" && (
        <RecommendationPage
          onBack={() =>
            setCurrentPage(
              "homeFood"
            )
          }

          onCart={() =>
            setCurrentPage(
              "cart"
            )
          }

          onAddToCart={addToCart}

          // NEW
          likedItems={likedItems}
          setLikedItems={
            setLikedItems
          }
        />
      )}

      {/* SNACK FILTER */}
      {currentPage ===
        "filter" && (
        <SnacksFilterPage
          onBack={() =>
            setCurrentPage(
              "homeFood"
            )
          }

          onCart={() =>
            setCurrentPage(
              "cart"
            )
          }

          onProfile={() =>
            setCurrentPage(
              "profile"
            )
          }

          onApply={() =>
            setCurrentPage(
              "snacksFood"
            )
          }
        />
      )}

      {/* SNACKS FOOD PAGE */}
      {currentPage ===
        "snacksFood" && (
        <SnacksFoodPage
          onBack={() =>
            setCurrentPage(
              "filter"
            )
          }

          onAddToCart={
            addToCart
          }

          likedItems={likedItems}
          setLikedItems={
            setLikedItems
          }

          onGoToCart={() =>
            setCurrentPage(
              "cart"
            )
          }
        />
      )}

      {/* MEAL FILTER */}
      {currentPage ===
        "mealFilter" && (
        <MealFilterPage
          onBack={() =>
            setCurrentPage(
              "homeFood"
            )
          }

          onCart={() =>
            setCurrentPage(
              "cart"
            )
          }

          onProfile={() =>
            setCurrentPage(
              "profile"
            )
          }

          onApply={() =>
            setCurrentPage(
              "mealFood"
            )
          }
        />
      )}

      {/* MEAL FOOD PAGE */}
      {currentPage ===
        "mealFood" && (
        <MealFoodPage
          onBack={() =>
            setCurrentPage(
              "mealFilter"
            )
          }

          likedItems={likedItems}
          setLikedItems={
            setLikedItems
          }

          onAddToCart={(item) => {
            addToCart(item);

            setCurrentPage(
              "cart"
            );
          }}
        />
      )}

      {/* VEGAN FILTER */}
      {currentPage ===
        "veganFilter" && (
        <VeganFilterPage
          onBack={() =>
            setCurrentPage(
              "homeFood"
            )
          }

          onCart={() =>
            setCurrentPage(
              "cart"
            )
          }

          onProfile={() =>
            setCurrentPage(
              "profile"
            )
          }

          onApply={() =>
            setCurrentPage(
              "veganFood"
            )
          }
        />
      )}

      {/* VEGAN FOOD PAGE */}
      {currentPage ===
        "veganFood" && (
        <VeganFoodPage
          onBack={() =>
            setCurrentPage(
              "veganFilter"
            )
          }

          likedItems={likedItems}
          setLikedItems={
            setLikedItems
          }

          onAddToCart={(item) => {
            addToCart(item);

            setCurrentPage(
              "cart"
            );
          }}
        />
      )}

      {/* DESSERT FILTER */}
      {currentPage ===
        "dessertFilter" && (
        <DessertFilterPage
          onBack={() =>
            setCurrentPage(
              "homeFood"
            )
          }

          onCart={() =>
            setCurrentPage(
              "cart"
            )
          }

          onProfile={() =>
            setCurrentPage(
              "profile"
            )
          }

          onApply={() =>
            setCurrentPage(
              "dessertFood"
            )
          }
        />
      )}

      {/* DESSERT FOOD PAGE */}
      {currentPage ===
        "dessertFood" && (
        <DessertFoodPage
          onBack={() =>
            setCurrentPage(
              "dessertFilter"
            )
          }

          likedItems={likedItems}
          setLikedItems={
            setLikedItems
          }

          onAddToCart={(item) => {
            addToCart(item);

            setCurrentPage(
              "cart"
            );
          }}
        />
      )}

      {/* DRINKS FILTER */}
      {currentPage ===
        "drinksFilter" && (
        <DrinksFilterPage
          onBack={() =>
            setCurrentPage(
              "homeFood"
            )
          }

          onCart={() =>
            setCurrentPage(
              "cart"
            )
          }

          onProfile={() =>
            setCurrentPage(
              "profile"
            )
          }

          onApply={() =>
            setCurrentPage(
              "drinksFood"
            )
          }
        />
      )}

      {/* DRINKS FOOD PAGE */}
      {currentPage ===
        "drinksFood" && (
        <DrinksPage
          onBack={() =>
            setCurrentPage(
              "drinksFilter"
            )
          }

          likedItems={likedItems}
          setLikedItems={
            setLikedItems
          }

          onAddToCart={(item) => {
            addToCart(item);

            setCurrentPage(
              "cart"
            );
          }}
        />
      )}

      {/* CART */}
      {currentPage ===
        "cart" && (
        <CartPage
          cartItems={cartItems}

          setCartItems={
            setCartItems
          }

          onBack={() =>
            setCurrentPage(
              "homeFood"
            )
          }

          onCheckout={() =>
            setCurrentPage(
              "confirmOrder"
            )
          }
        />
      )}

      {/* CONFIRM ORDER */}
      {currentPage ===
        "confirmOrder" && (
        <ConfirmOrderPage
          onBack={() =>
            setCurrentPage(
              "cart"
            )
          }

          cartItems={cartItems}

          setCartItems={
            setCartItems
          }

          onPlaceOrder={
            handlePlaceOrder
          }
        />
      )}

      {/* PAYMENT CONFIRM */}
      {currentPage ===
        "paymentConfirm" && (
        <PaymentConfirmPage
          cartItems={cartItems}

          selectedPaymentMethod={
            selectedPaymentMethod
          }

          onBack={() =>
            setCurrentPage(
              "confirmOrder"
            )
          }

          onPayNow={
            handlePayNow
          }
        />
      )}

      {/* PROFILE */}
      {currentPage ===
        "profile" && (
        <ProfilePage
          onBack={() =>
            setCurrentPage(
              "homeFood"
            )
          }

          onLogout={
            handleLogout
          }

          onMyOrders={() =>
            setCurrentPage(
              "myOrders"
            )
          }

          onMyProfile={() =>
            setCurrentPage(
              "myProfile"
            )
          }

          onDeliveryAddress={() =>
            setCurrentPage(
              "deliveryAddress"
            )
          }

          onPaymentMethods={() =>
            setCurrentPage(
              "paymentMethods"
            )
          }

          onContactUs={() =>
            setCurrentPage(
              "contactUs"
            )
          }

          onHelpFAQs={() =>
            setCurrentPage(
              "helpFAQ"
            )
          }

          onSettings={() =>
            setCurrentPage(
              "settings"
            )
          }
        />
      )}

      {/* MY ORDERS */}
      {currentPage ===
        "myOrders" && (
        <MyOrdersPage
          orders={orders}

          onBack={() =>
            setCurrentPage(
              "profile"
            )
          }

          onCancelOrder={
            handleCancelClick
          }
        />
      )}

      {/* CANCEL ORDER */}
      {currentPage ===
        "cancelOrder" && (
        <CancelOrderPage
          onBack={() =>
            setCurrentPage(
              "myOrders"
            )
          }

          onSubmit={
            handleCancelSubmit
          }
        />
      )}

      {/* MY PROFILE */}
      {currentPage ===
        "myProfile" && (
        <MyProfilePage
          onBack={() =>
            setCurrentPage(
              "profile"
            )
          }
        />
      )}

      {/* DELIVERY ADDRESS */}
      {currentPage ===
        "deliveryAddress" && (
        <DeliveryAddressPage
          onBack={() =>
            setCurrentPage(
              "profile"
            )
          }
        />
      )}

      {/* PAYMENT METHODS */}
      {currentPage ===
        "paymentMethods" && (
        <PaymentMethodsPage
          onBack={() =>
            setCurrentPage(
              "profile"
            )
          }
        />
      )}

      {/* CONTACT US */}
      {currentPage ===
        "contactUs" && (
        <ContactUsPage
          onBack={() =>
            setCurrentPage(
              "helpFAQ"
            )
          }
        />
      )}

      {/* HELP FAQ */}
      {currentPage ===
        "helpFAQ" && (
        <HelpFAQPage
          onBack={() =>
            setCurrentPage(
              "profile"
            )
          }

          onContactUs={() =>
            setCurrentPage(
              "contactUs"
            )
          }
        />
      )}

      {/* SETTINGS */}
      {currentPage ===
        "settings" && (
        <SettingsPage
          onBack={() =>
            setCurrentPage(
              "profile"
            )
          }
        />
      )}
    </>
  );
};

export default Home;