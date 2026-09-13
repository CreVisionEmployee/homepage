"use client";

import { Box, Typography } from "@mui/material";

export default function SectionHeading({
  kicker,
  title,
  as = "h1",
}: {
  kicker: string;
  title: string;
  as?: "h1" | "h2";
}) {
  return (
    <Box sx={{ mb: 3.5 }}>
      <Typography
        variant="overline"
        sx={{ color: "secondary.main", fontWeight: 800, letterSpacing: 3, display: "block" }}
      >
        {kicker}
      </Typography>
      <Typography
        component={as}
        sx={{ fontSize: { xs: "1.7rem", md: as === "h1" ? "2.7rem" : "2.35rem" }, fontWeight: 800 }}
      >
        {title}
      </Typography>
    </Box>
  );
}
