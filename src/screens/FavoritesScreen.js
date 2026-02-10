import React, { useContext } from "react";
import { View, FlatList, Text, ScrollView} from "react-native";

import { ThemeContext } from "../context/ThemeContext";
import { createGlobalStyles } from "../styles/globalStyles";
import { ServicesContext } from "../context/ServicesContext";

import Header from "../components/layout/Header";
import Card from "../components/common/Card";
import Footer from "../components/layout/Footer";

export default function FavoritesScreen() {

  const { colors } = useContext(ThemeContext);
  const styles = createGlobalStyles(colors);
  const { services } = useContext(ServicesContext);

  const favorites = services.filter(s => s.favorite);

  return (
    <ScrollView style={styles.screen}>

      <Header title="Favorites" />

      <FlatList
        data={favorites}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Card>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.text}>R$ {item.price}</Text>
          </Card>
        )}
      />

      <Footer />

    </ScrollView>
  );
}

