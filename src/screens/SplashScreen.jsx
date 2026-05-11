import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function SplashScreen() {

  const navigation = useNavigation();

  useEffect(() => {

    setTimeout(() => {
      navigation.replace("Login");
    }, 2000);

  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>CookNote</Text>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    fontSize: 40,
    fontWeight: "bold",
    color: "tomato",
  },

});