// vite.config.js
import { defineConfig } from "file:///D:/Home%20Button/hrms-develop/hrms-develop/frontend/node_modules/vite/dist/node/index.js";
import vue from "file:///D:/Home%20Button/hrms-develop/hrms-develop/frontend/node_modules/@vitejs/plugin-vue/dist/index.mjs";
import { VitePWA } from "file:///D:/Home%20Button/hrms-develop/hrms-develop/frontend/node_modules/vite-plugin-pwa/dist/index.js";
import frappeui from "file:///D:/Home%20Button/hrms-develop/hrms-develop/frontend/node_modules/frappe-ui/vite.js";
import path from "path";
import fs from "fs";
var __vite_injected_original_dirname = "D:\\Home Button\\hrms-develop\\hrms-develop\\frontend";
var vite_config_default = defineConfig({
  server: {
    port: 8080,
    proxy: getProxyOptions(),
    allowedHosts: true
  },
  plugins: [
    vue(),
    frappeui(),
    VitePWA({
      registerType: "autoUpdate",
      strategies: "injectManifest",
      injectRegister: null,
      devOptions: {
        enabled: true
      },
      manifest: {
        display: "standalone",
        name: "Home Button HR",
        short_name: "Home Button HR",
        start_url: "/hrms",
        description: "Everyday HR & Payroll operations at your fingertips",
        theme_color: "#ffffff",
        icons: [
          {
            src: "/assets/hrms/manifest/manifest-icon-192.maskable.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any"
          },
          {
            src: "/assets/hrms/manifest/manifest-icon-192.maskable.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "maskable"
          },
          {
            src: "/assets/hrms/manifest/manifest-icon-512.maskable.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any"
          },
          {
            src: "/assets/hrms/manifest/manifest-icon-512.maskable.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable"
          }
        ]
      }
    })
  ],
  resolve: {
    alias: {
      "@": path.resolve(__vite_injected_original_dirname, "src")
    }
  },
  build: {
    outDir: "../hrms/public/frontend",
    emptyOutDir: true,
    target: "es2015",
    commonjsOptions: {
      include: [/tailwind.config.js/, /node_modules/]
    },
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          "frappe-ui": ["frappe-ui"]
        }
      }
    }
  },
  optimizeDeps: {
    include: [
      "frappe-ui > feather-icons",
      "showdown",
      "tailwind.config.js",
      "engine.io-client"
    ]
  }
});
function getProxyOptions() {
  const config = getCommonSiteConfig();
  const webserver_port = config ? config.webserver_port : 8e3;
  if (!config) {
    console.log("No common_site_config.json found, using default port 8000");
  }
  return {
    "^/(app|login|api|assets|files|private)": {
      target: `http://127.0.0.1:${webserver_port}`,
      ws: true,
      router: function(req) {
        const site_name = req.headers.host.split(":")[0];
        console.log(`Proxying ${req.url} to ${site_name}:${webserver_port}`);
        return `http://${site_name}:${webserver_port}`;
      }
    }
  };
}
function getCommonSiteConfig() {
  let currentDir = path.resolve(".");
  while (currentDir !== "/") {
    if (fs.existsSync(path.join(currentDir, "sites")) && fs.existsSync(path.join(currentDir, "apps"))) {
      let configPath = path.join(currentDir, "sites", "common_site_config.json");
      if (fs.existsSync(configPath)) {
        return JSON.parse(fs.readFileSync(configPath));
      }
      return null;
    }
    currentDir = path.resolve(currentDir, "..");
  }
  return null;
}
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJEOlxcXFxIb21lIEJ1dHRvblxcXFxocm1zLWRldmVsb3BcXFxcaHJtcy1kZXZlbG9wXFxcXGZyb250ZW5kXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJEOlxcXFxIb21lIEJ1dHRvblxcXFxocm1zLWRldmVsb3BcXFxcaHJtcy1kZXZlbG9wXFxcXGZyb250ZW5kXFxcXHZpdGUuY29uZmlnLmpzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9EOi9Ib21lJTIwQnV0dG9uL2hybXMtZGV2ZWxvcC9ocm1zLWRldmVsb3AvZnJvbnRlbmQvdml0ZS5jb25maWcuanNcIjtpbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tIFwidml0ZVwiXG5pbXBvcnQgdnVlIGZyb20gXCJAdml0ZWpzL3BsdWdpbi12dWVcIlxuaW1wb3J0IHsgVml0ZVBXQSB9IGZyb20gXCJ2aXRlLXBsdWdpbi1wd2FcIlxuaW1wb3J0IGZyYXBwZXVpIGZyb20gXCJmcmFwcGUtdWkvdml0ZVwiXG5cbmltcG9ydCBwYXRoIGZyb20gXCJwYXRoXCJcbmltcG9ydCBmcyBmcm9tIFwiZnNcIlxuXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xuXHRzZXJ2ZXI6IHtcblx0XHRwb3J0OiA4MDgwLFxuXHRcdHByb3h5OiBnZXRQcm94eU9wdGlvbnMoKSxcblx0XHRhbGxvd2VkSG9zdHM6IHRydWUsXG5cdH0sXG5cdHBsdWdpbnM6IFtcblx0XHR2dWUoKSxcblx0XHRmcmFwcGV1aSgpLFxuXHRcdFZpdGVQV0Eoe1xuXHRcdFx0cmVnaXN0ZXJUeXBlOiBcImF1dG9VcGRhdGVcIixcblx0XHRcdHN0cmF0ZWdpZXM6IFwiaW5qZWN0TWFuaWZlc3RcIixcblx0XHRcdGluamVjdFJlZ2lzdGVyOiBudWxsLFxuXHRcdFx0ZGV2T3B0aW9uczoge1xuXHRcdFx0XHRlbmFibGVkOiB0cnVlLFxuXHRcdFx0fSxcblx0XHRcdG1hbmlmZXN0OiB7XG5cdFx0XHRcdGRpc3BsYXk6IFwic3RhbmRhbG9uZVwiLFxuXHRcdFx0XHRuYW1lOiBcIkhvbWUgQnV0dG9uIEhSXCIsXG5cdFx0XHRcdHNob3J0X25hbWU6IFwiSG9tZSBCdXR0b24gSFJcIixcblx0XHRcdFx0c3RhcnRfdXJsOiBcIi9ocm1zXCIsXG5cdFx0XHRcdGRlc2NyaXB0aW9uOiBcIkV2ZXJ5ZGF5IEhSICYgUGF5cm9sbCBvcGVyYXRpb25zIGF0IHlvdXIgZmluZ2VydGlwc1wiLFxuXHRcdFx0XHR0aGVtZV9jb2xvcjogXCIjZmZmZmZmXCIsXG5cdFx0XHRcdGljb25zOiBbXG5cdFx0XHRcdFx0e1xuXHRcdFx0XHRcdFx0c3JjOiBcIi9hc3NldHMvaHJtcy9tYW5pZmVzdC9tYW5pZmVzdC1pY29uLTE5Mi5tYXNrYWJsZS5wbmdcIixcblx0XHRcdFx0XHRcdHNpemVzOiBcIjE5MngxOTJcIixcblx0XHRcdFx0XHRcdHR5cGU6IFwiaW1hZ2UvcG5nXCIsXG5cdFx0XHRcdFx0XHRwdXJwb3NlOiBcImFueVwiLFxuXHRcdFx0XHRcdH0sXG5cdFx0XHRcdFx0e1xuXHRcdFx0XHRcdFx0c3JjOiBcIi9hc3NldHMvaHJtcy9tYW5pZmVzdC9tYW5pZmVzdC1pY29uLTE5Mi5tYXNrYWJsZS5wbmdcIixcblx0XHRcdFx0XHRcdHNpemVzOiBcIjE5MngxOTJcIixcblx0XHRcdFx0XHRcdHR5cGU6IFwiaW1hZ2UvcG5nXCIsXG5cdFx0XHRcdFx0XHRwdXJwb3NlOiBcIm1hc2thYmxlXCIsXG5cdFx0XHRcdFx0fSxcblx0XHRcdFx0XHR7XG5cdFx0XHRcdFx0XHRzcmM6IFwiL2Fzc2V0cy9ocm1zL21hbmlmZXN0L21hbmlmZXN0LWljb24tNTEyLm1hc2thYmxlLnBuZ1wiLFxuXHRcdFx0XHRcdFx0c2l6ZXM6IFwiNTEyeDUxMlwiLFxuXHRcdFx0XHRcdFx0dHlwZTogXCJpbWFnZS9wbmdcIixcblx0XHRcdFx0XHRcdHB1cnBvc2U6IFwiYW55XCIsXG5cdFx0XHRcdFx0fSxcblx0XHRcdFx0XHR7XG5cdFx0XHRcdFx0XHRzcmM6IFwiL2Fzc2V0cy9ocm1zL21hbmlmZXN0L21hbmlmZXN0LWljb24tNTEyLm1hc2thYmxlLnBuZ1wiLFxuXHRcdFx0XHRcdFx0c2l6ZXM6IFwiNTEyeDUxMlwiLFxuXHRcdFx0XHRcdFx0dHlwZTogXCJpbWFnZS9wbmdcIixcblx0XHRcdFx0XHRcdHB1cnBvc2U6IFwibWFza2FibGVcIixcblx0XHRcdFx0XHR9LFxuXHRcdFx0XHRdLFxuXHRcdFx0fSxcblx0XHR9KSxcblx0XSxcblx0cmVzb2x2ZToge1xuXHRcdGFsaWFzOiB7XG5cdFx0XHRcIkBcIjogcGF0aC5yZXNvbHZlKF9fZGlybmFtZSwgXCJzcmNcIiksXG5cdFx0fSxcblx0fSxcblx0YnVpbGQ6IHtcblx0XHRvdXREaXI6IFwiLi4vaHJtcy9wdWJsaWMvZnJvbnRlbmRcIixcblx0XHRlbXB0eU91dERpcjogdHJ1ZSxcblx0XHR0YXJnZXQ6IFwiZXMyMDE1XCIsXG5cdFx0Y29tbW9uanNPcHRpb25zOiB7XG5cdFx0XHRpbmNsdWRlOiBbL3RhaWx3aW5kLmNvbmZpZy5qcy8sIC9ub2RlX21vZHVsZXMvXSxcblx0XHR9LFxuXHRcdHNvdXJjZW1hcDogdHJ1ZSxcblx0XHRyb2xsdXBPcHRpb25zOiB7XG5cdFx0XHRvdXRwdXQ6IHtcblx0XHRcdFx0bWFudWFsQ2h1bmtzOiB7XG5cdFx0XHRcdFx0XCJmcmFwcGUtdWlcIjogW1wiZnJhcHBlLXVpXCJdLFxuXHRcdFx0XHR9LFxuXHRcdFx0fSxcblx0XHR9LFxuXHR9LFxuXHRvcHRpbWl6ZURlcHM6IHtcblx0XHRpbmNsdWRlOiBbXG5cdFx0XHRcImZyYXBwZS11aSA+IGZlYXRoZXItaWNvbnNcIixcblx0XHRcdFwic2hvd2Rvd25cIixcblx0XHRcdFwidGFpbHdpbmQuY29uZmlnLmpzXCIsXG5cdFx0XHRcImVuZ2luZS5pby1jbGllbnRcIixcblx0XHRdLFxuXHR9LFxufSlcblxuZnVuY3Rpb24gZ2V0UHJveHlPcHRpb25zKCkge1xuXHRjb25zdCBjb25maWcgPSBnZXRDb21tb25TaXRlQ29uZmlnKClcblx0Y29uc3Qgd2Vic2VydmVyX3BvcnQgPSBjb25maWcgPyBjb25maWcud2Vic2VydmVyX3BvcnQgOiA4MDAwXG5cdGlmICghY29uZmlnKSB7XG5cdFx0Y29uc29sZS5sb2coXCJObyBjb21tb25fc2l0ZV9jb25maWcuanNvbiBmb3VuZCwgdXNpbmcgZGVmYXVsdCBwb3J0IDgwMDBcIilcblx0fVxuXHRyZXR1cm4ge1xuXHRcdFwiXi8oYXBwfGxvZ2lufGFwaXxhc3NldHN8ZmlsZXN8cHJpdmF0ZSlcIjoge1xuXHRcdFx0dGFyZ2V0OiBgaHR0cDovLzEyNy4wLjAuMToke3dlYnNlcnZlcl9wb3J0fWAsXG5cdFx0XHR3czogdHJ1ZSxcblx0XHRcdHJvdXRlcjogZnVuY3Rpb24gKHJlcSkge1xuXHRcdFx0XHRjb25zdCBzaXRlX25hbWUgPSByZXEuaGVhZGVycy5ob3N0LnNwbGl0KFwiOlwiKVswXVxuXHRcdFx0XHRjb25zb2xlLmxvZyhgUHJveHlpbmcgJHtyZXEudXJsfSB0byAke3NpdGVfbmFtZX06JHt3ZWJzZXJ2ZXJfcG9ydH1gKVxuXHRcdFx0XHRyZXR1cm4gYGh0dHA6Ly8ke3NpdGVfbmFtZX06JHt3ZWJzZXJ2ZXJfcG9ydH1gXG5cdFx0XHR9LFxuXHRcdH0sXG5cdH1cbn1cblxuZnVuY3Rpb24gZ2V0Q29tbW9uU2l0ZUNvbmZpZygpIHtcblx0bGV0IGN1cnJlbnREaXIgPSBwYXRoLnJlc29sdmUoXCIuXCIpXG5cdC8vIHRyYXZlcnNlIHVwIHRpbGwgd2UgZmluZCBmcmFwcGUtYmVuY2ggd2l0aCBzaXRlcyBkaXJlY3Rvcnlcblx0d2hpbGUgKGN1cnJlbnREaXIgIT09IFwiL1wiKSB7XG5cdFx0aWYgKFxuXHRcdFx0ZnMuZXhpc3RzU3luYyhwYXRoLmpvaW4oY3VycmVudERpciwgXCJzaXRlc1wiKSkgJiZcblx0XHRcdGZzLmV4aXN0c1N5bmMocGF0aC5qb2luKGN1cnJlbnREaXIsIFwiYXBwc1wiKSlcblx0XHQpIHtcblx0XHRcdGxldCBjb25maWdQYXRoID0gcGF0aC5qb2luKGN1cnJlbnREaXIsIFwic2l0ZXNcIiwgXCJjb21tb25fc2l0ZV9jb25maWcuanNvblwiKVxuXHRcdFx0aWYgKGZzLmV4aXN0c1N5bmMoY29uZmlnUGF0aCkpIHtcblx0XHRcdFx0cmV0dXJuIEpTT04ucGFyc2UoZnMucmVhZEZpbGVTeW5jKGNvbmZpZ1BhdGgpKVxuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIG51bGxcblx0XHR9XG5cdFx0Y3VycmVudERpciA9IHBhdGgucmVzb2x2ZShjdXJyZW50RGlyLCBcIi4uXCIpXG5cdH1cblx0cmV0dXJuIG51bGxcbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBaVYsU0FBUyxvQkFBb0I7QUFDOVcsT0FBTyxTQUFTO0FBQ2hCLFNBQVMsZUFBZTtBQUN4QixPQUFPLGNBQWM7QUFFckIsT0FBTyxVQUFVO0FBQ2pCLE9BQU8sUUFBUTtBQU5mLElBQU0sbUNBQW1DO0FBUXpDLElBQU8sc0JBQVEsYUFBYTtBQUFBLEVBQzNCLFFBQVE7QUFBQSxJQUNQLE1BQU07QUFBQSxJQUNOLE9BQU8sZ0JBQWdCO0FBQUEsSUFDdkIsY0FBYztBQUFBLEVBQ2Y7QUFBQSxFQUNBLFNBQVM7QUFBQSxJQUNSLElBQUk7QUFBQSxJQUNKLFNBQVM7QUFBQSxJQUNULFFBQVE7QUFBQSxNQUNQLGNBQWM7QUFBQSxNQUNkLFlBQVk7QUFBQSxNQUNaLGdCQUFnQjtBQUFBLE1BQ2hCLFlBQVk7QUFBQSxRQUNYLFNBQVM7QUFBQSxNQUNWO0FBQUEsTUFDQSxVQUFVO0FBQUEsUUFDVCxTQUFTO0FBQUEsUUFDVCxNQUFNO0FBQUEsUUFDTixZQUFZO0FBQUEsUUFDWixXQUFXO0FBQUEsUUFDWCxhQUFhO0FBQUEsUUFDYixhQUFhO0FBQUEsUUFDYixPQUFPO0FBQUEsVUFDTjtBQUFBLFlBQ0Ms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
