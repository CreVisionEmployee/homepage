"use client";

import { useState } from "react";
import { Alert, Box, Button, Card, Grid, TextField, Typography } from "@mui/material";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import { glass } from "@/components/ui/glass";

export default function InquiryForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const submitInquiry = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setSent(false);

    if (!name.trim() || !email.trim() || !content.trim()) {
      setError("メールアドレス、お名前または会社名、内容をすべて入力してください。");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("メールアドレスの形式を確認してください。");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          content: content.trim(),
        }),
      });
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) {
        setError(data?.error ?? "送信に失敗しました。時間をおいて再度お試しください。");
        return;
      }
      setSent(true);
      setName("");
      setEmail("");
      setContent("");
    } catch {
      setError("通信に失敗しました。時間をおいて再度お試しください。");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, md: 5 }}>
        <Typography sx={{ color: "text.secondary", lineHeight: 1.95, mb: 2 }}>
          Web / アプリ / AI など、作りたいものの相談を受けています。メールアドレス、個人名または会社名、内容だけで大丈夫です。送信後、Discordで内容を確認します。
        </Typography>
      </Grid>
      <Grid size={{ xs: 12, md: 7 }}>
        <Card sx={{ ...glass, p: { xs: 2.5, md: 3.5 }, borderRadius: 4 }}>
          <Box component="form" onSubmit={submitInquiry} noValidate>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2.2 }}>
              {error ? <Alert severity="error">{error}</Alert> : null}
              {sent ? <Alert severity="success">依頼を受け付けました。内容を確認のうえご連絡します。</Alert> : null}
              <TextField
                required
                label="メールアドレス"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                fullWidth
              />
              <TextField
                required
                label="個人名 または 会社名"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="organization"
                fullWidth
              />
              <TextField
                required
                label="内容"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                multiline
                minRows={5}
                fullWidth
              />
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={submitting}
                endIcon={<SendRoundedIcon />}
                sx={{ alignSelf: { xs: "stretch", sm: "flex-start" }, py: 1.4 }}
              >
                {submitting ? "送信中…" : "依頼を送る"}
              </Button>
            </Box>
          </Box>
        </Card>
      </Grid>
    </Grid>
  );
}
