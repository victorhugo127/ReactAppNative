import React, { createContext, useState } from "react";
import { lightColors, darkColors } from "../styles/colors";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {

  const [dark, setDark] = useState(false);

  function toggleTheme() {
    setDark(prev => !prev);
  }

  const colors = dark ? darkColors : lightColors;

  return (
    <ThemeContext.Provider
      value={{
        dark,
        colors,
        toggleTheme
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}



