import { View, Text, StyleSheet, Image } from "react-native";
import { colors } from '../../assets/theme';
import { TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function Profile() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
      </View>

      {/* Foto Profil */}
      <Image
        source={{ uri: "https://i.pravatar.cc/150?img=19" }}
        style={styles.avatar}
      />

      {/* Info User */}
      <Text style={styles.name}>Berlian Rambu</Text>
      <Text style={styles.email}>berlian@email.com</Text>

      {/* Menu */}
      <View style={styles.menu}>
        <Text style={styles.menuItem}>Edit Profile</Text>
        <Text style={styles.menuItem}>Settings</Text>
        <Text style={styles.menuItem}>Logout</Text>
      </View>

      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => navigation.navigate("AddRecipe")}
      >
        <Ionicons
          name="add"
          size={24}
          color="white"
        />
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: colors.background,
    paddingTop: 50,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },

  name: {
    fontSize: 18,
    fontWeight: "600",
  },

  email: {
    fontSize: 14,
    color: "#777",
    marginBottom: 20,
  },

  menu: {
    width: "80%",
    marginTop: 10,
  },

  menuItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },

  navbar: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    position: "absolute",
    bottom: 0,
    padding: 15,
    borderTopWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
  },

  header: {
    width: "100%",
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  backButton: {
    position: "absolute",
    left: 0,
    paddingLeft: 16,
    height: "100%",
    justifyContent: "center",
  },

  floatingButton: {
    backgroundColor: colors.primary,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: 30,
    right: 20,
    elevation: 5,
  },

});