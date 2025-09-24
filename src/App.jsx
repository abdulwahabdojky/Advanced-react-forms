import { useState } from "react";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import SignupForm from "./components/SignupForm";
import ProfileForm from "./components/ProfileForm";
import "./styles/form.css";

function App() {
  const [activeTab, setActiveTab] = useState("login");
  const [showProfile, setShowProfile] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  const showPopup = (msg) => {
    setPopupMessage(msg);
    setTimeout(() => setPopupMessage(""), 3000);
  };

  const handleRegister = () => {
    setShowProfile(true);
    setActiveTab("profile");
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        gap: "2rem",
      }}
    >
      <div className="tabs">
        <button className="tab-button" onClick={() => setActiveTab("login")}>Login</button>
        <button className="tab-button" onClick={() => setActiveTab("register")}>Register</button>
        <button className="tab-button" onClick={() => setActiveTab("signup")}>Signup</button>
        {showProfile && <button className="tab-button" onClick={() => setActiveTab("profile")}>Profile</button>}
      </div>

      {popupMessage && <div className="success-popup">{popupMessage}</div>}

      {activeTab === "login" && <LoginForm showPopup={showPopup} />}
      {activeTab === "register" && <RegisterForm showPopup={showPopup} onRegister={handleRegister} />}
      {activeTab === "signup" && <SignupForm showPopup={showPopup} />}
      {activeTab === "profile" && showProfile && <ProfileForm showPopup={showPopup} />}
    </div>
  );
}

export default App;
