"use client";

import { Button, Card, Grid, Typography } from "@mui/material";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import { SITE } from "@/lib/site";
import PageFrame from "@/components/ui/PageFrame";
import SectionHeading from "@/components/ui/SectionHeading";
import { glass } from "@/components/ui/glass";

export default function CommunityClient() {
  return (
    <PageFrame>
      <SectionHeading kicker="Community" title="普通のコミュニティサーバーでもあります" />
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ ...glass, p: 3.5, height: "100%", borderRadius: 4 }}>
            <Typography sx={{ fontWeight: 800, mb: 1.2 }}>本気で作る場所</Typography>
            <Typography color="text.secondary" sx={{ lineHeight: 1.9 }}>
              プロダクトの企画からリリース、ユーザー獲得、収益化まで。エンジニアだけでなく、デザイン・企画・マーケも同じチームにいます。
            </Typography>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ ...glass, p: 3.5, height: "100%", borderRadius: 4 }}>
            <Typography sx={{ fontWeight: 800, mb: 1.2 }}>普段使いの居場所</Typography>
            <Typography color="text.secondary" sx={{ lineHeight: 1.9 }}>
              雑談も、相談も、勉強の話も歓迎です。まずはサーバーにいるだけでも大丈夫。気が向いたときに、ものづくりの輪に入れます。
            </Typography>
          </Card>
        </Grid>
      </Grid>
      <Button
        size="large"
        variant="contained"
        href={SITE.discordUrl}
        target="_blank"
        rel="noopener noreferrer"
        startIcon={<RocketLaunchIcon />}
        sx={{ mt: 4, py: 1.5, px: 3.5 }}
      >
        Discordに参加する
      </Button>
    </PageFrame>
  );
}
