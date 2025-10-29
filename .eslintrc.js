/** @type {import("eslint").Linter.Config} */
module.exports = {
  root: true,
  extends: ["next/core-web-vitals", "plugin:tailwindcss/recommended"],
  plugins: ["tailwindcss"],
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module"
  },
  rules: {
    "tailwindcss/no-custom-classname": "off",
    "@next/next/no-img-element": "off",
    "react/jsx-max-depth": [
      "warn",
      {
        max: 6
      }
    ]
  }
};
