import { StyleSheet } from "react-native";

// Só o que não muda com o tema; as cores vêm do contexto
const styles = StyleSheet.create({
  button: {
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 4,
  },
  pressed: {
    opacity: 0.8,
  },
  text: {
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default styles;
