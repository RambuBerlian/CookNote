import React from 'react';
import { FlatList } from 'react-native';
import ItemRecipe from './ItemRecipe';

// DATA RESEP
import nasi from "../../assets/images/nasgor.jpg";
import esteh from "../../assets/images/esteh.jpg";
import brownies from "../../assets/images/brownies.jpg";
import kentang from "../../assets/images/kentanggoreng.jpeg";

export const dataResep = [
  { id: '1', nama: 'Nasi Goreng', kategori: 'Makanan', image: nasi },
  { id: '2', nama: 'Es Teh Manis', kategori: 'Minuman', image: esteh },
  { id: '3', nama: 'Brownies', kategori: 'Dessert', image: brownies },
  { id: '4', nama: 'Kentang Goreng', kategori: 'Snack', image: kentang },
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