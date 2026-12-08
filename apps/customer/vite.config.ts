import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  base: './',
  build: {
    // Transpile to ES2015 so older Android WebViews and LINE browser can run the app
    target: 'es2015',
    rollupOptions: {
      input: {
        app: path.resolve(__dirname, 'index.html'),
        'landing-theme': path.resolve(__dirname, 'src/landing-theme.ts'),
      },
      output: {
        entryFileNames: ({ name }) =>
          name === 'landing-theme' ? 'landing-theme.js' : 'assets/[name]-[hash].js',
      },
    },
  },
  publicDir: path.resolve(__dirname, '../../public'),
  resolve: {
    alias: {
      '@app/supabase': path.resolve(__dirname, '../../libs/supabase/client.ts'),
      axios: 'axios',
    },
  },
  server: {
    headers: {
      'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
    },
  },
});
