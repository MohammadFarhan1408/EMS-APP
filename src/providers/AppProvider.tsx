import { darkTheme, lightTheme } from "@/constants/theme";
import React from "react";
import { useColorScheme } from "react-native";
import { ThemeProvider } from "styled-components/native";

interface AppProviderProps {
  children: React.ReactNode;
}

const AppProvider = ({ children }: AppProviderProps) => {
  const colorScheme = useColorScheme();
  const theme = colorScheme === "dark" ? darkTheme : lightTheme;

  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
};

export default AppProvider;
