import { FlatList, View, Text, StyleSheet } from "react-native";
import ItemFavorite from "../components/ItemFavorite";
import { colors } from '../../assets/theme';
import { TouchableOpacity } from "react-native";
import { Ionicons } from '@expo/vector-icons';

export default function Favorite({ setScreen, favorites }) {
  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <TouchableOpacity onPress={() => setScreen("home")}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>

        <Text style={styles.title}>Favorite Recipes</Text>
      </View>

      {/* List Favorite */}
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

  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },

  empty: {
    textAlign: "center",
    marginTop: 20,
    color: "gray"
  },

  navbar: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 15,
    borderTopWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
  },

  header: {
  flexDirection: "row",
  alignItems: "center",
  paddingHorizontal: 16,
  paddingTop: 40,
  marginBottom: 10,
},

title: {
  fontSize: 20,
  fontWeight: "bold",
  marginLeft: 10,
},

});