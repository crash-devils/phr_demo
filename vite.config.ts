// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// On Vercel the site is served from crashdevils.com/phr_demo (the main site rewrites to it).
// Everywhere else, including Lovable, it stays at the root.
const onVercel = Boolean(process.env["VERCEL"]);
// `baseURL` puts static files under /phr_demo too; without it JS and CSS return 404. Nitro accepts
// it but Lovable's option type omits it, so keep this a separate const to satisfy TypeScript.
const vercelNitro = { preset: "vercel", baseURL: "/phr_demo/" };

export default defineConfig({
  ...(onVercel && {
    vite: { base: "/phr_demo/" },
    nitro: vercelNitro,
  }),
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
