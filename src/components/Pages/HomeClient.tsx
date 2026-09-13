"use client";

import Link from "next/link";
import { Box, Button, Card, Chip, Grid, Typography } from "@mui/material";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import { SITE } from "@/lib/site";
import { glass } from "@/components/ui/glass";
import PageFrame from "@/components/ui/PageFrame";

const highlights = [
  { k: "Talk", v: "話すだけじゃない", href: "/about" },
  { k: "Build", v: "チームで開発する", href: "/journey" },
  { k: "Ship", v: "サービスを出す", href: "/community" },
  { k: "Grow", v: "事業化に挑戦する", href: "/vision" },
];

export default function HomeClient() {
  return (
    <PageFrame>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 3,
          pt: { xs: 2, md: 4 },
          pb: { xs: 6, md: 10 },
        }}
      >
        <Chip
          icon={<AutoAwesomeIcon sx={{ fontSize: 18 }} />}
          label="プロダクト開発コミュニティ"
          sx={{
            width: "fit-content",
            px: 1,
            height: 36,
            fontWeight: 700,
            bgcolor: "rgba(124,108,255,0.12)",
            color: "primary.light",
            border: "1px solid rgba(124,108,255,0.28)",
            "& .MuiChip-icon": { color: "secondary.main" },
          }}
        />
        <Typography
          component="h1"
          sx={{
            fontSize: { xs: "2.35rem", sm: "3.6rem", md: "5.1rem" },
            lineHeight: 1.08,
            fontWeight: 800,
            maxWidth: 980,
          }}
        >
          あなたの欲しいが
          <Box
            component="span"
            sx={{
              display: "block",
              background: "linear-gradient(90deg, #A99BFF 0%, #2EE6D6 55%, #7C6CFF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            今そこに。
          </Box>
        </Typography>
        <Typography
          sx={{
            maxWidth: 680,
            color: "text.secondary",
            fontSize: { xs: "1rem", md: "1.2rem" },
            lineHeight: 1.9,
          }}
        >
          CreVisionは、エンジニアを中心に「アイデアを形にし、実際の事業へつなげる」ことを目指すプロダクト開発コミュニティです。
          チームは会社という単位。話すだけで終わらない、リリースまでの現場があります。
        </Typography>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: 1.5,
            width: { xs: "100%", sm: "auto" },
          }}
        >
          <Button
            size="large"
            variant="contained"
            href={SITE.discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<RocketLaunchIcon />}
            sx={{ py: 1.5, px: 3.5, boxShadow: "0 16px 40px rgba(124,108,255,0.35)" }}
          >
            Discordに参加する
          </Button>
          <Button size="large" variant="outlined" component={Link} href="/contact" sx={{ py: 1.5, px: 3.5 }}>
            開発を依頼する
          </Button>
        </Box>
      </Box>

      <Grid container spacing={2}>
        {highlights.map((item) => (
          <Grid key={item.k} size={{ xs: 6, md: 3 }}>
            <Card
              component={Link}
              href={item.href}
              sx={{
                ...glass,
                p: 2.5,
                height: "100%",
                borderRadius: 3,
                display: "block",
                color: "inherit",
                transition: "transform 0.25s ease, border-color 0.25s ease",
                "&:hover": { transform: "translateY(-4px)", borderColor: "primary.main" },
              }}
            >
              <Typography variant="caption" sx={{ color: "secondary.main", fontWeight: 800, letterSpacing: 1.4 }}>
                {item.k}
              </Typography>
              <Typography sx={{ mt: 0.8, fontWeight: 700 }}>{item.v}</Typography>
            </Card>
          </Grid>
        ))}
      </Grid>
    </PageFrame>
  );
}
