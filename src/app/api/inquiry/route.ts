import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clip(value: string, max: number) {
  const trimmed = value.trim();
  return trimmed.length > max ? `${trimmed.slice(0, max - 1)}…` : trimmed;
}

export async function POST(request: Request) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json({ error: "受付設定が完了していません。" }, { status: 500 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "送信内容を読み取れませんでした。" }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ error: "送信内容が不正です。" }, { status: 400 });
  }

  const { name, email, content } = body as Record<string, unknown>;
  if (typeof name !== "string" || typeof email !== "string" || typeof content !== "string") {
    return NextResponse.json({ error: "必須項目を入力してください。" }, { status: 400 });
  }

  const nameValue = clip(name, 200);
  const emailValue = clip(email, 200);
  const contentValue = clip(content, 1800);

  if (!nameValue || !emailValue || !contentValue) {
    return NextResponse.json({ error: "必須項目を入力してください。" }, { status: 400 });
  }
  if (!EMAIL_RE.test(emailValue)) {
    return NextResponse.json({ error: "メールアドレスの形式を確認してください。" }, { status: 400 });
  }

  const discordRes = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: "CreVision 開発依頼",
      embeds: [
        {
          title: "新しい開発依頼",
          color: 0x7c6cff,
          fields: [
            { name: "メールアドレス", value: emailValue, inline: false },
            { name: "個人名 / 会社名", value: nameValue, inline: false },
            { name: "内容", value: contentValue, inline: false },
          ],
          timestamp: new Date().toISOString(),
        },
      ],
    }),
  });

  if (!discordRes.ok) {
    return NextResponse.json({ error: "Discordへの送信に失敗しました。" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
