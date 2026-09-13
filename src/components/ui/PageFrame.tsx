"use client";

import { Box, Container } from "@mui/material";

export default function PageFrame({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ position: "relative", overflow: "clip", pb: 10, minHeight: "70vh" }}>
      <Box className="cv-orbs" aria-hidden />
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1, pt: { xs: 6, md: 10 } }}>
        {children}
      </Container>
    </Box>
  );
}
