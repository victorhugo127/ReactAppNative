import AsyncStorage from "@react-native-async-storage/async-storage";

export async function saveFavorites(favoritesIds) {
  await AsyncStorage.setItem(
    "favorites",
    JSON.stringify(favoritesIds)
  );
}

export async function getFavorites() {
  const data = await AsyncStorage.getItem("favorites");
  return data ? JSON.parse(data) : [];
}

