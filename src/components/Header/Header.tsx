"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AppBar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import { NAV_ITEMS, SITE } from "@/lib/site";
import { useColorMode } from "@/theme/ColorModeContext";

export default function Header() {
  const pathname = usePathname();
  const { mode, toggleColorMode } = useColorMode();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => pathname === href;

  const drawer = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column", p: 2.5 }}>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 800 }}>
          {SITE.name}
        </Typography>
        <IconButton aria-label="メニューを閉じる" onClick={() => setMobileOpen(false)}>
          <CloseIcon />
        </IconButton>
      </Box>
      <Divider sx={{ mb: 1 }} />
      <List>
        {NAV_ITEMS.map((item) => (
          <ListItem key={item.href} disablePadding>
            <ListItemButton
              component={Link}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              selected={isActive(item.href)}
              sx={{ borderRadius: 2, py: 1.4 }}
            >
              <ListItemText
                primary={item.label}
                slotProps={{ primary: { sx: { fontWeight: 700, fontSize: "1.05rem" } } }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Box sx={{ flexGrow: 1 }} />
      <Button
        fullWidth
        variant="contained"
        component={Link}
        href="/contact"
        onClick={() => setMobileOpen(false)}
        startIcon={<RocketLaunchIcon />}
        sx={{ py: 1.4 }}
      >
        開発を依頼する
      </Button>
    </Box>
  );

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        color="transparent"
        sx={{
          top: 0,
          backdropFilter: scrolled ? "blur(22px)" : "none",
          backgroundColor: scrolled
            ? mode === "dark"
              ? "rgba(5, 6, 12, 0.72)"
              : "rgba(244, 246, 251, 0.8)"
            : "transparent",
          borderBottom: scrolled ? "1px solid" : "1px solid transparent",
          borderColor: "divider",
          transition: "background-color 0.25s ease, border-color 0.25s ease, backdrop-filter 0.25s ease",
        }}
      >
        <Toolbar sx={{ minHeight: { xs: 68, md: 80 }, px: { xs: 1.5, md: 3 } }}>
          <IconButton
            color="inherit"
            aria-label="メニューを開く"
            edge="start"
            onClick={() => setMobileOpen(true)}
            sx={{ mr: 1, display: { md: "none" } }}
          >
            <MenuIcon />
          </IconButton>

          <Box
            component={Link}
            href="/"
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 1.2,
              color: "inherit",
              flexGrow: { xs: 1, md: 0 },
              mr: { md: 4 },
            }}
          >
            <Box
              sx={{
                width: 34,
                height: 34,
                borderRadius: "12px",
                background: "linear-gradient(135deg, #7C6CFF 0%, #2EE6D6 100%)",
                display: "grid",
                placeItems: "center",
                boxShadow: "0 8px 24px rgba(124, 108, 255, 0.35)",
              }}
            >
              <RocketLaunchIcon sx={{ fontSize: 18, color: "#05060C" }} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: "-0.04em" }}>
              {SITE.name}
            </Typography>
          </Box>

          <Box sx={{ display: { xs: "none", md: "flex" }, flexGrow: 1, gap: 0.5 }}>
            {NAV_ITEMS.map((item) => (
              <Button
                key={item.href}
                component={Link}
                href={item.href}
                color="inherit"
                sx={{
                  fontWeight: 600,
                  opacity: isActive(item.href) ? 1 : 0.72,
                  borderBottom: isActive(item.href) ? "2px solid" : "2px solid transparent",
                  borderColor: isActive(item.href) ? "secondary.main" : "transparent",
                  borderRadius: 0,
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          <IconButton onClick={toggleColorMode} color="inherit" aria-label="テーマを切り替える">
            {mode === "dark" ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>

          <Button
            variant="contained"
            component={Link}
            href="/contact"
            sx={{ display: { xs: "none", md: "inline-flex" }, ml: 1 }}
          >
            開発依頼
          </Button>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: "min(86vw, 340px)",
            backgroundImage: "none",
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
}
