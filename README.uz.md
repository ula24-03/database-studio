# Database Studio

SQLite va SQL tilini o‘rganish uchun veb-laboratoriya. SQL muharriri, jadval ro‘yxati, ER bog‘lanishlar, 16 ta mashq, so‘rov tarixi, CSV eksport va SQLite fayllarini ochish/saqlash mavjud.

Termux: `npm ci --ignore-scripts --no-audit --no-fund`, `npm test`, `npm run test:wasm`, `npm run build`, `npm run dev`. Brauzerda http://127.0.0.1:5180 manzilini oching. Birinchi o‘rnatishda internet zarur. Sayt GitHub Pages’da backend talab qilmaydi.

Baza brauzer xotirasida turadi; sahifani yopishdan oldin Export DB bosing. Uzoq davom etuvchi so‘rov to‘xtatilsa, oxirgi import/eksport nusxasidan tiklanadi; saqlanmagan o‘zgarishlar yo‘qolishi mumkin. SQLite (MySQL va PostgreSQL emas). ER ko‘rinishi jadvallar va foreign key bog‘lanishlari ro‘yxatidan iborat. 17 ta mahalliy SQLite testi, 15 ta WASM testi va production build tekshirildi. Batafsil: README.md.

Bir nechta natija qaytaradigan SQL so‘rovida CSV tugmasi yonidagi ro‘yxatdan natijani tanlang. Har bir eksport ekranda ko‘rsatilgan 2 000 tagacha qatorni qamrab oladi.
