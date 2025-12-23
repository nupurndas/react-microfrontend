import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "hostApp",
      remotes: {
         ordersApp: {
          external: "http://localhost:4173/assets/remoteEntry.js",
          format: "esm"
        },
        usersApp: {
          external: "http://localhost:4174/assets/remoteEntry.js",
          format: "esm"
        }
      },
      shared: {
        react: { singleton: true },
        "react-dom": { singleton: true }
      }
    }),
  ],
  build: {
    target: "esnext"
  },
  optimizeDeps: {
    exclude: ["ordersApp", "usersApp"]
  }
});
