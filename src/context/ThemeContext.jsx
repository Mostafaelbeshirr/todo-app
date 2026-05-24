import { createContext } from "react";

const ThemeContext = createContext({
    dark: false,
    setDark: () => {}
})

export default ThemeContext;
