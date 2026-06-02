import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import ItemRecipe from './ItemRecipe';
import { supabase } from "../libs/supabase";

// DATA LOKAL
import nasi from "../../assets/images/nasgor.jpg";
import esteh from "../../assets/images/esteh.jpg";
import brownies from "../../assets/images/brownies.jpg";
import kentang from "../../assets/images/kentanggoreng.jpeg";


// Data Resep Lama
export const dataResep = [
  {
    id: '1',
    nama: 'Nasi Goreng',
    kategori: 'Makanan',
    image: nasi,
    deskripsi: 'Nasi goreng adalah makanan khas Indonesia yang sangat populer dan mudah dibuat. Hidangan ini terbuat dari nasi yang digoreng dengan bumbu sederhana seperti bawang putih, kecap manis, garam, dan merica. Nasi goreng sering dijadikan menu sarapan maupun makan malam karena praktis, lezat, dan dapat dikombinasikan dengan berbagai bahan tambahan seperti telur, ayam, atau sosis.',

    bahan:
`- 1 piring nasi putih dingin
- 1 butir telur ayam
- 2 siung bawang putih (cincang halus)
- 3 sdm kecap manis
- 1 sdm minyak goreng
- Garam secukupnya
- Merica secukupnya
- Daun bawang (opsional)
- Kerupuk sebagai pelengkap
- Irisan mentimun dan tomat (opsional)`,

    langkah:
`1. Panaskan minyak di wajan dengan api sedang.
2. Tumis bawang putih hingga harum dan berwarna kekuningan.
3. Masukkan telur, lalu orak-arik hingga matang merata.
4. Masukkan nasi putih dingin agar tidak menggumpal.
5. Aduk nasi hingga tercampur dengan telur dan bumbu.
6. Tambahkan kecap manis, garam, dan merica.
7. Aduk kembali hingga semua bahan tercampur rata.
8. Masukkan daun bawang untuk menambah aroma.
9. Koreksi rasa sesuai selera.
10. Angkat dan sajikan di piring.
11. Tambahkan kerupuk, mentimun, dan tomat sebagai pelengkap.`
  },

  {
    id: '2',
    nama: 'Es Teh Manis',
    kategori: 'Minuman',
    image: esteh,
    deskripsi: 'Es teh manis adalah minuman sederhana yang sangat populer di Indonesia. Minuman ini dibuat dari teh yang diseduh dengan air panas, kemudian ditambahkan gula dan es batu. Rasanya yang manis dan segar membuat minuman ini cocok dinikmati saat cuaca panas atau sebagai pendamping berbagai jenis makanan.',

    bahan:
`- 1 kantong teh celup
- 200 ml air panas
- 2 sdm gula pasir
- Es batu secukupnya
- Gelas saji
- Sendok untuk mengaduk`,

    langkah:
`1. Siapkan gelas atau cangkir untuk menyeduh teh.
2. Masukkan kantong teh ke dalam gelas.
3. Tuangkan air panas ke dalam gelas.
4. Diamkan selama 3-5 menit hingga warna dan aroma teh keluar.
5. Angkat kantong teh dari gelas.
6. Tambahkan gula pasir sesuai selera.
7. Aduk hingga gula larut sempurna.
8. Siapkan gelas lain yang berisi es batu.
9. Tuangkan teh ke dalam gelas berisi es batu.
10. Aduk kembali dan es teh manis siap disajikan dingin.`
  },

  {
    id: '3',
    nama: 'Brownies',
    kategori: 'Dessert',
    image: brownies,
    deskripsi: 'Brownies adalah kue coklat yang memiliki tekstur lembut dan rasa manis yang khas. Dessert ini sangat populer karena mudah dibuat dan disukai oleh berbagai kalangan. Brownies biasanya disajikan sebagai camilan atau hidangan penutup, dan dapat dinikmati bersama teh atau kopi.',

    bahan:
`- 100 gram coklat batang
- 2 butir telur
- 100 gram gula pasir
- 80 gram tepung terigu
- 50 gram mentega
- 1/2 sendok teh baking powder
- Sejumput garam
- Vanili (opsional)`,

    langkah:
`1. Lelehkan coklat batang dan mentega dengan cara ditim hingga cair.
2. Aduk hingga tercampur rata lalu sisihkan.
3. Kocok telur dan gula hingga larut dan sedikit mengembang.
4. Masukkan coklat leleh ke dalam adonan telur.
5. Aduk perlahan hingga tercampur rata.
6. Tambahkan tepung terigu, baking powder, dan garam.
7. Aduk kembali hingga adonan halus dan tidak menggumpal.
8. Siapkan loyang yang sudah diolesi mentega.
9. Tuang adonan ke dalam loyang.
10. Panggang dalam oven dengan suhu 180°C selama 25-30 menit.
11. Angkat dan dinginkan brownies sebelum dipotong.
12. Sajikan brownies sesuai selera.`
  },

  {
    id: '4',
    nama: 'Kentang Goreng',
    kategori: 'Snack',
    image: kentang,
    deskripsi: 'Kentang goreng adalah camilan yang sangat populer di seluruh dunia. Teksturnya yang renyah di luar dan lembut di dalam membuat makanan ini disukai oleh banyak orang. Kentang goreng biasanya disajikan dengan saus seperti saus tomat atau mayones.',

    bahan:
`- 2 buah kentang ukuran besar
- Minyak goreng secukupnya
- Garam secukupnya
- Air untuk merendam
- Saus tomat atau mayones (opsional)`,

    langkah:
`1. Kupas kentang dan cuci hingga bersih.
2. Potong kentang memanjang seperti bentuk stik.
3. Rendam kentang dalam air selama 10-15 menit agar tidak menghitam.
4. Tiriskan dan keringkan kentang menggunakan tisu dapur.
5. Panaskan minyak dalam jumlah banyak.
6. Goreng kentang hingga setengah matang, lalu angkat.
7. Diamkan sebentar agar uap panas keluar.
8. Goreng kembali kentang hingga berwarna kuning keemasan.
9. Angkat dan tiriskan minyak berlebih.
10. Taburi garam sesuai selera.
11. Sajikan kentang goreng dengan saus favorit.`
  },
];

export default function RecipeList({
  search,
  category,
  favorites,
  setFavorites
}) {

  const [apiRecipes, setApiRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const getRecipes = async () => {

    try {

      const { data, error } =
        await supabase
          .from("recipes")
          .select("*")
          .order("created_at", { ascending: false });

      if (error) throw error;

      setApiRecipes(data);

    } catch (error) {

      console.log(error);

    }

    setLoading(false);
  };

  useEffect(() => {
    getRecipes();
  }, []);

  // GABUNGKAN DATA LOKAL + API
  const allRecipes = [...dataResep, ...apiRecipes];

  const filteredData = allRecipes.filter((item) => {
    return (
      item.nama.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || item.kategori === category)
    );
  });

  if (loading) {
    return <ActivityIndicator size="large" color="tomato" />;
  }

  return (
    <View style={{ paddingBottom: 120 }}>
      {filteredData.map((item, index) => (
        <ItemRecipe
          key={index}
          item={item}
          favorites={favorites}
          setFavorites={setFavorites}
        />
      ))}
    </View>
  );
}