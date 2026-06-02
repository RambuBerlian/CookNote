import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { colors } from "../../assets/theme";
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from "@react-navigation/native";

export default function ItemRecipe({ item, favorites, setFavorites }) {

  const navigation = useNavigation();

  const isFavorite = favorites.some(fav => fav.id === item.id);

  const toggleFavorite = () => {
    if (isFavorite) {
      setFavorites(favorites.filter(fav => fav.id !== item.id));
    } else {
      setFavorites([...favorites, item]);
    }
  };

  return (
    <TouchableOpacity 
      style={styles.card}
      onPress={() => navigation.navigate("DetailRecipe", { item })}
    >
      <Image
        source={
          typeof item.image === "string"
            ? { uri: item.image }
            : item.image
        }
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <Text style={styles.title}>{item.nama}</Text>
        <Text style={styles.category}>{item.kategori}</Text>

        {/* BUTTON */}
        <TouchableOpacity onPress={toggleFavorite}>
          <Ionicons
            name={isFavorite ? "heart" : "heart-outline"}
            size={24}
            color={isFavorite ? "red" : "gray"}
          />
        </TouchableOpacity>

      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 18,
    marginBottom: 18,
    marginHorizontal: 16,
    overflow: "hidden",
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