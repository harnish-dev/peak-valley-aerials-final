import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Target modern browsers for smaller bundles
    target: 'es2020',
    // Increase warning threshold since we have legit large chunks
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor: React core
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          // Vendor: UI library
          'vendor-radix': [
            '@radix-ui/react-accordion',
            '@radix-ui/react-dialog',
            '@radix-ui/react-dropdown-menu',
            '@radix-ui/react-popover',
            '@radix-ui/react-tabs',
            '@radix-ui/react-tooltip',
            '@radix-ui/react-switch',
            '@radix-ui/react-select',
          ],
          // Map library (heavy, lazy-loaded pages only)
          'vendor-leaflet': ['leaflet', 'react-leaflet'],
          // Lightbox (lazy-loaded on demand)
          'vendor-lightbox': ['yet-another-react-lightbox'],
          // Supabase client
          'vendor-supabase': ['@supabase/supabase-js'],
          
        },
      },
    },
    // CSS code splitting
    cssCodeSplit: true,
    // Use esbuild for minification (bundled with Vite, faster than terser)
    minify: 'esbuild',
  },
}));
