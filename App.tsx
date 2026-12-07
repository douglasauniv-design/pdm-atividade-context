import { SafeAreaProvider } from "react-native-safe-area-context";
import ThemeContextProvider from "./contexts/ThemeContext";
import SettingsScreen from "./screens/SettingsScreen";

export default function App() {
  return (
    // O Provider envolve a tela: tudo abaixo dele pode ler o tema
    // O App não passa nenhuma cor por props
    <SafeAreaProvider>
      <ThemeContextProvider>
        <SettingsScreen />
      </ThemeContextProvider>
    </SafeAreaProvider>
  );
}
