import { useState } from "react";
import { ScrollView, Switch, Text, View } from "react-native";
import FormButton from "../../components/FormButton";
import FormInput from "../../components/FormInput";
import ScreenContainer from "../../components/ScreenContainer";
import { Colors } from "../../constants/Colors";
import { useTheme } from "../../contexts/ThemeContext";
import styles from "./styles";

export default function SettingsScreen() {
  // A tela também consome o contexto: precisa do tema e da função de troca
  const { theme, toggleTheme } = useTheme();
  const colors = Colors[theme];

  const [petName, setPetName] = useState<string>("");
  const [tutorEmail, setTutorEmail] = useState<string>("");

  const handleSave = () => {
    console.log("Preferências salvas", { petName, tutorEmail, theme });
  };

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>Preferências</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Troque o tema e veja todos os componentes mudarem juntos
        </Text>

        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.switchRow}>
            <View style={styles.switchTexts}>
              <Text style={[styles.switchLabel, { color: colors.text }]}>Modo escuro</Text>
              <Text style={[styles.switchHint, { color: colors.textSecondary }]}>
                Tema atual: {theme === "dark" ? "escuro" : "claro"}
              </Text>
            </View>

            {/* O Switch reflete o tema do contexto e chama o toggleTheme ao mudar */}
            <Switch
              value={theme === "dark"}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Dados do pet</Text>

          {/* Nenhuma cor é passada por props: os componentes leem o tema sozinhos */}
          <FormInput
            label="Nome do pet"
            placeholder="Ex.: Thor"
            value={petName}
            onChangeText={setPetName}
          />

          <FormInput
            label="E-mail do tutor"
            placeholder="tutor@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={tutorEmail}
            onChangeText={setTutorEmail}
          />

          <FormButton
            title="Salvar preferências"
            disabled={petName.trim().length === 0}
            onPress={handleSave}
          />
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
