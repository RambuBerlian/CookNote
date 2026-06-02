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
import * as ImagePicker from "expo-image-picker";
import * as FileSystem from "expo-file-system/legacy";
import { Image } from "react-native";
import { supabase } from "../libs/supabase";
import { decode } from "base64-arraybuffer";

export default function AddRecipeForm() {

  const navigation = useNavigation();

  const [recipeName, setRecipeName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [steps, setSteps] = useState("");
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);

  const pickImage = async () => {

  const permission =
    await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {

      Alert.alert(
        "Izin Ditolak",
        "Aplikasi membutuhkan akses gallery"
      );

      return;
    }

    const result =
      await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 1,
      });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSave = async () => {

  if (
    recipeName === "" ||
    category === "" ||
    description === "" ||
    image === null
  ) {
    Alert.alert(
      "Error",
      "Semua data wajib diisi"
    );
    return;
  }

  setLoading(true);

  try {

    // Nama file unik
    const fileName =
      `recipe-${Date.now()}.jpg`;

    // Convert image ke base64
    const base64 =
      await FileSystem.readAsStringAsync(
        image,
        {
          encoding: "base64",
        }
      );

    // Upload ke Supabase Storage
    const { error: uploadError } =
      await supabase.storage
        .from("CookNote")
        .upload(
          fileName,
          decode(base64),
          {
            contentType: "image/jpeg",
          }
        );

    if (uploadError) throw uploadError;

    // Ambil public URL
    const {
      data: { publicUrl },
    } = supabase.storage
      .from("CookNote")
      .getPublicUrl(fileName);

    // Simpan ke database
    const { error } =
      await supabase
        .from("recipes")
        .insert([
          {
            nama: recipeName,
            kategori: category,
            image: publicUrl,
            deskripsi: description,
            bahan: ingredients,
            langkah: steps,
            created_at: new Date(),
          },
        ]);

    if (error) throw error;

    Alert.alert(
      "Berhasil",
      "Resep berhasil ditambahkan"
    );

    navigation.goBack();

  } catch (error) {

    console.log(error);

    Alert.alert(
      "Error",
      error.message
    );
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

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: 40,
        }}
        showsVerticalScrollIndicator={false}
      >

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
          style={styles.imageButton}
          onPress={pickImage}
        >
          <Text style={styles.buttonText}>
            Pilih Foto
          </Text>
        </TouchableOpacity>

        {/* PREVIEW FOTO */}
        {image && (
          <Image
            source={{ uri: image }}
            style={styles.preview}
          />
        )}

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
          <ActivityIndicator
            size="large"
            color="tomato"
          />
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
    marginBottom: 20,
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

  imageButton: {
    backgroundColor: "#444",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 14,
  },

  preview: {
    width: "100%",
    height: 220,
    borderRadius: 12,
    marginBottom: 20,
  },

});