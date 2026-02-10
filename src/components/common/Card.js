import React, { useContext } from "react";
import { View } from "react-native";
import { ThemeContext } from "../../context/ThemeContext";
import { createGlobalStyles } from "../../styles/globalStyles";

export default function Card({ children }) {

  const { colors } = useContext(ThemeContext);
  const styles = createGlobalStyles(colors);

  return (
    <View style={styles.card}>
      {children}
    </View>
  );
}
