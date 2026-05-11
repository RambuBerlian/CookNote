import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../../assets/theme";

export default function AddRecipeForm() {

  const navigation = useNavigation();

  const [recipeName, setRecipeName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [steps, setSteps] = useState("");

  const handleSave = () => {

    if (
      recipeName === "" ||
      category === "" ||
      description === ""
    ) {
      Alert.alert("Error", "Semua data wajib diisi");
      return;
    }

    Alert.alert(
      "Berhasil",
      "Resep berhasil ditambahkan"
    );

    navigation.goBack();
  };

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons
            name="arrow-back"
            size={24}
            color="black"
          />
        </TouchableOpacity>

        <Text style={styles.title}>
          Tambah Resep
        </Text>

      </View>

      <ScrollView style={{ padding: 16 }}>

        <TextInput
          placeholder="Nama Resep"
          value={recipeName}
          onChangeText={setRecipeName}
          style={styles.input}
        />

        <TextInput
          placeholder="Kategori"
          value={category}
          onChangeText={setCategory}
          style={styles.input}
        />

        <TextInput
          placeholder="Deskripsi"
          value={description}
          onChangeText={setDescription}
          multiline
          style={styles.textarea}
        />

        <TextInput
          placeholder="Bahan-bahan"
          value={ingredients}
          onChangeText={setIngredients}
          multiline
          style={styles.textarea}
        />

        <TextInput
          placeholder="Langkah-langkah"
          value={steps}
          onChangeText={setSteps}
          multiline
          style={styles.textarea}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleSave}
        >
          <Text style={styles.buttonText}>
            Simpan Resep
          </Text>
        </TouchableOpacity>

      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 40,
    paddingHorizontal: 16,
    marginBottom: 10,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginLeft: 10,
  },

  input: {
    backgroundColor: "#F1F1F1",
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
  },

  textarea: {
    backgroundColor: "#F1F1F1",
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    minHeight: 120,
    textAlignVertical: "top",
  },

  button: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },

});