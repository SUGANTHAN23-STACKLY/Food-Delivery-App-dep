
// src/components/MyProfilePage.jsx

import React, {
  useEffect,
  useState,
} from "react";

const MyProfilePage = ({
  onBack,
}) => {
  // STATES
  const [fullName, setFullName] =
    useState("");

  const [dob, setDob] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [mobile, setMobile] =
    useState("");

  const [profileImage, setProfileImage] =
    useState(
      "https://i.pravatar.cc/300"
    );

  const [isUpdated, setIsUpdated] =
    useState(false);

  // LOAD SAVED DATA
  useEffect(() => {
    const savedProfile =
      localStorage.getItem(
        "userProfile"
      );

    if (savedProfile) {
      const profile =
        JSON.parse(savedProfile);

      setFullName(
        profile.fullName || ""
      );

      setDob(profile.dob || "");

      setEmail(
        profile.email || ""
      );

      setMobile(
        profile.mobile || ""
      );

      setProfileImage(
        profile.profileImage ||
          "https://i.pravatar.cc/300"
      );

      setIsUpdated(true);
    }
  }, []);

  // IMAGE UPLOAD
  const handleImageUpload = (
    e
  ) => {
    const file =
      e.target.files[0];

    if (file) {
      const reader =
        new FileReader();

      reader.onloadend = () => {
        setProfileImage(
          reader.result
        );

        setIsUpdated(false);
      };

      reader.readAsDataURL(file);
    }
  };

  // SAVE PROFILE
  const handleSave = () => {
    const profileData = {
      fullName,
      dob,
      email,
      mobile,
      profileImage,
    };

    localStorage.setItem(
      "userProfile",
      JSON.stringify(profileData)
    );

    setIsUpdated(true);

    alert(
      "Profile Updated Successfully"
    );
  };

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
          My Profile
        </h1>
      </div>

      {/* MAIN CARD */}
      <div style={styles.card}>
        {/* PROFILE IMAGE */}
        <div style={styles.profileWrapper}>
          <img
            src={profileImage}
            alt="Profile"
            style={styles.profileImage}
          />

          {/* CAMERA */}
          <label
            style={styles.cameraIcon}
          >
            📷

            <input
              type="file"
              accept="image/*"
              style={{
                display: "none",
              }}
              onChange={
                handleImageUpload
              }
            />
          </label>
        </div>

        {/* FULL NAME */}
        <div style={styles.inputGroup}>
          <label style={styles.label}>
            Full Name
          </label>

          <input
            type="text"
            value={fullName}
            onChange={(e) => {
              setFullName(
                e.target.value
              );

              setIsUpdated(false);
            }}
            placeholder="Enter Full Name"
            style={styles.input}
          />
        </div>

        {/* DOB */}
        <div style={styles.inputGroup}>
          <label style={styles.label}>
            Date Of Birth
          </label>

          <input
            type="date"
            value={dob}
            onChange={(e) => {
              setDob(
                e.target.value
              );

              setIsUpdated(false);
            }}
            style={styles.input}
          />
        </div>

        {/* EMAIL */}
        <div style={styles.inputGroup}>
          <label style={styles.label}>
            Email
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(
                e.target.value
              );

              setIsUpdated(false);
            }}
            placeholder="Enter Email"
            style={styles.input}
          />
        </div>

        {/* MOBILE */}
        <div style={styles.inputGroup}>
          <label style={styles.label}>
            Mobile Number
          </label>

          <input
            type="tel"
            value={mobile}
            onChange={(e) => {
              setMobile(
                e.target.value
              );

              setIsUpdated(false);
            }}
            placeholder="Enter Mobile Number"
            style={styles.input}
          />
        </div>

        {/* BUTTON */}
        <button
          style={{
            ...styles.updateButton,
            ...(isUpdated && {
              backgroundColor:
                "green",
            }),
          }}
          onClick={handleSave}
        >
          {isUpdated
            ? "Updated"
            : "Save Profile"}
        </button>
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
  // PAGE
  page: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#E8C65B",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    fontFamily:
      "Arial, sans-serif",
  },

  // HEADER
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
    fontSize: "32px",
    color: "#F4511E",
    cursor: "pointer",
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize:
      "clamp(30px, 8vw, 42px)",
    fontWeight: "800",
    margin: 0,
  },

  // CARD
  card: {
    flex: 1,
    backgroundColor: "#ECECEC",
    borderTopLeftRadius: "40px",
    borderTopRightRadius:
      "40px",
    padding: "30px 24px",
    boxSizing: "border-box",
  },

  // PROFILE IMAGE
  profileWrapper: {
    width: "130px",
    height: "130px",
    margin: "0 auto",
    position: "relative",
    marginBottom: "30px",
  },

  profileImage: {
    width: "100%",
    height: "100%",
    borderRadius: "24px",
    objectFit: "cover",
  },

  cameraIcon: {
    position: "absolute",
    bottom: "-5px",
    right: "-5px",
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    backgroundColor: "#F4511E",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#FFFFFF",
    fontSize: "18px",
    cursor: "pointer",
  },

  // INPUT GROUP
  inputGroup: {
    marginBottom: "22px",
  },

  label: {
    display: "block",
    marginBottom: "10px",
    color: "#3A1F1F",
    fontSize: "17px",
    fontWeight: "700",
  },

  input: {
    width: "100%",
    padding: "16px",
    borderRadius: "18px",
    border: "none",
    outline: "none",
    backgroundColor: "#E8DDA8",
    color: "#3A1F1F",
    fontSize: "16px",
    boxSizing: "border-box",
  },

  // BUTTON
  updateButton: {
    width: "100%",
    marginTop: "20px",
    padding: "16px",
    borderRadius: "50px",
    border: "none",
    backgroundColor: "#F4511E",
    color: "#FFFFFF",
    fontSize: "22px",
    fontWeight: "700",
    cursor: "pointer",
  },

  // NAV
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

export default MyProfilePage;
