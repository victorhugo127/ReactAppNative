import React, { useContext } from "react";
import { View, Text, FlatList, ScrollView } from "react-native";

import { ThemeContext } from "../context/ThemeContext";
import { createGlobalStyles } from "../styles/globalStyles";
import { ServicesContext } from "../context/ServicesContext";

import Header from "../components/layout/Header";
import HeroSection from "../components/layout/HeroSection";
import Card from "../components/common/Card";
import Footer from "../components/layout/Footer";

export default function HomeScreen({ navigation }) {

  const { colors } = useContext(ThemeContext);
  const styles = createGlobalStyles(colors);
  const { services } = useContext(ServicesContext);

  const featured = services.slice(0, 2);

  return (
    <ScrollView style={styles.screen}>

      <Header
        title="Aramorais"
        subtitle="Tailor-made digital solutions"
      />

      <HeroSection
        text="We develop modern websites and applications for your business."
        buttonText="View Services"
        onPress={() => navigation.navigate("Services")}
      />

      <Text style={styles.sectionTitle}>
        Featured services
      </Text>

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={featured}
        keyExtractor={(item) => item.id}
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


