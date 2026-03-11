import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
  ],
  build: {
    // Code splitting for better performance
    rollupOptions: {
      output: {
        manualChunks: {
          // Split vendor libraries into separate chunks
          'react-vendor': ['react', 'react-dom'],
          'recharts-vendor': ['recharts'],
          'date-vendor': ['date-fns'],
        },
      },
    },
    // Increase warning limit slightly
    chunkSizeWarningLimit: 600,
  },
})
