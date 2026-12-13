import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // GitHub Pages serves the site from /<repo-name>/, so asset URLs must be relative.
  base: './',
  plugins: [react()],
});
