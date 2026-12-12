# IPTV Samsung

Site oficial do **IPTV Samsung** (`https://iptvsamsung.site`) — streaming 4K nativo otimizado para Smart TVs Samsung com Tizen OS (Crystal UHD, QLED, Neo QLED, OLED e séries 2018 a 2026).

## Stack Técnica
- TanStack Start + React 19 + TypeScript
- Tailwind CSS v4 (tema OLED-Black Metallic Tech Dark Mode)
- Nitro (`node-server` preset) + Dockerfile pronto para Easypanel
- SEO Técnico completo (JSON-LD, Sitemap dinâmico, RSS, `llms.txt`, `llms-full.txt`, WebP)

## Desenvolvimento e Build

```bash
npm install
npm run dev
```

Para build de produção (Nitro Node Server):

```powershell
$env:NITRO_PRESET='node-server'
npx vite build
```
