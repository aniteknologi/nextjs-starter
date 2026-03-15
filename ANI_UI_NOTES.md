# Ani UI (`@ani-ui/anis`) – Ringkasan Perbaikan

Tanggal: 2026-03-15

## Problem yang terjadi
- Komponen `Button` dari `@ani-ui/anis` bisa dipakai (TypeScript OK), tapi style/variant seperti `variant="destructive"` terlihat “nggak jalan”.
- Penyebab utamanya:
  - Tailwind tidak men-scan source class yang berada di `node_modules/@ani-ui/anis/dist/**`, jadi utility class yang dipakai library tidak ikut ter-generate.
  - Project belum punya theme tokens seperti `primary`, `secondary`, `destructive`, `border`, dll, sehingga class seperti `bg-primary`/`bg-destructive` tidak punya output CSS.

## Perbaikan yang dilakukan
### 1) Update `app/globals.css`
File: `app/globals.css`

- Menambahkan Tailwind v4 `@source` agar Tailwind ikut men-scan class string dari package:

```css
@import "tailwindcss";
@source "../node_modules/@ani-ui/anis/dist/**/*.{js,ts,jsx,tsx}";
```

- Menambahkan CSS variables + `@theme inline` untuk tokens yang dipakai komponen `@ani-ui/anis` (contoh: `primary`, `destructive`, `border`, `ring`, dll), termasuk override untuk dark mode via `prefers-color-scheme`.
- Menambahkan `@layer base` supaya token `border-border`/`outline-ring` dan background/foreground kepake konsisten:

```css
@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
}
```

## Cara pakai (contoh)
File: `app/about/page.tsx`

```tsx
import { Button } from "@ani-ui/anis";

export default function AboutPage() {
  return (
    <main>
      <Button variant="destructive">Destructive</Button>
    </main>
  );
}
```

## Validasi yang sudah dicek
- TypeScript check jalan: `./node_modules/.bin/tsc.cmd -p tsconfig.json --noEmit`
- ESLint jalan (ada 1 warning unrelated di `app/page.tsx` soal `Image` unused).

Catatan: `next build` di environment Codex bisa gagal kalau tidak ada koneksi internet karena `next/font/google` mencoba fetch font (lihat `app/layout.tsx`). Ini bukan error dari Button.

## Troubleshooting cepat
- Setelah ubah CSS, restart dev server.
- Kalau PowerShell kamu nge-block script `.ps1`, jalankan npm via:
  - `npm.cmd run dev`
  - `npm.cmd run build`

