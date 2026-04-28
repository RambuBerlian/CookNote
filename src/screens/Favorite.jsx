import { FlatList, View, Text, StyleSheet } from "react-native";
import ItemFavorite from "../components/ItemFavorite";
import { colors } from '../../assets/theme';

export default function Favorite({ favorites }) {
  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Favorite Recipes</Text>
      </View>

      {/* LIST */}
      {favorites.length === 0 ? (
        <Text style={styles.empty}>Belum ada favorite</Text>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <ItemFavorite item={item} />}
        />
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 40,
  },

  header: {
    alignItems: "center",
    marginBottom: 10,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
  },

  empty: {
    textAlign: "center",
    marginTop: 20,
    color: "gray",
  },
});