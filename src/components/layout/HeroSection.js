import React, { useContext } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { ThemeContext } from "../../context/ThemeContext";
import { createGlobalStyles } from "../../styles/globalStyles";

export default function HeroSection({ text, buttonText, onPress }) {

  const { colors } = useContext(ThemeContext);
  const styles = createGlobalStyles(colors);

  return (
    <View style={{
      backgroundColor: colors.card,
      padding: 20,
      borderRadius: 16,
      marginVertical: 25
    }}>

      <Text style={[styles.text, { fontSize: 18, marginBottom: 15 }]}>
        {text}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={onPress}
      >
        <Text style={styles.buttonText}>
          {buttonText}
        </Text>
      </TouchableOpacity>

    </View>
  );
}
