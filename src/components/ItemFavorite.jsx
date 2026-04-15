import { View, Text, Image, StyleSheet } from "react-native";
import { colors } from "../../assets/theme";

export default function ItemFavorite({ item }) {
  return (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.title}>{item.nama}</Text>
        <Text style={styles.category}>{item.kategori}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 18,
    marginBottom: 18,
    marginHorizontal: 16,
    overflow: "hidden", // 🔥 penting biar gambar ikut rounded
    elevation: 3,
  },

  image: {
    width: "100%",
    height: 170,
  },

  content: {
    padding: 12,
  },

  title: {
    fontSize: 17,
    fontWeight: "600",
    color: "#222",
  },

  category: {
    fontSize: 13,
    color: "#888",
    marginTop: 2,
  },
});