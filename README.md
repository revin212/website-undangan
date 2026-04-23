## Template Undangan Pernikahan (Next.js + shadcn/ui)

Template undangan pernikahan Indonesia berbasis **Next.js App Router + Tailwind + shadcn/ui**.

- **Konten dari JSON**: `data/invitation.json`
- **Urutan & toggle section**: `data/sections.json`
- **Theme preset (CSS variables)**: pilih via `theme.preset` di `data/invitation.json`
- **RSVP & Ucapan/Doa email-only**: POST ke `/api/rsvp` dan `/api/guestbook` → kirim email via SMTP (Nodemailer)

## Getting Started

Install dependencies dan jalankan dev server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Konfigurasi konten

- Edit `data/invitation.json` untuk mengganti semua konten (nama mempelai, jadwal, lokasi, gallery, dll).
- Edit `data/sections.json` untuk:
  - **mengubah urutan** section (`order[]`)
  - **menonaktifkan** section (`enabled.{sectionId} = false`)

## Theme presets

Set `theme.preset` di `data/invitation.json` ke salah satu:

- `modernSage`
- `midnightLilac`
- `coastalBlue`

## Email (SMTP)

Copy contoh env lalu isi credential SMTP:

```bash
copy .env.local.example .env.local
```

Wajib ada:

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_SECURE` (`true|false`)
- `SMTP_USER`
- `SMTP_PASS`
- `SMTP_FROM`

Email tujuan customer diambil dari `data/invitation.json` → `email.to`.

## Build

```bash
npm run build
npm start
```

