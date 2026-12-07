import { createContext, PropsWithChildren, useContext, useState } from "react";

// 1. Shared Props: o que o contexto oferece a quem consumir
export type Theme = "light" | "dark";

export interface ThemeContextProps {
  theme: Theme;
  toggleTheme: () => void;
}

// 2. createContext: o contexto começa vazio; quem preenche é o Provider
export const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

// 3. Provider: guarda o estado do tema e entrega tudo à árvore abaixo dele
export default function ThemeContextProvider({ children }: PropsWithChildren) {
  const [theme, setTheme] = useState<Theme>("light");

  const themeContext: ThemeContextProps = {
    theme,
    toggleTheme: () => {
      setTheme(theme === "light" ? "dark" : "light");
    },
  };

  return <ThemeContext.Provider value={themeContext}>{children}</ThemeContext.Provider>;
}

// 4. Consumer Hook: atalho para ler o contexto, com aviso se faltar o Provider
export function useTheme() {
  const context = useContext(ThemeContext);

  if (context === undefined) {
    throw new Error("useTheme deve ser usado dentro de um ThemeContextProvider!");
  }

  return context;
}
