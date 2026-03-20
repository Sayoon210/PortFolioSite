import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // GitHub Pages 배포 시 레포 이름에 맞게 수정 필요
  // base: '/PortFolioSite/',
})
