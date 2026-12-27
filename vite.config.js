import { readdirSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Logo files are listed at build time, so a missing one is never requested.
const logos = readdirSync('public/images/partners').filter(f => /\.(png|svg|webp|jpe?g)$/i.test(f))
export default defineConfig({ plugins: [react()], define: { __LOGOS__: JSON.stringify(logos) } })
