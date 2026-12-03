// Standalone Vite config: standard Vite + TanStack Start, no vendor config.
// Plugins mirror what the app needs and nothing else:
//   - tailwindcss, tsConfigPaths (@ path alias), tanstackStart (with our
//     custom server entry src/server.ts), viteReact,
//   - nitro (build-only) targeting node-server, so `bun run build` outputs
//     a plain Node server in .output that runs with `node .output/server/index.mjs`.
import { defineConfig } from 'vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import viteReact from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import tsConfigPaths from 'vite-tsconfig-paths';
import { nitro } from 'nitro/vite';

export default defineConfig(({ command }) => ({
  plugins: [
    tailwindcss(),
    tsConfigPaths({ projects: ['./tsconfig.json'] }),
    tanstackStart({
      // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
      server: { entry: 'server' },
    }),
    viteReact(),
    ...(command === 'build' ? [nitro({ preset: 'node-server' })] : []),
  ],
  resolve: {
    alias: { '@': `${process.cwd()}/src` },
    dedupe: ['react', 'react-dom', '@tanstack/react-router', '@tanstack/react-start'],
  },
}));
