'use client'

import { useTheme } from "@/src/providers/CustomTheme"
import { MdDarkMode, MdLightMode } from "react-icons/md"

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme()
  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full transition duration-300 hover:scale-110"
    >
      {theme === "light" ? (
        <MdLightMode className="text-[#EE1B1E] text-2xl" />
      ) : (
        <MdDarkMode className="text-[#EE1B1E] text-2xl" />
      )}
    </button>

   
  )
}

export default ThemeToggle
