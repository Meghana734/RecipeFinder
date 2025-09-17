import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Button,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite } from "../redux/favouriteSlice";
import { RootState } from "../redux/store";

const HomeScreen = ({ navigation }: any) => {
  const [search, setSearch] = useState("");
  const [randomMeal, setRandomMeal] = useState<any>(null);
  const [meals, setMeals] = useState<any[]>([]);
  const [initialMeals, setInitialMeals] = useState<any[]>([]);
  const [showSurprise, setShowSurprise] = useState(false);

  const dispatch = useDispatch();
  const favorites = useSelector((state: RootState) => state.favorites.items);

  // Fetch random meal
  const fetchRandomMeal = async () => {
    try {
      const response = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/random.php"
      );
      setRandomMeal(response.data.meals[0]);
    } catch (error) {
      console.error("Error fetching random meal:", error);
    }
  };

  // Fetch default meals
  const fetchMeals = async () => {
    try {
      const response = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/search.php?s="
      );
      setMeals(response.data.meals || []);
      setInitialMeals(response.data.meals || []);
    } catch (error) {
      console.error("Error fetching meals:", error);
    }
  };

  // Search meals
  const handleSearch = async () => {
    if (!search.trim()) {
      setMeals(initialMeals);
      return;
    }
    try {
      const response = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
      );
      setMeals(response.data.meals || []);
    } catch (error) {
      console.error("Error searching meals:", error);
    }
  };

  useEffect(() => {
    fetchMeals();
  }, []);

  const toggleFavorite = (meal: any) => {
    const exists = favorites.some((fav: any) => fav.idMeal === meal.idMeal);
    if (exists) {
      dispatch(removeFavorite(meal.idMeal));
    } else {
      dispatch(addFavorite(meal));
    }
  };

  const renderMeal = ({ item }: any) => {
    const isFavorite = favorites.some((fav: any) => fav.idMeal === item.idMeal);

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("RecipeDetails", { meal: item })}
        activeOpacity={0.9}
      >
        <Image source={{ uri: item.strMealThumb }} style={styles.image} />

        <TouchableOpacity
          style={styles.heartIcon}
          onPress={() => toggleFavorite(item)}
        >
          <Icon
            name={isFavorite ? "heart" : "heart-outline"}
            size={26}
            color={isFavorite ? "red" : "white"}
          />
        </TouchableOpacity>

        <Text style={styles.mealName}>{item.strMeal}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search for meals..."
            placeholderTextColor="#94a3b8"
            value={search}
            onChangeText={setSearch}
          />
          <TouchableOpacity onPress={handleSearch}>
            <Icon name="search" size={22} color="#94a3b8" />
          </TouchableOpacity>
        </View>

        {/* Surprise Me Button / Card */}
        {!showSurprise ? (
          <View style={styles.surpriseButtonContainer}>
            <Button
              title="🎉 Surprise Me"
              color="#4F46E5"
              onPress={() => {
                fetchRandomMeal();
                setShowSurprise(true);
              }}
            />
          </View>
        ) : (
          randomMeal && (
            <TouchableOpacity
              style={styles.surpriseCard}
              onPress={() =>
                navigation.navigate("RecipeDetails", { meal: randomMeal })
              }
            >
              <Image
                source={{ uri: randomMeal.strMealThumb }}
                style={styles.image}
              />
              <Text style={styles.surpriseText}>
                🎉 Surprise Me: {randomMeal.strMeal}
              </Text>
              <View style={{ marginTop: 10 }}>
                <Button
                  title="Try Another"
                  color="#4F46E5"
                  onPress={() => fetchRandomMeal()}
                />
              </View>
            </TouchableOpacity>
          )
        )}

        {/* Meals List - 2 Columns */}
        <FlatList
          data={meals}
          renderItem={renderMeal}
          keyExtractor={(item) => item.idMeal}
          contentContainerStyle={styles.list}
          numColumns={2} // <-- Two columns
          columnWrapperStyle={styles.row} // <-- spacing between columns
        />
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#EEF2FF",
  },
  container: {
    flex: 1,
    backgroundColor: "#EEF2FF",
    padding: 10,
    paddingTop: 20,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E2E8F0",
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 15,
    height: 45,
  },
  searchInput: {
    flex: 1,
    height: "100%",
    marginRight: 8,
    color: "#1E293B",
  },
  surpriseButtonContainer: {
    marginBottom: 15,
    alignItems: "center",
  },
  surpriseCard: {
    backgroundColor: "#FDE68A",
    borderRadius: 12,
    padding: 10,
    alignItems: "center",
    marginBottom: 20,
  },
  surpriseText: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    color: "#1E293B",
  },
  card: {
    backgroundColor: "#F1F5F9",
    borderRadius: 12,
    marginBottom: 12,
    marginHorizontal: 5,
    alignItems: "center",
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
    position: "relative",
    flex: 1,
  },
  row: {
    justifyContent: "space-between",
    marginBottom: 12,
  },
  image: {
    width: "100%",
    height: 140,
    borderRadius: 10,
  },
  heartIcon: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 20,
    padding: 5,
  },
  mealName: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    color: "#1E293B",
  },
  list: {
    paddingBottom: 50,
  },
});
