import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// Render passes linked services as a bare name (e.g. "appointy-api-1t3y"); turn it into a public https URL.
for (const key of ['VITE_BACKEND_URL', 'VITE_ADMIN_URL', 'VITE_WEB_URL']) {
  let v = process.env[key]
  if (!v || /^https?:\/\//.test(v)) continue
  if (!v.includes('.')) v += '.onrender.com'
  process.env[key] = 'https://' + v
}

export default defineConfig({
  plugins: [react()],
  server:{port:5173}
})
