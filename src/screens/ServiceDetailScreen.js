import React, { useContext } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { ServicesContext } from "../context/ServicesContext";
import { ThemeContext } from "../context/ThemeContext";

export default function ServiceDetailScreen({ route }) {
  const { service } = route.params;
  const { toggleFavorite } = useContext(ServicesContext);
  const { colors } = useContext(ThemeContext);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>
        {service.title}
      </Text>

      <Text style={[styles.text, { color: colors.text }]}>
        Categoria: {service.category}
      </Text>

      <Text style={[styles.text, { color: colors.text }]}>
        Preço: R$ {service.price}
      </Text>

      <Text style={[styles.text, { color: colors.text }]}>
        Avaliação: ⭐ {service.rating}
      </Text>

      <Text style={[styles.description, { color: colors.text }]}>
        {service.description}
      </Text>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.primary }]}
        onPress={() => toggleFavorite(service)}
      >
        <Text style={styles.buttonText}>Favoritar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    marginBottom: 6,
  },
  description: {
    marginTop: 15,
    fontSize: 16,
  },
  button: {
    marginTop: 30,
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

