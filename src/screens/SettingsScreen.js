import React, { useContext } from "react";
import { View, Text, Switch, TouchableOpacity, ScrollView} from "react-native";

import { ThemeContext } from "../context/ThemeContext";
import { ServicesContext } from "../context/ServicesContext";
import { createGlobalStyles } from "../styles/globalStyles";

export default function SettingsScreen() {

  const { colors, dark, toggleTheme } = useContext(ThemeContext);
  const { services } = useContext(ServicesContext);

  const styles = createGlobalStyles(colors);

  function clearFavorites() {
    // Apenas remove flag de favorito localmente
    services.forEach(service => service.favorite = false);
    alert("Favoritos limpos!");
  }

  return (
    <ScrollView style={styles.screen}>

      <Text style={styles.title}>Appearance</Text>

      <View style={{
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 20
      }}>
        <Text style={styles.text}>Dark Theme</Text>
        <Switch value={dark} onValueChange={toggleTheme}/>
      </View>

      <Text style={[styles.title, { marginTop: 40 }]}>
        Data
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={clearFavorites}
      >
        <Text style={styles.buttonText}>
          Clear Favorites
        </Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

