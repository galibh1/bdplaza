import js from "@eslint/js";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import tailwind from "eslint-plugin-tailwindcss";
import tseslint from "typescript-eslint";

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    plugins: {
      react,
      "react-hooks": reactHooks,
      tailwindcss: tailwind,
    },
    rules: {
      // React
      "react/react-in-jsx-scope": "off",

      // Tailwind — TURN OFF noisy suggestions
      "tailwindcss/suggestCanonicalClasses": "off",
      "tailwindcss/classnames-order": "off",
      "tailwindcss/enforces-shorthand": "off",
      "tailwindcss/migration-from-tailwind-2": "off",
      "tailwindcss/no-custom-classname": "off",
    },
    settings: {
      react: {
        version: "detect",
      },
    },
  },
];
