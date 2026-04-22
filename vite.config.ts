import {
    fileURLToPath,
    URL
} from 'node:url';

import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueDevTools from 'vite-plugin-vue-devtools';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';

const dirname = fileURLToPath(new URL('.', import.meta.url));

function getAliases(...input: ([string, string])[]): Record<string, string> {
    return Object.fromEntries(
        input.map(
            ([aliasName, aliasPath]) =>
                [aliasName, path.resolve(dirname, aliasPath)]
        )
    );
}

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        vue(),
        vueDevTools(),
        tailwindcss(),
    ],
    resolve: {
        alias: getAliases(
            ['~', './src'],
            ['~components', './src/components'],
            ['~assets', './src/assets'],
            ['~types', './src/types'],
            ['~utils', './src/utils'],
            ['~api', './src/api'],
            ['~blocks', './src/blocks'],
        )
    },
});

