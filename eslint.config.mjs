import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";

export default tseslint.config(
  { ignores: ["dist/**", "node_modules/**", "packs/**"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["src/**/*.{ts,tsx}", "tools/**/*.mjs", "build.mjs"],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", ignoreRestSiblings: true }],
    },
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    plugins: { "react-hooks": reactHooks },
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
    },
  },
  {
    // G1 zero-SQL boundary: views and themes consume src/core/ports only.
    files: ["src/views/**/*.{ts,tsx}", "src/shell/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "**/core/store",
                "**/core/db",
                "**/core/instance",
                "**/core/queries",
                "**/core/sessions",
                "**/core/packio",
                "**/core/workstate",
                "**/core/assets",
                "**/core/hash",
                "**/core/routing",
              ],
              message:
                "G1 boundary: views and themes must access data and acts only through src/core/ports.",
            },
          ],
        },
      ],
      "no-restricted-syntax": [
        "error",
        {
          selector: "MemberExpression[object.name='store'][property.name='db']",
          message: "G1 boundary: direct store.db access is forbidden under src/views/** and src/shell/**.",
        },
        {
          selector: "MemberExpression[property.name=/^(query|queryOne)$/]",
          message: "G1 boundary: direct db.query / db.queryOne calls are forbidden under src/views/** and src/shell/**.",
        },
      ],
    },
  }
);
