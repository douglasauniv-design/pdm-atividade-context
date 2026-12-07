import { Pressable, PressableProps, Text } from "react-native";
import { Colors } from "../../constants/Colors";
import { useTheme } from "../../contexts/ThemeContext";
import styles from "./styles";

// Todas as props do Pressable, mais o texto do botão
type FormButtonProps = PressableProps & {
  title: string;
};

export default function FormButton({ title, disabled, ...rest }: FormButtonProps) {
  // Fundo e rótulo trocam juntos, para manter o contraste nos dois temas
  const { theme } = useTheme();
  const colors = Colors[theme];

  return (
    <Pressable
      accessibilityRole="button"
      {...rest}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: disabled ? colors.disabled : colors.primary },
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.text, { color: disabled ? colors.disabledText : colors.primaryText }]}>
        {title}
      </Text>
    </Pressable>
  );
}
