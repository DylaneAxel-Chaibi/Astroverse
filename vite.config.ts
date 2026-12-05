import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function glslRawPlugin() {
  return {
    name: 'glsl-raw',
    transform(code: string, id: string) {
      if (id.endsWith('.glsl')) {
        return {
          code: `export default ${JSON.stringify(code)};`,
          map: null,
        };
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), glslRawPlugin()],
  assetsInclude: ['**/*.mp3', '**/*.mp4'],
});