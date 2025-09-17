import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  Button,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { saveFavoritesToStorage } from "../redux/favouriteSlice";

const RecipeDetailsScreen = ({ route }: any) => {
  const { meal } = route.params;
  const favorites = useSelector((state: RootState) => state.favorites.items);
  const dispatch = useDispatch();

  const isFavorite = favorites.some((r) => r.idMeal === meal.idMeal);

  const handleToggleFavorite = () => {
    let updated;
    if (isFavorite) {
      updated = favorites.filter((r) => r.idMeal !== meal.idMeal);
    } else {
      updated = [...favorites, meal];
    }
    dispatch<any>(saveFavoritesToStorage(updated));
  };

  // Extract ingredients + measures
  const ingredients: string[] = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== "") {
      ingredients.push(`${measure?.trim() || ""} ${ingredient.trim()}`);
    }
  }

  // Split instructions into steps
  const steps = meal.strInstructions
    ? meal.strInstructions
        .split(/\r?\n|\. /)
        .map((s: string) => s.trim())
        .filter((s: string) => s.length > 0)
    : [];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Image */}
      <Image source={{ uri: meal.strMealThumb }} style={styles.image} />

      {/* Title */}
      <Text style={styles.title}>{meal.strMeal}</Text>

      {/* New Recipe Info Section */}
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>🕒 Cooking Time: {meal.strTags ? "Approx. 30-40 min" : "N/A"}</Text>
        <Text style={styles.infoText}>👨‍🍳 Difficulty: {meal.strCategory || "Medium"}</Text>
        <Text style={styles.infoText}>🍽️ Servings: {meal.servings || "2-4"} </Text>
        {meal.strArea ? <Text style={styles.infoText}>🌍 Cuisine: {meal.strArea}</Text> : null}
      </View>

      {/* Ingredients Section */}
      <Text style={styles.sectionTitle}>🛒 Ingredients:</Text>
      {ingredients.map((item, index) => (
        <View key={index} style={styles.ingredientContainer}>
          <Text style={styles.ingredientText}>• {item}</Text>
        </View>
      ))}

      {/* Steps Section */}
      <Text style={styles.sectionTitle}>🥘 Steps to Cook:</Text>
      {steps.map((step: string, index: number) => (
        <View key={index} style={styles.stepContainer}>
          <Text style={styles.stepNumber}>Step {index + 1}</Text>
          <Text style={styles.stepText}>{step}</Text>
        </View>
      ))}

      {/* Add/Remove Favorite Button */}
      <View style={styles.buttonContainer}>
        <Button
          title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
          onPress={handleToggleFavorite}
          color={isFavorite ? "red" : "#4F46E5"}
        />
      </View>
    </ScrollView>
  );
};

export default RecipeDetailsScreen;

const styles = StyleSheet.create({
  container: { padding: 15, backgroundColor: "#EEF2FF" },
  image: { width: "100%", height: 250, borderRadius: 10, marginBottom: 15 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15, color: "#1E293B" },

  // New Recipe Info Box
  infoBox: {
    backgroundColor: "#F1F5F9",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },
  infoText: { fontSize: 15, marginBottom: 6, color: "#334155" },

  // Section Titles
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginVertical: 10, color: "#1E293B" },

  // Ingredients
  ingredientContainer: {
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderColor: "#e2e8f0",
  },
  ingredientText: { fontSize: 15, lineHeight: 20, color: "#334155" },

  // Steps
  stepContainer: {
    marginBottom: 12,
    backgroundColor: "#FDFDFD",
    padding: 10,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#4F46E5",
  },
  stepNumber: { fontSize: 16, fontWeight: "bold", marginBottom: 4, color: "#1E293B" },
  stepText: { fontSize: 14, lineHeight: 20, color: "#334155" },

  // Button
  buttonContainer: { marginTop: 20, marginBottom: 30 },
});
