import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// Render passes linked service hosts without a scheme (e.g. "appointy-api.onrender.com"); add https:// so URLs work.
for (const key of ['VITE_BACKEND_URL', 'VITE_ADMIN_URL', 'VITE_WEB_URL']) {
  const v = process.env[key]
  if (v && !/^https?:\/\//.test(v)) process.env[key] = 'https://' + v
}

export default defineConfig({
  plugins: [react()],
  server:{port:5174}
})
