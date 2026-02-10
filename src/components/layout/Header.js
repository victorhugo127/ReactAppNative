import React, { useContext } from "react";
import { View, Text, Image } from "react-native";
import { ThemeContext } from "../../context/ThemeContext";
import { createGlobalStyles } from "../../styles/globalStyles";

export default function Header({ title, subtitle }) {

  const { colors } = useContext(ThemeContext);
  const styles = createGlobalStyles(colors);

  return (
    <View style={{ alignItems: "center", marginBottom: 20 }}>

      <Image
        source={require("../../../assets/logo.png")}
        style={{ width: 160, height: 60, resizeMode: "contain" }}
      />

      {title && (
        <Text style={styles.title}>{title}</Text>
      )}

      {subtitle && (
        <Text style={styles.text}>{subtitle}</Text>
      )}

    </View>
  );
}


