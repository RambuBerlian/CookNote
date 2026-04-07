import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { colors } from '../../assets/theme';

// IMPORT GAMBAR LOKAL
// Digunakan untuk menampilkan gambar resep dari folder assets
import nasi from "../../assets/images/nasgor.jpg";
import esteh from "../../assets/images/esteh.jpg";
import brownies from "../../assets/images/brownies.jpg";
import kentang from "../../assets/images/kentanggoreng.jpeg";

// DATA RESEP
// Menyimpan data resep dalam bentuk array object
const dataResep = [
  {
    id: '1',
    nama: 'Nasi Goreng',
    kategori: 'Makanan',
    image: nasi,
  },
  {
    id: '2',
    nama: 'Es Teh Manis',
    kategori: 'Minuman',
    image: esteh,
  },
  {
    id: '3',
    nama: 'Brownies',
    kategori: 'Dessert',
    image: brownies,
  },
  {
    id: '4',
    nama: 'Kentang Goreng',
    kategori: 'Snack',
    image: kentang,
  },
];

// Komponen RecipeList menerima props search dari App.js
export default function RecipeList({ search, category }) {

  // Fungsi filter untuk mencari resep berdasarkan input user
  const filteredData = dataResep.filter((item) =>
    item.nama.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <FlatList

      // Data yang ditampilkan adalah hasil filter
      data={filteredData}

      // Menentukan key unik untuk setiap item
      keyExtractor={(item) => item.id}

      // Memberi padding pada container list
      contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 10 }}

      // Fungsi untuk menampilkan setiap item resep
       renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card} 
            activeOpacity={0.8}
          >
            {/* Menampilkan gambar resep */}
            <Image source={item.image} style={styles.image} />

            {/* Menampilkan informasi resep */}
            <View style={styles.content}>
              <Text style={styles.title}>{item.nama}</Text>
              <Text style={styles.category}>{item.kategori}</Text>
            </View>
            
          </TouchableOpacity>
        )}
    />
  );
}

const styles = StyleSheet.create({

  // Card untuk setiap item resep
  // Digunakan sebagai container utama yang menampilkan gambar dan teks
  card: {
    backgroundColor: colors.white(), // warna dasar card
    borderRadius: 18,                // membuat sudut melengkung (modern UI)
    marginBottom: 18,                // jarak antar card
    overflow: 'hidden',              // memastikan isi tidak keluar dari border

    // Shadow untuk iOS (memberi efek bayangan)
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },

    // Shadow untuk Android
    elevation: 3,
  },

  // Style gambar resep
  // Mengatur ukuran gambar agar memenuhi lebar card
  image: {
    width: '100%',
    height: 170,
  },

  // Container untuk teks (judul & kategori)
  // Memberi jarak di dalam card
  content: {
    padding: 12,
  },

  // Style judul resep
  // Dibuat lebih besar dan tebal agar menonjol
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: '#222',
  },

  // Style kategori resep
  // Dibuat lebih kecil dan berwarna abu agar tidak terlalu mencolok
  category: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },
});