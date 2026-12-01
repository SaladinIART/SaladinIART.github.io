import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { RND_LOG_PUBLISHED } from "./src/rnd-log/meta.js";

// While the R&D Log is a draft, production builds swap its page for an empty module, so neither its text
// nor its pictures reach dist/. `npm run dev` still shows the real page.
const holdRndLog = {
  name: "hold-rnd-log",
  apply: "build",
  enforce: "pre",
  resolveId(source) {
    if (!RND_LOG_PUBLISHED && source === "./rnd-log/RndLogPage") return "\0rnd-log-held";
  },
  load(id) {
    if (id === "\0rnd-log-held") return "export default () => null;";
  },
};

export default defineConfig({
  plugins: [holdRndLog, react()],
  server: {
    host: "127.0.0.1",
    port: 4000,
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
  },
});
