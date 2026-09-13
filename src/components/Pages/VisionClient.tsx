"use client";

import { Box, Card, Typography } from "@mui/material";
import PageFrame from "@/components/ui/PageFrame";
import SectionHeading from "@/components/ui/SectionHeading";
import { glass } from "@/components/ui/glass";

export default function VisionClient() {
  return (
    <PageFrame>
      <Card
        sx={{
          ...glass,
          p: { xs: 3, md: 6 },
          borderRadius: 5,
          overflow: "hidden",
          position: "relative",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(600px 280px at 90% 10%, rgba(46,230,214,0.16), transparent), radial-gradient(500px 240px at 0% 100%, rgba(124,108,255,0.18), transparent)",
            pointerEvents: "none",
          }}
        />
        <Box sx={{ position: "relative" }}>
          <SectionHeading kicker="Vision" title="CreVisionが目指す場所" />
          <Typography
            sx={{
              fontSize: { xs: "1.35rem", md: "2.1rem" },
              fontWeight: 800,
              lineHeight: 1.45,
              maxWidth: 820,
              mb: 3,
            }}
          >
            「勉強するだけ」で終わらない。
            <br />
            「コードを書く」だけでも終わらない。
          </Typography>
          <Typography sx={{ fontSize: { xs: "1.05rem", md: "1.2rem" }, lineHeight: 2, color: "text.secondary", maxWidth: 760 }}>
            実際に誰かに使ってもらえるものを作り、そこから新しい事業を生み出す。そんな挑戦ができる場所を、メンバー全員で作っていきます。あなたの「作ってみたい」が、誰かの「欲しかった」に変わるかもしれません。
          </Typography>
        </Box>
      </Card>
    </PageFrame>
  );
}
