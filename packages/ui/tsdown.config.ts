import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  platform: "neutral",
  // One output file per source file keeps "use client" and makes tree-shaking work.
  unbundle: true,
  dts: true,
  outExtensions: () => ({ js: ".js", dts: ".d.ts" }),
  // Directives are kept in unbundle mode, so this warning is only noise.
  inputOptions: {
    onLog(level, log, handler) {
      if (log.code !== "MODULE_LEVEL_DIRECTIVE") handler(level, log);
    },
  },
  copy: [{ from: "src/styles/theme.css", to: "dist" }],
});
