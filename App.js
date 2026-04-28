import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import Router from "./src/navigation/Router";

export default function App() {
  const [favorites, setFavorites] = useState([]);

  return (
    <NavigationContainer>
      <Router />
    </NavigationContainer>
  );
}