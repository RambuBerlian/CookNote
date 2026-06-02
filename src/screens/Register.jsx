import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Alert } from "react-native";
import { supabase } from "../libs/supabase";

export default function Register() {

  const navigation = useNavigation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {

    if (
      name === "" ||
      email === "" ||
      password === ""
    ) {
      Alert.alert("Error", "Semua data wajib diisi");
      return;
    }

    try {

      const { data, error } =
        await supabase.auth.signUp({
          email: email,
          password: password,
        });

      if (error) throw error;

      const userId =
        data?.user?.id ||
        data?.session?.user?.id;

      // INSERT KE TABLE USERS
      const { error: insertError } =
        await supabase
          .from("users")
          .insert([
            {
              id: userId,
              name: name,
              email: email,
              created_at: new Date(),
            },
          ]);

      if (insertError) throw insertError;

      Alert.alert(
        "Berhasil",
        "Register berhasil"
      );

      navigation.navigate("Login");

    } catch (error) {

      console.log(error);

      Alert.alert(
        "Error",
        error.message
      );
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Register</Text>

      <TextInput
        placeholder="Nama"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleRegister}
      >
        <Text style={styles.buttonText}>
          REGISTER
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate("Login")}
      >
        <Text style={styles.link}>
          Sudah punya akun? Login
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#F1F1F1",
    padding: 14,
    borderRadius: 12,
    marginBottom: 14,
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

  link: {
    marginTop: 20,
    textAlign: "center",
  },

});