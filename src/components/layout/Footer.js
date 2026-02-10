import React, { useContext } from "react";
import { View, Text } from "react-native";
import { ThemeContext } from "../../context/ThemeContext";
import { createGlobalStyles } from "../../styles/globalStyles";

export default function Footer() {

  const { colors } = useContext(ThemeContext);
  const styles = createGlobalStyles(colors);

  return (
    <View style={{
      alignItems: "center",
      marginTop: 40,
      paddingBottom: 20
    }}>
      <Text style={styles.text}>
        © 2026 Aramorais
      </Text>
    </View>
  );
}
