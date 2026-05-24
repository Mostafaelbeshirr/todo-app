import { Moon, Sun } from "lucide-react";
import { useContext } from "react";
import ThemeContext from "../context/ThemeContext";

export default function ToggleTheme(){
    const {dark, setDark} = useContext(ThemeContext)
    return (
        <button 
        onClick={() => setDark((prev) => !prev)}
        className="hover:bg-gray-200 dark:hover:bg-gray-700 p-2 rounded-full cursor-pointer transition-all duration-300">
            {dark ? (
                <Sun size={20}
                className="text-yellow-400"/>
            ) : (
                <Moon size={20}
                className="text-gray-700"/>
            )
            }
        </button>
    )
}