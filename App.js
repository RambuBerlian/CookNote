import React, { useState } from "react";
import Home from "./src/screens/Home";
import Favorite from "./src/screens/Favorite";
import Profile from "./src/screens/Profile";

export default function App() {
  const [screen, setScreen] = useState("home");

  const [favorites, setFavorites] = useState([]);

  if (screen === "home") 
    return <Home setScreen={setScreen} favorites={favorites} setFavorites={setFavorites} />;

  if (screen === "favorite") 
    return <Favorite setScreen={setScreen} favorites={favorites} />;

  if (screen === "profile") 
    return <Profile setScreen={setScreen} />;
}