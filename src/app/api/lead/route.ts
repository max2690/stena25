import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.error("Telegram credentials not configured");
    return NextResponse.json(
      { error: "Сервис временно недоступен" },
      { status: 503 }
    );
  }

  let body: {
    name?: string;
    phone?: string;
    area?: string;
    comment?: string;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Неверный формат данных" }, { status: 400 });
  }

  const { name, phone, area, comment } = body;

  if (!name?.trim() || !phone?.trim()) {
    return NextResponse.json(
      { error: "Укажите имя и телефон" },
      { status: 400 }
    );
  }

  const date = new Date().toLocaleString("ru-RU", {
    timeZone: "Asia/Vladivostok",
  });

  const text = [
    "🔥 Новая заявка STENA25",
    "",
    `Имя: ${name.trim()}`,
    `Телефон: ${phone.trim()}`,
    `Площадь: ${area?.trim() || "—"}`,
    `Комментарий: ${comment?.trim() || "—"}`,
    `Дата: ${date}`,
  ].join("\n");

  const telegramRes = await fetch(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: undefined,
      }),
    }
  );

  if (!telegramRes.ok) {
    const err = await telegramRes.text();
    console.error("Telegram API error:", err);
    return NextResponse.json(
      { error: "Не удалось отправить заявку" },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
