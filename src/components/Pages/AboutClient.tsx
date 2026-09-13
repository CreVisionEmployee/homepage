"use client";

import { Card, Grid, Typography } from "@mui/material";
import PageFrame from "@/components/ui/PageFrame";
import SectionHeading from "@/components/ui/SectionHeading";
import { glass } from "@/components/ui/glass";

export default function AboutClient() {
  return (
    <PageFrame>
      <SectionHeading kicker="About" title="CreVisionについて" />
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Typography sx={{ fontSize: { xs: "1.05rem", md: "1.2rem" }, lineHeight: 2, color: "text.secondary" }}>
            CreVisionは、エンジニアを中心に「アイデアを形にし、実際の事業へつなげる」ことを目指すプロダクト開発コミュニティです。
            ここでは、プログラミングについて話すだけではありません。アイデアを考える、仲間を集める、チームで開発する、サービスをリリースする、ユーザーを集める、収益化・事業化に挑戦する。その流れを、メンバー同士で実際に経験していきます。
          </Typography>
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Card sx={{ ...glass, p: 3, borderRadius: 4, height: "100%" }}>
            <Typography sx={{ fontWeight: 800, mb: 1 }}>チームは「会社」</Typography>
            <Typography color="text.secondary" sx={{ lineHeight: 1.9 }}>
              役割・責任・リリースの感覚を、会社という単位で扱います。趣味の延長でも、一人作業でもなく、事業につながるチームづくりを前提にしています。
            </Typography>
          </Card>
        </Grid>
      </Grid>
    </PageFrame>
  );
}
