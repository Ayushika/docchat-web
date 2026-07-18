import fs from "node:fs/promises";
import express from "express";
import { isSSRRoute } from "./ssrRoutes.js";

const isProduction = process.env.NODE_ENV === "production";
const port = process.env.PORT || 3000;

async function createServer() {
  const app = express();
  let vite;

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "custom",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist/client", { index: false }));
  }

  app.use(async (req, res) => {
    const url = req.originalUrl;
    try {
      let template = await fs.readFile(
        isProduction ? "dist/client/index.html" : "index.html",
        "utf-8"
      );

      if (!isProduction) {
        template = await vite.transformIndexHtml(url, template);
      }

      if (isSSRRoute(url)) {
        const { render } = isProduction
          ? await import("../dist/server/entry-server.js")
          : await vite.ssrLoadModule("/src/entry-server.jsx");

        const { html: appHtml } = await render(url);
        const finalHtml = template.replace("<!--ssr-outlet-->", appHtml);
        res.status(200).set({ "Content-Type": "text/html" }).end(finalHtml);
      } else {
        const shellHtml = template.replace("<!--ssr-outlet-->", "");
        res.status(200).set({ "Content-Type": "text/html" }).end(shellHtml);
      }
    } catch (error) {
      vite?.ssrFixStacktrace(error);
      res.status(500).end(error.message);
    }
  });

  app.listen(port, () => console.log(`docchat-web running on :${port}`));
}

createServer();
