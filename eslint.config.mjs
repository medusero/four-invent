import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig([
    ...tseslint.configs.strictTypeChecked,
    {
        ignores: ["dist/"],
    },
    {
        languageOptions: {
            parserOptions: {
                projectService: {
                    allowDefaultProject: ["eslint.config.*"],
                },
            },
        },
    },
    {
        files: ["**/*.ts", "**/*.tsx"],
        rules: {
            "@typescript-eslint/consistent-type-imports": "error",
            "@typescript-eslint/consistent-type-assertions": [
                "error",
                {
                    assertionStyle: "never",
                },
            ],
        },
    },
    {
        files: ["**/*.test.ts"],
        rules: {
            "@typescript-eslint/no-floating-promises": [
                "error",
                {
                    allowForKnownSafeCalls: [
                        {
                            from: "package",
                            name: ["suite", "test"],
                            package: "node:test",
                        },
                    ],
                },
            ],
        },
    },
]);
