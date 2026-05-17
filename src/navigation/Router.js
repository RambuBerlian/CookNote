import React, { useState } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator, TransitionPresets } from "@react-navigation/stack";
import { Ionicons } from "@expo/vector-icons";
import DetailRecipe from "../screens/DetailRecipe";
import Home from "../screens/Home";
import Favorite from "../screens/Favorite";
import Profile from "../screens/Profile";
import Search from "../screens/Search";
import AddRecipeForm from "../screens/AddRecipeForm";
import SplashScreen from "../screens/SplashScreen";
import Login from "../screens/Login";
import Register from "../screens/Register";
import EditRecipe from "../screens/EditRecipe";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function MainTab({ favorites, setFavorites }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "tomato",
        tabBarInactiveTintColor: "gray",
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === "Home") iconName = "home";
          else if (route.name === "Favorite") iconName = "heart";
          else if (route.name === "Profile") iconName = "person";

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home">
        {(props) => (
          <Home {...props} favorites={favorites} setFavorites={setFavorites} />
        )}
      </Tab.Screen>

      <Tab.Screen name="Favorite">
        {(props) => (
          <Favorite {...props} favorites={favorites} />
        )}
      </Tab.Screen>

      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
}

export default function Router() {
  const [favorites, setFavorites] = useState([]);

  return (
    <Stack.Navigator initialRouteName="SplashScreen">
      <Stack.Screen name="Main" options={{ headerShown: false }}>
        {(props) => (
          <MainTab
            {...props}
            favorites={favorites}
            setFavorites={setFavorites}
          />
        )}
      </Stack.Screen>

      <Stack.Screen 
        name="DetailRecipe" 
        component={DetailRecipe}
        options={{
          headerShown: false,
          ...TransitionPresets.SlideFromRightIOS,
        }}
      />

      <Stack.Screen
        name="SplashScreen"
        component={SplashScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Login"
        component={Login}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Register"
        component={Register}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="SearchPage"
        options={{ headerShown: false }}
      >
        {(props) => (
          <Search
            {...props}
            favorites={favorites}
            setFavorites={setFavorites}
          />
        )}
      </Stack.Screen>

      <Stack.Screen
        name="AddRecipe"
        component={AddRecipeForm}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="EditRecipe"
        component={EditRecipe}
        options={{ headerShown: false }}
      />

    </Stack.Navigator>
  );
}