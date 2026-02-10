import React, { useContext } from "react";
import { NavigationContainer, DarkTheme, DefaultTheme } from "@react-navigation/native";

import AppNavigator from "./src/navigation/AppNavigator";
import { ThemeProvider, ThemeContext } from "./src/context/ThemeContext";
import { AuthProvider } from "./src/context/AuthContext";
import { ServicesProvider } from "./src/context/ServicesContext";

function Main() {
  const { dark } = useContext(ThemeContext);

  return (
    <NavigationContainer theme={dark ? DarkTheme : DefaultTheme}>
      <AppNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ServicesProvider>
          <Main />
        </ServicesProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}



