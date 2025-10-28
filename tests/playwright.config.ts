import { defineConfig } from '@playwright/test';

export default defineConfig({
  timeout: 60000, // timeout global de cada teste: 60 segundos
  use: {
    headless: true, // ou false, se quiser ver o navegador abrindo
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    video: 'retain-on-failure', // grava vídeo apenas se falhar
  },
});
