import { Animated } from 'react-native';
import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../assets/theme';
import RecipeList from '../components/RecipeList';
import { TouchableOpacity } from 'react-native';
import { FlatList } from 'react-native';
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

// Komponen utama aplikasi CookNote
export default function Home({ setScreen, favorites, setFavorites }) {

  const navigation = useNavigation();

  const scrollY = useRef(new Animated.Value(0)).current;

  const diffClampY = Animated.diffClamp(scrollY, 0, 80);

  const headerY = diffClampY.interpolate({
    inputRange: [0, 80],
    outputRange: [0, -80],
  });

  // State untuk menyimpan input pencarian dari user
  const [search, setSearch] = useState('');
  // State untuk menyimpan kategori yang dipilih
  const [selectedCategory, setSelectedCategory] = useState('All');

  return (
    <SafeAreaView style={styles.container}>
      
      {/* Mengatur tampilan status bar */}
      <StatusBar barStyle="dark-content" />

      {/* Header aplikasi */}
      <Animated.View style={[styles.header, { transform: [{ translateY: headerY }] }]}>
        <Text style={styles.title}>CookNote</Text>

         <TouchableOpacity
            onPress={() => navigation.navigate("SearchPage")}
          >
            <Ionicons
              name="search"
              size={24}
              color="black"
            />
          </TouchableOpacity>
      </Animated.View>


      <Animated.ScrollView
        showsVerticalScrollIndicator={true}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        contentContainerStyle={{ paddingTop: 80 }}
      >

      {/* Input pencarian resep */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Cari resep..."
          value={search} // menampilkan nilai search
          onChangeText={setSearch} // mengupdate state saat user mengetik
          style={styles.searchInput}
        />
      </View>

      {/* Kategori resep (horizontal scroll) */}
      <View style={styles.categoryWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
  
          {/* All */}
          <TouchableOpacity onPress={() => setSelectedCategory('All')}>
            <View style={[
              styles.category,
              selectedCategory === 'All' && styles.active
            ]}>
              <Text style={[
                styles.categoryText,
                selectedCategory === 'All' && styles.activeText
              ]}>
                All
              </Text>
            </View>
          </TouchableOpacity>

          {/* Makanan */}
          <TouchableOpacity onPress={() => setSelectedCategory('Makanan')}>
            <View style={[
              styles.category,
              selectedCategory === 'Makanan' && styles.active
            ]}>
              <Text style={[
                styles.categoryText,
                selectedCategory === 'Makanan' && styles.activeText
              ]}>
                Makanan
              </Text>
            </View>
          </TouchableOpacity>

          {/* Minuman */}
          <TouchableOpacity onPress={() => setSelectedCategory('Minuman')}>
            <View style={[
              styles.category,
              selectedCategory === 'Minuman' && styles.active
            ]}>
              <Text style={[
                styles.categoryText,
                selectedCategory === 'Minuman' && styles.activeText
              ]}>
                Minuman
              </Text>
            </View>
          </TouchableOpacity>

          {/* Dessert */}
          <TouchableOpacity onPress={() => setSelectedCategory('Dessert')}>
            <View style={[
              styles.category,
              selectedCategory === 'Dessert' && styles.active
            ]}>
              <Text style={[
                styles.categoryText,
                selectedCategory === 'Dessert' && styles.activeText
              ]}>
                Dessert
              </Text>
            </View>
          </TouchableOpacity>

          {/* Snack */}
          <TouchableOpacity onPress={() => setSelectedCategory('Snack')}>
            <View style={[
              styles.category,
              selectedCategory === 'Snack' && styles.active
            ]}>
              <Text style={[
                styles.categoryText,
                selectedCategory === 'Snack' && styles.activeText
              ]}>
                Snack
              </Text>
            </View>
          </TouchableOpacity>

        </ScrollView>
      </View>

      {/* Menampilkan daftar resep dan mengirim data search sebagai props */}
      <RecipeList 
        search={search} 
        category={selectedCategory}
        favorites={favorites}
        setFavorites={setFavorites}
      />

    </Animated.ScrollView>

    </SafeAreaView>
  );
}


const styles = StyleSheet.create({

  // Container utama aplikasi
  // Mengatur agar tampilan memenuhi layar dan memberi warna background
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // Header aplikasi (judul CookNote)
  // Memberikan jarak agar tidak terlalu mepet ke pinggir
  header: {
    height: 80,
    paddingTop: 20,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    elevation: 5,
    backgroundColor: colors.background,
  },

  // Style untuk teks judul
  // Membuat teks besar, tebal, dan berwarna pink
  title: {
  fontSize: 26,
  fontWeight: 'bold',
  color: colors.primary,
},

  // Container untuk search bar
  // Memberikan jarak kiri kanan dan sedikit jarak dari atas
  searchContainer: {
    paddingHorizontal: 20,
    marginTop: 5,
  },

  // Style input pencarian
  // Dibuat dengan background abu muda dan sudut melengkung
  searchInput: {
    backgroundColor: '#F1F1F1',
    padding: 12,
    borderRadius: 12,
    fontSize: 14,
  },

  // Pembungkus kategori
  // Memberikan jarak atas bawah dan sedikit ke kiri
  categoryWrapper: {
    paddingVertical: 10,
    paddingLeft: 14,
  },

  // Style setiap item kategori (chip)
  // Dibuat kecil, bulat, dan berwarna abu muda
  category: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#F1F1F1',
    borderRadius: 20,
    marginRight: 8,
  },

  // Style kategori yang sedang aktif
  // Mengubah background menjadi warna utama (pink)
  active: {
    backgroundColor: colors.primary,
  },

  // Style teks kategori biasa
  // Menggunakan warna abu agar tidak terlalu mencolok
  categoryText: {
    fontSize: 13,
    color: '#555',
  },

  // Style teks kategori aktif
  // Berwarna putih dan sedikit lebih tebal
  activeText: {
    color: 'white',
    fontWeight: '600',
  },
});