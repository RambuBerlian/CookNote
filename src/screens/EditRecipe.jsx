import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import axios from "axios";
import { useNavigation, useRoute } from "@react-navigation/native";
import { supabase } from "../libs/supabase";

export default function EditRecipe() {

  const navigation = useNavigation();
  const route = useRoute();

  const { item } = route.params;

  const [recipeName, setRecipeName] = useState(item.nama);
  const [category, setCategory] = useState(item.kategori);
  const [description, setDescription] = useState(item.deskripsi);

  const handleUpdate = async () => {

    try {

      const { error } =
        await supabase
          .from("recipes")
          .update({
            nama: recipeName,
            kategori: category,
            deskripsi: description,
            bahan: item.bahan,
            langkah: item.langkah,
            image: item.image,
          })
          .eq("id", item.id);

      if (error) throw error;

      Alert.alert(
        "Berhasil",
        "Resep berhasil diupdate"
      );

      navigation.goBack();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Edit Recipe</Text>

      <TextInput
        value={recipeName}
        onChangeText={setRecipeName}
        style={styles.input}
      />

      <TextInput
        value={category}
        onChangeText={setCategory}
        style={styles.input}
      />

      <TextInput
        value={description}
        onChangeText={setDescription}
        multiline
        style={styles.textarea}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleUpdate}
      >
        <Text style={styles.buttonText}>Update Recipe</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#F1F1F1",
    padding: 14,
    borderRadius: 12,
    marginBottom: 14,
  },

  textarea: {
    backgroundColor: "#F1F1F1",
    padding: 14,
    borderRadius: 12,
    marginBottom: 14,
    minHeight: 120,
  },

  button: {
    backgroundColor: "tomato",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },

});