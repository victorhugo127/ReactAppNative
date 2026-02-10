import AsyncStorage from "@react-native-async-storage/async-storage";

export async function login(email, password) {
  if (email && password) {
    const user = { email };
    await AsyncStorage.setItem("user", JSON.stringify(user));
    return user;
  }
  return null;
}

export async function logout() {
  await AsyncStorage.removeItem("user");
}

export async function getUser() {
  const data = await AsyncStorage.getItem("user");
  return data ? JSON.parse(data) : null;
}
