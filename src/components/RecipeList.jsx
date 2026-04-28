import React from 'react';
import { FlatList } from 'react-native';
import ItemRecipe from './ItemRecipe';

// DATA RESEP
import nasi from "../../assets/images/nasgor.jpg";
import esteh from "../../assets/images/esteh.jpg";
import brownies from "../../assets/images/brownies.jpg";
import kentang from "../../assets/images/kentanggoreng.jpeg";

export const dataResep = [
  {
    id: '1',
    nama: 'Nasi Goreng',
    kategori: 'Makanan',
    image: nasi,
    deskripsi: 'Nasi goreng adalah makanan khas Indonesia yang dibuat dari nasi yang digoreng dengan bumbu sederhana dan ditambah telur serta kecap.',
    
    bahan:
`- 1 piring nasi putih
- 1 butir telur
- 2 siung bawang putih (cincang)
- 3 sdm kecap manis
- 1 sdm minyak goreng
- Garam secukupnya
- Merica secukupnya
- Daun bawang (opsional)`,

    langkah:
`1. Panaskan minyak di wajan dengan api sedang.
2. Tumis bawang putih hingga harum.
3. Masukkan telur, orak-arik hingga matang.
4. Masukkan nasi putih, aduk hingga tercampur rata.
5. Tambahkan kecap manis, garam, dan merica.
6. Aduk terus hingga nasi matang merata.
7. Tambahkan daun bawang jika suka, lalu angkat dan sajikan.`
  },

  {
    id: '2',
    nama: 'Es Teh Manis',
    kategori: 'Minuman',
    image: esteh,
    deskripsi: 'Es teh manis adalah minuman segar yang terbuat dari teh yang diseduh dan ditambahkan gula serta es batu.',
    
    bahan:
`- 1 kantong teh celup
- 200 ml air panas
- 2 sdm gula
- Es batu secukupnya`,

    langkah:
`1. Seduh teh dengan air panas selama 3-5 menit.
2. Tambahkan gula, aduk hingga larut.
3. Siapkan gelas berisi es batu.
4. Tuangkan teh ke dalam gelas.
5. Aduk sebentar dan siap disajikan dingin.`
  },

  {
    id: '3',
    nama: 'Brownies',
    kategori: 'Dessert',
    image: brownies,
    deskripsi: 'Brownies adalah kue coklat yang memiliki tekstur lembut dan rasa manis, cocok sebagai camilan atau dessert.',
    
    bahan:
`- 100 gr coklat batang
- 2 butir telur
- 100 gr gula
- 80 gr tepung terigu
- 50 gr mentega
- 1/2 sdt baking powder`,

    langkah:
`1. Lelehkan coklat dan mentega dengan cara ditim.
2. Kocok telur dan gula hingga tercampur rata.
3. Masukkan coklat leleh ke dalam adonan, aduk perlahan.
4. Tambahkan tepung dan baking powder, aduk hingga rata.
5. Tuang adonan ke dalam loyang.
6. Panggang dalam oven suhu 180°C selama 25-30 menit.
7. Angkat, dinginkan, lalu potong sesuai selera.`
  },

  {
    id: '4',
    nama: 'Kentang Goreng',
    kategori: 'Snack',
    image: kentang,
    deskripsi: 'Kentang goreng adalah camilan yang digoreng hingga renyah di luar dan lembut di dalam.',
    
    bahan:
`- 2 buah kentang ukuran besar
- Minyak goreng secukupnya
- Garam secukupnya`,

    langkah:
`1. Kupas dan potong kentang memanjang.
2. Rendam kentang dalam air selama 10 menit agar tidak menghitam.
3. Tiriskan dan keringkan kentang.
4. Panaskan minyak dalam jumlah banyak.
5. Goreng kentang hingga berwarna kuning keemasan.
6. Angkat dan tiriskan minyak.
7. Taburi garam dan sajikan selagi hangat.`
  },
];

export default function RecipeList({ search, category, favorites, setFavorites }) {

  // FILTER DATA
  const filteredData = dataResep.filter((item) => {
    return (
      item.nama.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || item.kategori === category)
    );
  });

  return (
    <FlatList
      data={filteredData}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <ItemRecipe 
          item={item}
          favorites={favorites}
          setFavorites={setFavorites}
        />
      )}
    />
  );
}