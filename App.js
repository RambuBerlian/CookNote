import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from './assets/theme';
import RecipeList from './src/components/RecipeList';

// Komponen utama aplikasi CookNote
export default function App() {

  // State untuk menyimpan input pencarian dari user
  const [search, setSearch] = useState('');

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
          
          {/* Kategori aktif */}
          <View style={[styles.category, styles.active]}>
            <Text style={[styles.categoryText, styles.activeText]}>
              All
            </Text>
          </View>

          {/* Kategori lainnya */}
          <View style={styles.category}>
            <Text style={styles.categoryText}>Makanan</Text>
          </View>

          <View style={styles.category}>
            <Text style={styles.categoryText}>Minuman</Text>
          </View>

          <View style={styles.category}>
            <Text style={styles.categoryText}>Dessert</Text>
          </View>

          <View style={styles.category}>
            <Text style={styles.categoryText}>Snack</Text>
          </View>

        </ScrollView>
      </View>

      {/* Menampilkan daftar resep dan mengirim data search sebagai props */}
      <RecipeList search={search} />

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