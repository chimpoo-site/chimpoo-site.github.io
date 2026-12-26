import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, Plugin} from 'vite';

const STANDALONE_ROUTES = [
  'terms-and-conditions',
  'privacy-policy',
  'community-guidelines',
  'delete-account',
  'child-safety-policy',
  'support',
  'contact',
];

function cleanDirectoryRoutesPlugin(): Plugin {
  const rewrite = (url?: string) => {
    if (!url) return url;
    const [pathname, search = ''] = url.split('?');
    const trimmed = pathname.replace(/^\/+|\/+$/g, '');
    if (STANDALONE_ROUTES.includes(trimmed)) {
      return `/${trimmed}/index.html${search ? `?${search}` : ''}`;
    }
    return url;
  };

  return {
    name: 'clean-directory-routes',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        req.url = rewrite(req.url);
        next();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        req.url = rewrite(req.url);
        next();
      });
    },
  };
}

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      cleanDirectoryRoutesPlugin(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          if (fs.existsSync(distDir)) {
            fs.writeFileSync(path.resolve(distDir, '.nojekyll'), '');
          }
          for (const route of STANDALONE_ROUTES) {
            const routeIndex = path.resolve(distDir, route, 'index.html');
            const flatHtml = path.resolve(distDir, `${route}.html`);
            if (fs.existsSync(routeIndex)) {
              const html = fs
                .readFileSync(routeIndex, 'utf8')
                .replace(/(src|href)="\.\.\/assets\//g, '$1="./assets/');
              fs.writeFileSync(flatHtml, html, 'utf8');
            }
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(import.meta.dirname, 'index.html'),
          termsAndConditions: path.resolve(import.meta.dirname, 'terms-and-conditions/index.html'),
          privacyPolicy: path.resolve(import.meta.dirname, 'privacy-policy/index.html'),
          communityGuidelines: path.resolve(import.meta.dirname, 'community-guidelines/index.html'),
          deleteAccount: path.resolve(import.meta.dirname, 'delete-account/index.html'),
          childSafetyPolicy: path.resolve(import.meta.dirname, 'child-safety-policy/index.html'),
          support: path.resolve(import.meta.dirname, 'support/index.html'),
          contact: path.resolve(import.meta.dirname, 'contact/index.html'),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
