import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  server: { host: '127.0.0.1', port: 4321, strictPort: true },
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        onTrack: resolve(import.meta.dirname, 'on-track.html'),
        offTrack: resolve(import.meta.dirname, 'off-track.html'),
      },
    },
  },
});
