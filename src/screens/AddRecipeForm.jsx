import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../../assets/theme";
import axios from "axios";

export default function AddRecipeForm() {

  const navigation = useNavigation();

  const [recipeName, setRecipeName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [steps, setSteps] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {

    if (
      recipeName === "" ||
      category === "" ||
      description === ""
    ) {
      Alert.alert("Error", "Semua data wajib diisi");
      return;
    }

    setLoading(true);

    try {

      await axios.post(
        "https://6a09ddd1e7e3f433d483854a.mockapi.io/recipes",
        {
          nama: recipeName,
          kategori: category,
          image: "https://picsum.photos/400/300",
          deskripsi: description,
          bahan: ingredients,
          langkah: steps,
        }
      );

      Alert.alert(
        "Berhasil",
        "Resep berhasil ditambahkan"
      );

      navigation.goBack();

    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Gagal menambahkan resep");
    }

    setLoading(false);
  };

  return (
    <View style={styles.container}>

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

      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="tomato" />
        </View>
      )}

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

  loadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },

});