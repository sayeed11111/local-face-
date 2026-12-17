# Local Face

Atir do'koni sayti (React + Vite + Tailwind).

## Ishga tushirish

```bash
npm install
npm run dev
```

## Sahifalar

| Manzil | Sahifa | Kodi |
|---|---|---|
| `/` | Bosh sahifa | `src/pages/Home.jsx` |
| `/products`, `/products/:slug` | Do'kon va mahsulot | `src/components/Product*.jsx` |
| `/cart` | Savat va buyurtma | `src/components/Cart*.jsx` |
| `/blog` | Blog | `src/blog/` |
| `/blog/:id` | Maqola sahifasi | `src/blog/journal/` |
| `/about` | Biz haqimizda | `src/pages/About.jsx` |
| `/services` | Xizmatlar | `src/pages/Services.jsx` |
| `/admin` | Admin panel | `src/admin/` |

Header va footer bitta: `src/layout/SiteLayout.jsx`.

## Yangi ish qanday qo'shiladi

1. Har doim oxirgi `birlashtirish` (yoki u qo'shilgandan keyin `main`) holatidan yangi branch oching.
   Eski branch'lar (`Javani`, `blog-page`, `oqil`) ustida ishlamang: fayllar joyi o'zgargan.
2. Alohida loyiha yaratmang: sahifangizni shu loyiha ichiga qo'shing.
3. Yangi sahifa: faylni yarating, keyin `src/App.jsx` ga bitta `<Route>` qo'shing.
4. O'z header/footer'ingizni yozmang.
5. Matnlarni uch tilda yozing (EN / RU / UZ): `src/data/i18n.js`.

## Muhim

Server hali yo'q, shuning uchun:

- admin panel ma'lumotlari va buyurtmalar faqat shu brauzerda saqlanadi;
- admin paneldagi mahsulot o'zgarishlari saytdagi katalogga ta'sir qilmaydi;
- admin login faqat sinov uchun, uni chetlab o'tish mumkin. Haqiqiy himoya uchun server kerak.
