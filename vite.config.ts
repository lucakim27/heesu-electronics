import { fileURLToPath, URL } from "node:url";
import { defineConfig, type Plugin } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";

const devLogout = (): Plugin => ({
  name: "dev-logout",
  configureServer(server) {
    server.middlewares.use("/api/auth/logout", (req, res) => {
      if (req.method !== "POST") {
        res.statusCode = 405;
        res.end();
        return;
      }
      const expire = (name: string) =>
        `${name}=; Path=/; Max-Age=0; HttpOnly; Secure`;
      res.setHeader("Set-Cookie", [
        expire("accessToken"),
        expire("refreshToken"),
      ]);
      res.statusCode = 204;
      res.end();
    });
  },
});

export default defineConfig({
  plugins: [vue(), vueDevTools(), devLogout()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./source", import.meta.url)),
    },
  },
  server: {
    proxy: {
      "/api": {
        target: "https://dummyjson.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
        cookieDomainRewrite: "", // drop the dummyjson.com domain so localhost accepts the cookie
      },
    },
  },
});
