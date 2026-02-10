import React, { useState, useContext } from "react";
import { View, TextInput, Text, Image, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext"; // Importado
import { createGlobalStyles } from "../styles/globalStyles";

export default function LoginScreen() {
  const { signIn } = useContext(AuthContext);
  const { colors } = useContext(ThemeContext);
  const styles = createGlobalStyles(colors);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    // KeyboardAvoidingView evita que o teclado cubra os inputs no iOS/Android
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={[styles.screen, { justifyContent: "center", padding: 25 }]}
    >
      
      <Image
        source={require("../../assets/aramorais.png")}
        style={localStyles.logo}
      />

      <View style={localStyles.form}>
        <Text style={[localStyles.label, { color: colors.text }]}>Email</Text> 
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="aramorais@gmail.com"
          placeholderTextColor={colors.text + "80"} // 80 adiciona transparência
          keyboardType="email-address"
          autoCapitalize="none"
          style={[localStyles.input, { borderColor: colors.primary, color: colors.text }]}
        />

        <Text style={[localStyles.label, { color: colors.text }]}>Password</Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Your password"
          placeholderTextColor={colors.text + "80"}
          secureTextEntry
          style={[localStyles.input, { borderColor: colors.primary, color: colors.text }]}
        />

        <TouchableOpacity 
          style={[localStyles.loginButton, { backgroundColor: colors.primary }]}
          onPress={() => signIn(email, password)}
          activeOpacity={0.8}
        >
          <Text style={localStyles.buttonText}>Login</Text>
        </TouchableOpacity>
      
      </View>

    </KeyboardAvoidingView>
  );
}

const localStyles = StyleSheet.create({
  logo: {
    width: 200,
    height: 80,
    resizeMode: "contain",
    alignSelf: "center",
    marginBottom: 40
  },
  form: {
    width: '100%',
  },
  label: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
    fontSize: 16,
  },
  loginButton: {
    borderRadius: 8,
    padding: 15,
    alignItems: "center",
    marginTop: 10,
    elevation: 3, 
    shadowColor: "#000", 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  buttonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },
  forgotPass: {
    marginTop: 20,
  }
});
