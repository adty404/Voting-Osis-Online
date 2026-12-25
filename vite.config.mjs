import { defineConfig } from 'vite';

// Builds the same files Laravel Mix produced: `--mode laravel` writes
// public/js/laravel.app.js and `--mode oneui` writes public/js/oneui.app.js.
export default defineConfig(({ mode }) => ({
    base: './',
    publicDir: false,
    resolve: { alias: { vue: 'vue/dist/vue.esm-bundler.js' } },
    define: {
        __VUE_OPTIONS_API__: true,
        __VUE_PROD_DEVTOOLS__: false,
        __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false,
    },
    build: {
        outDir: 'public',
        emptyOutDir: false,
        rolldownOptions: {
            input: `resources/assets/js/${mode}/app.js`,
            // The jQuery plugins expect a global jQuery, which Mix used to provide.
            transform: { inject: { $: 'jquery', jQuery: 'jquery' } },
            output: { format: 'iife', name: mode === 'oneui' ? 'OneUIApp' : undefined, entryFileNames: `js/${mode}.app.js` },
        },
    },
}));
