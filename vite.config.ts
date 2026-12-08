import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const AUDIO_EXTS = new Set(['.mp3', '.wav', '.ogg', '.m4a', '.opus', '.flac', '.aac']);

function scanPublicAudio(rootDir: string): Record<string, string> {
  const audioDir = path.resolve(rootDir, 'public/audio');
  const map: Record<string, string> = {};
  if (!fs.existsSync(audioDir)) return map;

  const walk = (dir: string, relBase: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      const rel = relBase ? `${relBase}/${entry.name}` : entry.name;
      if (entry.isDirectory()) {
        walk(full, rel);
      } else {
        const ext = path.extname(entry.name).toLowerCase();
        if (AUDIO_EXTS.has(ext)) {
          // Key without extension, e.g. "narration/en/ch01-1" -> "/audio/narration/en/ch01-1.mp3"
          const key = rel.slice(0, -ext.length);
          map[key] = `/audio/${rel}`;
        }
      }
    }
  };

  walk(audioDir, '');
  return map;
}

function audioManifestPlugin(): Plugin {
  let rootDir = process.cwd();
  return {
    name: 'bd1971-audio-manifest',
    configResolved(config) {
      rootDir = config.root;
    },
    configureServer(server) {
      server.middlewares.use('/audio/manifest.json', (_req, res) => {
        const files = scanPublicAudio(rootDir);
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Cache-Control', 'no-store');
        res.end(JSON.stringify({ files, scannedAt: Date.now() }, null, 2));
      });
    },
    writeBundle(options) {
      const outDir = options.dir || path.resolve(rootDir, 'dist');
      const targetDir = path.join(outDir, 'audio');
      fs.mkdirSync(targetDir, { recursive: true });
      const files = scanPublicAudio(rootDir);
      fs.writeFileSync(
        path.join(targetDir, 'manifest.json'),
        JSON.stringify({ files, scannedAt: Date.now() }, null, 2)
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), audioManifestPlugin()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
    cors: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', '@react-three/fiber', '@react-three/drei'],
          gsap: ['gsap'],
        },
      },
    },
  },
});
