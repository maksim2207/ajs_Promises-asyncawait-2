import js from "@eslint/js"
import globals from "globals"

export default [
  js.configs.recommended, // <--- Добавь эту строку
  {
    languageOptions: { globals: globals.browser },
    files: ["*.js", "*.mjs", "*.cjs"],
    rules: {
  
      "no-unused-vars": "warn"
    },
  },
]
