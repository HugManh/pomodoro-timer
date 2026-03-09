import js from '@eslint/js';
import html from 'eslint-plugin-html';

export default [
    js.configs.recommended,
    {
        files: ['**/*.js'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: {
                // Browser globals
                window: 'readonly',
                document: 'readonly',
                AudioContext: 'readonly',
                webkitAudioContext: 'readonly',
                setInterval: 'readonly',
                clearInterval: 'readonly',
                Math: 'readonly',
                console: 'readonly',
                // Node/Electron main process globals
                require: 'readonly',
                module: 'readonly',
                process: 'readonly',
                __dirname: 'readonly',
            }
        },
        plugins: {
            html
        },
        rules: {
            'no-unused-vars': 'warn',
            'no-undef': 'error',
            'semi': ['error', 'always'],
            'quotes': ['error', 'single'],
            'no-console': 'off', // Usually acceptable for simple Electron/Web apps
        }
    },
    {
        files: ['**/*.html'],
        plugins: {
            html
        }
    }
];
