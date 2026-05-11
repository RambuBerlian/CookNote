import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SearchBar from "../components/SearchBar";
import RecipeList from "../components/RecipeList";
import { colors } from "../../assets/theme";

export default function Search({ favorites, setFavorites }) {

  const [searchPhrase, setSearchPhrase] = useState("");

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <SearchBar
          searchPhrase={searchPhrase}
          setSearchPhrase={setSearchPhrase}
        />
      </View>

      <RecipeList
        search={searchPhrase}
        category="All"
        favorites={favorites}
        setFavorites={setFavorites}
      />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    padding: 16,
  },

});