import eslint from '@eslint/js';
import tsEslint from 'typescript-eslint';
import globals from 'globals';
import unusedImports from 'eslint-plugin-unused-imports';
import stylistic from '@stylistic/eslint-plugin';
import pluginVue from 'eslint-plugin-vue';
import vueParser from 'vue-eslint-parser';
import { defineConfig } from 'eslint/config';

const INDENT = 4;
const MAX_LEN_RULE = {
    code: 120,
    ignoreComments: true,
    ignoreTrailingComments: true,
    ignoreUrls: true,
    ignoreStrings: true,
    ignoreTemplateLiterals: true,
    ignoreRegExpLiterals: true,
};

const typescriptRules = {
    '@typescript-eslint/consistent-type-imports': 'error',
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/naming-convention': [
        'error',
        {
            selector: 'variable',
            format: [
                'camelCase',
                'PascalCase',
                'UPPER_CASE'
            ],
        },
        {
            selector: 'function',
            format: ['camelCase', 'PascalCase'],
        },
        {
            selector: 'typeLike',
            format: ['PascalCase', 'UPPER_CASE'],
        },
    ],
    '@typescript-eslint/no-empty-object-type': 'off',
    '@typescript-eslint/no-unused-vars': ['warn',
        {
            argsIgnorePattern: '^_',
            varsIgnorePattern: '^_',
            caughtErrorsIgnorePattern: '^_'
        }],
};

const coreRules = {
    'no-void': ['error', { allowAsStatement: true }],
    'no-console': 'warn',
    'no-unused-vars': 'off',
};

const pluginRules = {
    'unused-imports/no-unused-imports': 'error',
};

const stylisticRules = {
    '@stylistic/indent': [
        'error',
        INDENT,
        { SwitchCase: 1 }
    ],
    '@stylistic/semi': ['error', 'always'],
    '@stylistic/comma-spacing': ['error',
        {
            before: false,
            after: true
        }],
    '@stylistic/linebreak-style': ['error', 'unix'],
    '@stylistic/quotes': ['error', 'single'],
    '@stylistic/max-len': ['error', MAX_LEN_RULE],
    '@stylistic/object-curly-newline': ['error',
        {
            minProperties: 2,
            multiline: true,
            consistent: true
        }],
    '@stylistic/object-property-newline': 'error',
    '@stylistic/array-bracket-newline': ['error', { minItems: 3 }],
    '@stylistic/array-element-newline': ['error',
        {
            minItems: 3,
            multiline: true
        }],
    '@stylistic/object-curly-spacing': ['error', 'always'],
    '@stylistic/keyword-spacing': ['error',
        {
            before: true,
            after: true
        }],
    '@stylistic/key-spacing': ['error',
        {
            beforeColon: false,
            afterColon: true,
            mode: 'strict'
        }],
    '@stylistic/no-multi-spaces': 'error',
};

const vueRules = {
    'vue/multi-word-component-names': 'off',
    'vue/no-unused-vars': 'warn',
    'vue/html-indent': ['error', INDENT],
    'vue/max-attributes-per-line': ['error',
        {
            singleline: { max: 3 },
            multiline: { max: 1 },
        }],
    'vue/html-self-closing': ['error',
        {
            html: {
                void: 'always',
                normal: 'always',
                component: 'always'
            },
            svg: 'always',
            math: 'always',
        }],
    'vue/component-api-style': ['error', ['script-setup', 'composition']],
    'vue/component-name-in-template-casing': ['error', 'PascalCase'],
    'vue/html-closing-bracket-newline': ['error',
        {
            singleline: 'never',
            multiline: 'always'
        }],
    'vue/html-closing-bracket-spacing': ['error',
        {
            startTag: 'never',
            endTag: 'never',
            selfClosingTag: 'always'
        }],
    'vue/first-attribute-linebreak': ['error',
        {
            singleline: 'beside',
            multiline: 'below'
        }],
    'vue/block-order': ['error',
        {
            'order': [
                'script',
                'template',
                'style'
            ]
        }],
    'vue/max-len': ['error',
        {
            ...MAX_LEN_RULE,
            ignoreHTMLAttributeValues: true,
            ignoreHTMLTextContents: true,
        }],
    'vue/no-empty-component-block': 'error'
};

export default defineConfig(
    eslint.configs.recommended,
    ...tsEslint.configs.recommended,
    ...pluginVue.configs['flat/recommended'],
    {
        ignores: [
            '**/dist/**',
            '**/dist-ssr/**',
            '**/coverage/**',
            'node_modules/**'
        ],
    },
    {
        name: 'app-files',
        files: ['**/*.{vue,tsx,jsx,ts,mts,js,mjs}'],
        languageOptions: {
            parser: vueParser,
            ecmaVersion: 2023,
            globals: {
                ...globals.browser,
            },
            parserOptions: {
                parser: tsEslint.parser,
                project: ['./tsconfig.app.json', './tsconfig.node.json'],
                extraFileExtensions: ['.vue'],
            },
        },
        plugins: {
            '@stylistic': stylistic,
            'unused-imports': unusedImports,
        },
        rules: {
            ...typescriptRules,
            ...coreRules,
            ...pluginRules,
            ...stylisticRules,
            ...vueRules,
        },
    },
    {
        name: 'vue-files',
        files: ['**/*.vue'],
        rules: {
            '@stylistic/max-len': 'off',
        },
    },
);
