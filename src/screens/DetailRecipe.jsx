import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../assets/theme";
import { Animated } from "react-native";
import React, { useRef, useEffect } from "react";

export default function DetailRecipe() {

  const route = useRoute();
  const navigation = useNavigation();
  const { item } = route.params;

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(50)).current;

   useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.ScrollView
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [{ translateY: translateY }]
        }
      ]}
      showsVerticalScrollIndicator={false}
    >
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Detail Resep</Text>
      </View>

      {/* IMAGE */}
      <Image source={item.image} style={styles.image} />

      {/* CONTENT */}
      <View style={styles.content}>
        <Text style={styles.title}>{item.nama}</Text>
        <Text style={styles.category}>{item.kategori}</Text>

        <Text style={styles.desc}>{item.deskripsi}</Text>

        <Text style={styles.sectionTitle}>Bahan:</Text>
        <Text style={styles.desc}>{item.bahan}</Text>

        <Text style={styles.sectionTitle}>Langkah:</Text>
        <Text style={styles.desc}>{item.langkah}</Text>
      </View>

    </Animated.ScrollView>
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

  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 10,
  },

  image: {
    width: "100%",
    height: 220,
  },

  content: {
    padding: 16,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
  },

  category: {
    fontSize: 14,
    color: "gray",
    marginBottom: 10,
  },

  desc: {
    fontSize: 14,
    lineHeight: 20,
  },

  sectionTitle: {
  fontSize: 16,
  fontWeight: "bold",
  marginTop: 10,
},
});