import React from "react";
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../assets/theme";
import { useNavigation } from "@react-navigation/native";

export default function SearchBar({
  searchPhrase,
  setSearchPhrase,
}) {

  const navigation = useNavigation();

  return (
    <View style={styles.container}>

      {/* BACK */}
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Ionicons
          name="arrow-back"
          size={24}
          color="black"
        />
      </TouchableOpacity>

      {/* SEARCH */}
      <View style={styles.bar}>

        <Ionicons
          name="search"
          size={20}
          color="gray"
        />

        <TextInput
          placeholder="Cari resep..."
          value={searchPhrase}
          onChangeText={setSearchPhrase}
          style={styles.input}
        />

        {searchPhrase !== "" && (
          <TouchableOpacity
            onPress={() => setSearchPhrase("")}
          >
            <Ionicons
              name="close"
              size={20}
              color="black"
            />
          </TouchableOpacity>
        )}

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  bar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F1F1",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },

  input: {
    flex: 1,
    marginLeft: 8,
  },

});