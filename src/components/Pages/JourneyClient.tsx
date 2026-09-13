"use client";

import { Box, Card, Grid, Typography } from "@mui/material";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import RocketLaunchOutlinedIcon from "@mui/icons-material/RocketLaunchOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import { JOURNEY } from "@/lib/site";
import PageFrame from "@/components/ui/PageFrame";
import SectionHeading from "@/components/ui/SectionHeading";
import { glass } from "@/components/ui/glass";

const icons = [
  <LightbulbOutlinedIcon key="1" />,
  <GroupsOutlinedIcon key="2" />,
  <CodeOutlinedIcon key="3" />,
  <RocketLaunchOutlinedIcon key="4" />,
  <TrendingUpOutlinedIcon key="5" />,
  <PaymentsOutlinedIcon key="6" />,
];

export default function JourneyClient() {
  return (
    <PageFrame>
      <SectionHeading kicker="Journey" title="アイデアから事業までの流れ" />
      <Grid container spacing={2.5}>
        {JOURNEY.map((step, index) => (
          <Grid key={step.title} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card
              sx={{
                ...glass,
                p: 3,
                height: "100%",
                borderRadius: 4,
                transition: "transform 0.25s ease, border-color 0.25s ease",
                "&:hover": { transform: "translateY(-6px)", borderColor: "primary.main" },
              }}
            >
              <Box sx={{ display: "flex", flexDirection: "row", gap: 1.5, alignItems: "center", mb: 1.5 }}>
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2,
                    display: "grid",
                    placeItems: "center",
                    bgcolor: "rgba(124,108,255,0.14)",
                    color: "secondary.main",
                  }}
                >
                  {icons[index]}
                </Box>
                <Typography sx={{ fontFamily: "monospace", opacity: 0.4, fontWeight: 800 }}>
                  {String(index + 1).padStart(2, "0")}
                </Typography>
              </Box>
              <Typography sx={{ fontWeight: 800, mb: 0.8 }}>{step.title}</Typography>
              <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
                {step.body}
              </Typography>
            </Card>
          </Grid>
        ))}
      </Grid>
    </PageFrame>
  );
}
