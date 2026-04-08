import { defineConfig, type AliasOptions } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from "@tailwindcss/vite";
import path from 'path';

const root = path.resolve(__dirname, "src");

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": root,
      "@assets": path.resolve(root, "assets"),
      "@layout": path.resolve(root, "layout"),
      "@sections": path.resolve(root, "sections"),
    } as AliasOptions
  }
})
