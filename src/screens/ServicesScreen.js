import React, { useContext, useState } from 'react';
import { useNavigation } from "@react-navigation/native";
import { View, FlatList, TextInput, TouchableOpacity, Text, ScrollView } from 'react-native';
import { ServicesContext } from '../context/ServicesContext';
import { ThemeContext } from '../context/ThemeContext';
import { createGlobalStyles } from '../styles/globalStyles';
import ServiceCard from '../components/services/ServiceCard';

export default function ServicesScreen() {
  const { services } = useContext(ServicesContext);
  const { colors } = useContext(ThemeContext);
  const styles = createGlobalStyles(colors);
  const navigation = useNavigation();


  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [maxPrice, setMaxPrice] = useState(null);
  const [minRating, setMinRating] = useState(0);

  const filteredServices = services.filter(service => {
    const matchesSearch =
      service.title.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === 'all' || service.category === category;

    const matchesPrice =
      !maxPrice || service.price <= maxPrice;

    const matchesRating =
      service.rating >= minRating;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesPrice &&
      matchesRating
    );
  });

  return (
    <ScrollView style={styles.screen}>

      {/* Busca */}
      <TextInput
        placeholder="Search service..."
        placeholderTextColor={colors.text + "80"}
        value={search}
        onChangeText={setSearch}
        style={[styles.input, { borderColor: colors.text}]}
      />

      {}
      <View style={styles.row}>
        <TouchableOpacity onPress={() => setCategory('all')}>
          {/* Apenas este em negrito */}
          <Text style={[styles.text, { fontWeight: 'bold' }]}>All</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setCategory('Web')}>
          <Text style={styles.text}>Web</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setCategory('Mobile')}>
          <Text style={styles.text}>Mobile</Text>
        </TouchableOpacity>
      </View>

      {/* Preço */}
    <View style={styles.row}>
        <TouchableOpacity onPress={() => setMaxPrice(2000)}>
          {/* Apenas este em negrito */}
          <Text style={[styles.text, { fontWeight: 'bold' }]}>Até R$2000</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setMaxPrice(5000)}>
          <Text style={styles.text}>Até R$5000</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setMaxPrice(null)}>
          <Text style={styles.text}>All</Text>
        </TouchableOpacity>
      </View>

      {/* Avaliação */}
      <View style={styles.row}>
        <TouchableOpacity onPress={() => setMinRating(4)}>
          {/* Apenas este em negrito */}
          <Text style={[styles.text, { fontWeight: 'bold' }]}>4⭐+</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setMinRating(0)}>
          <Text style={styles.text}>All</Text>
        </TouchableOpacity>
      </View>

      {/* Lista */}
      <FlatList
        data={filteredServices}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("ServiceDetail", { service: item })
            }>

            <ServiceCard service={item} />
          </TouchableOpacity>

        )}
      />
    </ScrollView>
  );
}
