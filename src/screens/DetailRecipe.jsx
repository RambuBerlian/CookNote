import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../assets/theme";

export default function DetailRecipe() {
  const route = useRoute();
  const navigation = useNavigation();

  const { item } = route.params;

  return (
    <View style={styles.container}>
      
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