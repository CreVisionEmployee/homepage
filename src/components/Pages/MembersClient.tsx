"use client";

import { Box, Grid, Typography } from "@mui/material";
import { MEMBERS } from "@/lib/site";
import PageFrame from "@/components/ui/PageFrame";
import SectionHeading from "@/components/ui/SectionHeading";
import { glass } from "@/components/ui/glass";

export default function MembersClient() {
  return (
    <PageFrame>
      <SectionHeading kicker="Members" title="こんな人が参加しています" />
      <Grid container spacing={1.5}>
        {MEMBERS.map((person) => (
          <Grid key={person} size={{ xs: 12, sm: 6 }}>
            <Box
              sx={{
                ...glass,
                px: 2.2,
                py: 1.8,
                borderRadius: 3,
                display: "flex",
                alignItems: "center",
                gap: 1.5,
              }}
            >
              <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "secondary.main", flexShrink: 0 }} />
              <Typography sx={{ fontWeight: 600 }}>{person}</Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
      <Typography sx={{ mt: 3, fontWeight: 800, textAlign: { xs: "left", md: "center" } }}>
        初心者から経験者まで、歓迎しています。
      </Typography>
    </PageFrame>
  );
}
