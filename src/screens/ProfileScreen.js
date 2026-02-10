import React, { useContext } from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";

import { ThemeContext } from "../context/ThemeContext";
import { AuthContext } from "../context/AuthContext"; // Importe o AuthContext
import { createGlobalStyles } from "../styles/globalStyles";

import Header from "../components/layout/Header";
import Card from "../components/common/Card";
import Footer from "../components/layout/Footer";

export default function ProfileScreen() {
  const { colors } = useContext(ThemeContext);
  const { user, signOut } = useContext(AuthContext); 
  const styles = createGlobalStyles(colors);

  return (
    <ScrollView style={styles.screen}>
      <Header title="My Profile" />

      <Card>        
        <Text style={styles.title}>{user?.name || "User"}</Text>
        <Text style={styles.text}>{user?.email || "E-mail não disponível"}</Text>
      </Card>
      
      <TouchableOpacity 
        style={[localStyles.logoutButton, { borderColor: colors.primary }]} 
        onPress={signOut} 
      >
        <Text style={[localStyles.logoutText, { color: colors.primary }]}>
          Sair da Conta
        </Text>
      </TouchableOpacity>

      <Footer />
    </ScrollView>
  );
}

const localStyles = StyleSheet.create({
  logoutButton: {
    marginHorizontal: 20,
    marginTop: 20,
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
