// module.exports = {
//   root: true,
//   env: {
//     es6: true,
//     node: true,
//   },
//   extends: [
//     "eslint:recommended",
//     "plugin:import/errors",
//     "plugin:import/warnings",
//     "plugin:import/typescript",
//     "google",
//     "plugin:@typescript-eslint/recommended",
//   ],
//   parser: "@typescript-eslint/parser",
//   parserOptions: {
//     project: ["tsconfig.json", "tsconfig.dev.json"],
//     sourceType: "module",
//   },
//   ignorePatterns: [
//     "/lib/**/*", // Ignore built files.
//     "/generated/**/*", // Ignore generated files.
//   ],
//   plugins: [
//     "@typescript-eslint",
//     "import",
//   ],
//   rules: {
//     "quotes": ["error", "double"],
//     "import/no-unresolved": 0,
//     "indent": ["error", 2],

//     // Relax style rules that are blocking deployment
//     "max-len": "off",
//     "require-jsdoc": "off",
//     "@typescript-eslint/no-explicit-any": "off",
//   },
// };










module.exports = {
  root: true,
  env: {
    es6: true,
    node: true,
  },
  extends: [
    "eslint:recommended",
    "plugin:import/errors",
    "plugin:import/warnings",
    "plugin:import/typescript",
    "plugin:@typescript-eslint/recommended",
  ],
  parser: "@typescript-eslint/parser",
  parserOptions: {
    project: ["tsconfig.json", "tsconfig.dev.json"],
    // Anchor tsconfig resolution to the functions directory
    tsconfigRootDir: __dirname,
    sourceType: "module",
  },
  ignorePatterns: [
    "/lib/**/*",
    "/generated/**/*",
    ".eslintrc.js",
  ],
  plugins: [
    "@typescript-eslint",
    "import",
  ],
  rules: {
    // Disable strict formatting rules so ESLint only flags real bugs
    "quotes": "off",
    "indent": "off",
    "import/no-unresolved": 0,
    "@typescript-eslint/no-explicit-any": "off",
    "@typescript-eslint/no-unused-vars": ["warn", { "argsIgnorePattern": "^_" }],
  },
};