import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from './assets/theme';
import RecipeList from './src/components/RecipeList';
import { TouchableOpacity } from 'react-native';

// Komponen utama aplikasi CookNote
export default function App() {

  // State untuk menyimpan input pencarian dari user
  const [search, setSearch] = useState('');
  // State untuk menyimpan kategori yang dipilih
  const [selectedCategory, setSelectedCategory] = useState('All');

  return (
    <SafeAreaView style={styles.container}>
      
      {/* Mengatur tampilan status bar */}
      <StatusBar barStyle="dark-content" />

      {/* Header aplikasi */}
      <View style={styles.header}>
        <Text style={styles.title}>CookNote</Text>
      </View>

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
      />

    </SafeAreaView>
  );
}


const styles = StyleSheet.create({

  // Container utama aplikasi
  // Mengatur agar tampilan memenuhi layar dan memberi warna background
  container: {
    flex: 1,
    backgroundColor: colors.background(),
  },

  // Header aplikasi (judul CookNote)
  // Memberikan jarak agar tidak terlalu mepet ke pinggir
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 5,
  },

  // Style untuk teks judul
  // Membuat teks besar, tebal, dan berwarna pink
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.primary(),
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
    backgroundColor: colors.primary(),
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


const ItemCategory = ({ item, onPress, isActive }) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={[
        styles.category,
        isActive && styles.active
      ]}>
        <Text style={[
          styles.categoryText,
          isActive && styles.activeText
        ]}>
          {item.categoryName}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const FlatListCategory = ({ selectedCategory, setSelectedCategory }) => {
  return (
    <FlatList
      data={CategoryList}
      horizontal
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <ItemCategory
          item={item}
          isActive={item.categoryName === selectedCategory}
          onPress={() => setSelectedCategory(item.categoryName)}
        />
      )}
    />
  );
};