import {defineConfig} from "vite";
import {publicFileCount} from "./vite-plugin/vite-plugin-file-count.ts";
import InlineEnum from 'unplugin-inline-enum/vite';

const host = process.env.TAURI_DEV_HOST;

export default defineConfig({
    clearScreen: false,
    server: {
        port: 1420,
        strictPort: true,
        host: host || false,
        hmr: host
            ? {
                protocol: "ws",
                host,
                port: 1421,
                overlay: false,
            }
            : undefined,
        watch: {
            ignored: ["**/src-tauri/**"],
        },
    },
    build: {
        minify: 'oxc',
        rolldownOptions: {
            output: {
                minify: {
                    compress: {
                        dropConsole: true,
                    }
                }
            },
        },
        modulePreload: {polyfill: false},
        reportCompressedSize: false,
        sourcemap: false,
    },
    define: {},
    plugins: [
        publicFileCount({
            dir: 'img/audio/cover',
            defineKey: '__INNER_COVER_COUNT__',
        }),
        InlineEnum()
    ],
});
