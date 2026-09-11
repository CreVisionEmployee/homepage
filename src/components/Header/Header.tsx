// src/components/Header.tsx
'use client';

import React, { useState, useMemo, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useMediaQuery,
} from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import MenuIcon from '@mui/icons-material/Menu';
import Brightness4Icon from '@mui/icons-material/Brightness4'; // ダークモードアイコン
import Brightness7Icon from '@mui/icons-material/Brightness7'; // ライトモードアイコン

// ナビゲーションのメニュー項目
const navItems = [
  { label: 'ホーム', href: '/' },
  { label: '募集職種', href: '/jobs' },
];

export default function Header({ children }: { children: React.ReactNode }) {
  // 1. 端末の設定がダークモードかどうかを自動検知
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
  
  // 2. モードの状態管理（初期値はマウント後に設定するため、まずはデフォルト値を仮置き）
  const [mode, setMode] = useState<'light' | 'dark'>('dark');
  
  // クライアントとサーバーのハイドレーションミスマッチを防ぐため、マウント後に端末設定を反映
  useEffect(() => {
    setMode(prefersDarkMode ? 'dark' : 'light');
  }, [prefersDarkMode]);

  // モード切り替えのハンドラー
  const toggleColorMode = () => {
    setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
  };

  // 3. モードに応じたMUIのテーマ設定を動的に生成
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: {
            main: '#6366f1',
          },
          background: {
            default: mode === 'dark' ? '#0f172a' : '#f8fafc',
            paper: mode === 'dark' ? '#1e293b' : '#ffffff',
          },
        },
      }),
    [mode]
  );

  // ハンバーガーメニュー（Drawer）の開閉状態
  const [mobileOpen, setMobileOpen] = useState(false);
  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // モバイル用の引き出しメニュー（ハンバーガーボタンクリック時に開く）
  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center', p: 2 }}>
      <Typography variant="h6" sx={{ my: 2, fontWeight: 'bold' }}>
        CreVision
      </Typography>
      <List>
        {navItems.map((item) => (
          <ListItem key={item.label} disablePadding>
            <ListItemButton href={item.href} sx={{ textAlign: 'center' }}>
              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      
      {/* ナビゲーションバー */}
      <AppBar position="sticky" color="default" elevation={1}>
        <Toolbar>
          {/* ハンバーガーボタン（スマホサイズ md 未満の時に表示） */}
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>

          {/* ロゴ・コミュニティ名 */}
          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 1, fontWeight: 'bold', color: 'primary.main' }}
          >
            CreVision
          </Typography>

          {/* PC用メニュー（md 以上の時に表示） */}
          <Box sx={{ display: { xs: 'none', md: 'block' }, mr: 2 }}>
            {navItems.map((item) => (
              <Button key={item.label} href={item.href} color="inherit" sx={{ mx: 1 }}>
                {item.label}
              </Button>
            ))}
          </Box>

          {/* ダーク/ライトモード切り替えトグルボタン */}
          <IconButton onClick={toggleColorMode} color="inherit">
            {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* スマホ用ハンバーガーメニューの引き出し（Drawer） */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }} // モバイルでのパフォーマンス向上
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 240 },
        }}
      >
        {drawer}
      </Drawer>

      {/* メインコンテンツのレンダリング */}
      <Box component="main">
        {children}
      </Box>
    </ThemeProvider>
  );
}
