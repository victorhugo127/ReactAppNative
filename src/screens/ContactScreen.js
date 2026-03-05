import React, { useState, useContext } from "react";
import { View, TextInput, TouchableOpacity, Text, ScrollView, Platform} from "react-native";
import { Linking } from "react-native";
import MapComponent from "../components/map/MapComponent";

import { ThemeContext } from "../context/ThemeContext";
import { createGlobalStyles } from "../styles/globalStyles";
import { validateEmail } from "../utils/validators";

import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

export default function ContactScreen() {

  const { colors } = useContext(ThemeContext);
  const styles = createGlobalStyles(colors);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleCall() {
    if (Platform.OS === "web") {
      window.location.href = "tel:+5511999999999";
    } else {
    Linking.openURL("tel:+5511999999999");
  }  
}

  function handleSend() {

    if (!name || !email || !message) {
      alert("Preencha todos os campos");
      return;
    }

    if (!validateEmail(email)) {
      alert("Email inválido");
      return;
    }

    alert("Mensagem enviada com sucesso!");

    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <ScrollView style={styles.screen}>

      <Header title="Contact" />

      <TextInput
        placeholder="Name"
        placeholderTextColor={colors.text}
        value={name}
        onChangeText={setName}
        style={[styles.input, { borderColor: colors.text, color: colors.text }]}
      />

      <TextInput
        placeholder="Email"
        placeholderTextColor={colors.text}
        value={email}
        onChangeText={setEmail}
        style={[styles.input, { borderColor: colors.text, color: colors.text }]}
      />

      <TextInput
        placeholder="Message"
        placeholderTextColor={colors.text}
        value={message}
        onChangeText={setMessage}
        style={[styles.input, { height: 100, borderColor: colors.text, color: colors.text}]}
        multiline
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleSend}
      >
        <Text style={styles.buttonText}>Send</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={handleCall}
      >
        <Text style={styles.buttonText}>Call</Text>
      </TouchableOpacity>
      
     <MapComponent  />

      <Footer />

    </ScrollView>
  );
}

