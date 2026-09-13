"use client";

import Link from "next/link";
import { Box, Container, Typography, Link as MuiLink } from "@mui/material";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        borderTop: "1px solid",
        borderColor: "divider",
        py: 5,
        mt: 8,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
          }}
        >
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: "-0.04em" }}>
              {SITE.name}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {SITE.tagline}
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} {SITE.name} ·{" "}
            <MuiLink component={Link} href="/contact" underline="hover" color="inherit">
              開発依頼
            </MuiLink>
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
