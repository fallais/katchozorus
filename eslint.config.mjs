import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

const layer = (name) => [`@/${name}`, `@/${name}/**`, `**/${name}/**`];
const frameworks = [
  "phaser",
  "react",
  "react-dom",
  "next",
  "next/**",
  "drizzle-orm",
  "drizzle-orm/**",
  "better-auth",
  "better-auth/**",
  "zod",
  "postgres",
];

const restrict = (files, layers, packages = []) => ({
  files,
  rules: {
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            group: layers.flatMap(layer),
            message: "Clean Architecture: dependencies must point inward.",
          },
          ...(packages.length > 0
            ? [{ group: packages, message: "This layer must stay framework-free." }]
            : []),
        ],
      },
    ],
  },
});

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-non-null-assertion": "error",
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_", ignoreRestSiblings: true },
      ],
      eqeqeq: ["error", "always"],
      "no-console": ["error", { allow: ["warn", "error"] }],
    },
  },
  restrict(
    ["src/domain/**"],
    ["application", "infrastructure", "presentation", "content", "composition", "app"],
    frameworks,
  ),
  restrict(
    ["src/content/**"],
    ["application", "infrastructure", "presentation", "composition", "app"],
    frameworks,
  ),
  restrict(
    ["src/application/**"],
    ["infrastructure", "presentation", "composition", "app"],
    frameworks,
  ),
  restrict(["src/infrastructure/**"], ["presentation", "composition", "app"]),
  restrict(["src/presentation/**"], ["infrastructure", "composition", "app"]),
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "dist/**",
    "next-env.d.ts",
    "public/**",
    "src/infrastructure/db/migrations/**",
  ]),
]);

export default eslintConfig;
