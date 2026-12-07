import { StatusBar } from "expo-status-bar";
import { PropsWithChildren } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../../constants/Colors";
import { useTheme } from "../../contexts/ThemeContext";
import styles from "./styles";

// Container principal da tela: o fundo e a barra de status seguem o tema
export default function ScreenContainer({ children }: PropsWithChildren) {
  const { theme } = useTheme();
  const colors = Colors[theme];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Texto da barra de status claro no tema escuro e escuro no tema claro */}
      <StatusBar style={theme === "dark" ? "light" : "dark"} />
      {children}
    </SafeAreaView>
  );
}
