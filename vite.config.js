import { resolve } from "node:path";
import { defineConfig } from "vite";

const root = process.cwd();

export default defineConfig({
  server: {
    host: "0.0.0.0",
    allowedHosts: [".e2b.app"],
  },
  build: {
    rollupOptions: {
      input: {
        home: resolve(root, "index.html"),
        works: resolve(root, "works.html"),
        about: resolve(root, "about.html"),
        contact: resolve(root, "contact.html"),
        afritalent: resolve(root, "projects/afritalent.html"),
        reimaginingHope: resolve(root, "projects/reimagining-hope.html"),
        moov: resolve(root, "projects/moov.html"),
        heritageDigitalAge: resolve(root, "projects/heritage-digital-age.html"),
      },
    },
  },
});
