import React, { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ThemeContext } from '../../context/ThemeContext';
import { createGlobalStyles } from '../../styles/globalStyles';
import { ServicesContext } from '../../context/ServicesContext';
import { useNavigation } from '@react-navigation/native';


export default function ServiceCard({ service }) {
  const { colors } = useContext(ThemeContext);
  const { toggleFavorite } = useContext(ServicesContext);
  const styles = createGlobalStyles(colors);
  const navigation = useNavigation();


  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate('ServiceDetail', { service })}>
      <Text style={styles.title}>{service.title}</Text>
      <Text style={styles.text}>Category: {service.category}</Text>
      <Text style={styles.text}>R$ {service.price}</Text>
      <TouchableOpacity onPress={() => toggleFavorite(service)}>
        <Text style={styles.text}>
          {service.favorite ? '❤️ Favorite' : '🤍 Select'}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}
