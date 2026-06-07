# STENA25 — лендинг

Одностраничный сайт компании STENA25: механизированная штукатурка стен в Находке и Приморском крае.

## Стек

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons

## Быстрый старт

```bash
cp .env.example .env
# Заполните TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, NEXT_PUBLIC_YANDEX_METRIKA_ID

npm install
npm run dev
```

Сайт: [http://localhost:3000](http://localhost:3000)

## Переменные окружения

| Переменная | Описание |
|------------|----------|
| `TELEGRAM_BOT_TOKEN` | Токен бота Telegram |
| `TELEGRAM_CHAT_ID` | ID чата для заявок |
| `NEXT_PUBLIC_YANDEX_METRIKA_ID` | ID счётчика Яндекс.Метрики |

### Цели Метрики

- `send_form` — отправка формы заявки
- `phone_click` — клик по телефону
- `whatsapp_click` — клик по WhatsApp

## Деплой на VPS (Docker)

```bash
docker compose up -d --build
```

Приложение слушает порт **3000**. Проксируйте через Nginx с SSL на домен `stena25.ru`.

## Production без Docker

```bash
npm run build
npm start
```

## Изображения

Папки по блокам сайта — **`public/media/`**:

| Папка | Файл(ы) |
|-------|---------|
| `01-hero/` | `hero-video.mp4`, `station-rabota.jpg` (видео + постер) |
| `02-advantages/` | `gotovyj-obekt.jpg` |
| `03-gallery/` | `01-kvartira-nahodka.jpg` … `05-bolshoj-kamen.jpg` (5 кейсов) |
| `04-before-after/` | `do-steny.jpg`, `posle-steny.jpg` |

Подробные ТЗ — README в каждой папке. Если файла нет — CSS-заглушка.
