import React from "react";
import {
  View,
  FlatList,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { useDispatch, useSelector } from "react-redux";
import { removeFavorite, saveFavoritesToStorage } from "../redux/favouriteSlice";
import { RootState } from "../redux/store";

const FavoritesScreen = ({ navigation }: any) => {
  const favorites = useSelector((state: RootState) => state.favorites.items);
  const dispatch = useDispatch();

  const handleRemove = (id: string) => {
    const updated = favorites.filter((r) => r.idMeal !== id);
    dispatch<any>(saveFavoritesToStorage(updated));
    dispatch(removeFavorite(id));
  };

  const renderFavorite = ({ item }: any) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("RecipeDetails", { meal: item })}
      activeOpacity={0.9}
    >
      <Image source={{ uri: item.strMealThumb }} style={styles.image} />

      <TouchableOpacity
        style={styles.heartIcon}
        onPress={() => handleRemove(item.idMeal)}
      >
        <Icon name="heart" size={26} color="#EF4444" />
      </TouchableOpacity>

      <Text style={styles.mealName}>{item.strMeal}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {favorites.length === 0 ? (
        <Text style={styles.emptyText}>You have no favorite meals yet.</Text>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.idMeal}
          renderItem={renderFavorite}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
};

export default FavoritesScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#EFF6FF", padding: 12 },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    marginBottom: 12,
    alignItems: "center",
    padding: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 3,
    position: "relative",
  },
  image: { width: "100%", height: 180, borderRadius: 12 },
  heartIcon: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "rgba(255,255,255,0.85)",
    borderRadius: 20,
    padding: 5,
  },
  mealName: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
    color: "#1E293B",
  },
  list: { paddingBottom: 50 },
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
    color: "#64748B",
  },
});
