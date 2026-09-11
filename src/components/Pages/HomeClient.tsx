'use client';

import React from 'react';
import { Container, Box, Typography, Button, Stack, Card, Grid } from '@mui/material';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import GroupsIcon from '@mui/icons-material/Groups';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

const steps = [
  { icon: <LightbulbIcon sx={{ fontSize: 26 }} />, text: 'アイデアを考える' },
  { icon: <GroupsIcon sx={{ fontSize: 26 }} />, text: 'チームを結成する' },
  { icon: <RocketLaunchIcon sx={{ fontSize: 26 }} />, text: '実際に開発・リリースする' },
  { icon: <AutoAwesomeIcon sx={{ fontSize: 26 }} />, text: '収益化・事業化を目指す' },
];

export default function HomeClient() {
  return (
    <Box 
      sx={{ 
        position: 'relative',
        minHeight: '100vh', 
        pb: 14,
        overflow: 'hidden',
        bgcolor: 'background.default',
        color: 'text.primary',
        transition: 'background-color 0.3s ease, color 0.3s ease',
      }}
    >
      {/* ヒーローセクション */}
      <Box sx={{ pt: { xs: 8, md: 16 }, pb: { xs: 6, md: 10 }, textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <Container maxWidth="md">
          
          {/* バッジ */}
          <Typography
            variant="caption"
            component="span"
            sx={{
              color: '#5865F2',
              fontWeight: 800,
              letterSpacing: 2,
              backgroundColor: 'rgba(88, 101, 242, 0.1)',
              border: '1px solid rgba(88, 101, 242, 0.25)',
              px: 2.5,
              py: 1,
              borderRadius: '99px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.5,
              fontSize: '0.8rem',
            }}
          >
            <AutoAwesomeIcon sx={{ fontSize: 16 }} /> 新メンバー募集中！
          </Typography>

          {/* キャッチコピー（改行位置の最適化 & whiteSpace: nowrap での意図しない改行防止） */}
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: 900,
              mt: 4,
              mb: 3,
              fontSize: { xs: '2rem', sm: '3.2rem', md: '4rem' },
              lineHeight: 1.3,
              letterSpacing: '-0.02em',
              color: 'text.primary',
              wordBreak: 'keep-all', // 途中の単語切れを防止
            }}
          >
            <Box component="span" sx={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
              自分のアイデアをサービスに、
            </Box>
            <br />
            <Box 
              component="span" 
              sx={{ 
                background: 'linear-gradient(90deg, #5865F2 0%, #00D4FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'inline-block',
                whiteSpace: 'nowrap',
              }}
            >
              チームで本気のものづくりを。
            </Box>
          </Typography>

          {/* サブテキスト */}
          <Typography
            variant="h6"
            sx={{ 
              color: 'text.secondary', 
              mb: 6, 
              fontWeight: 450, 
              maxWidth: '680px', 
              mx: 'auto',
              lineHeight: 1.75,
              fontSize: { xs: '0.95rem', md: '1.1rem' },
            }}
          >
            CreVisionは、エンジニア・デザイナー・企画・マーケターが集まり、プロダクトの企画から開発、リリース、収益化までを共に挑戦するコミュニティです。
          </Typography>

          {/* CTAボタン */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ justifyContent: "center" }} >
            <Button
              variant="contained"
              size="large"
              startIcon={<RocketLaunchIcon />}
              href="https://discord.gg"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                backgroundColor: '#5865F2',
                textTransform: 'none',
                boxShadow: '0 8px 24px -4px rgba(88, 101, 242, 0.4)',
                '&:hover': { 
                  backgroundColor: '#4752c4',
                  boxShadow: '0 12px 32px -4px rgba(88, 101, 242, 0.6)',
                  transform: 'translateY(-2px)'
                },
                transition: 'all 0.25s ease',
                borderRadius: '14px',
                px: 5,
                py: 2,
                fontSize: '1.1rem',
                fontWeight: 700,
              }}
            >
              Discordコミュニティに参加（無料）
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* ステップセクション */}
      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1, mt: 2 }}>
        <Grid container spacing={3}>
          {steps.map((step, index) => (
            <Grid size={{ xs: 12, sm: 6 }} key={index}>
              <Card
                sx={{
                  p: 3,
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2.5,
                  borderRadius: '20px',
                  bgcolor: 'background.paper',
                  border: '1px solid',
                  borderColor: 'divider',
                  backdropFilter: 'blur(16px)',
                  boxShadow: 1,
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    borderColor: '#5865F2',
                    boxShadow: 4,
                    '& .icon-box': {
                      backgroundColor: 'rgba(88, 101, 242, 0.15)',
                      color: '#5865F2',
                      transform: 'scale(1.05)',
                    },
                    '& .bg-number': {
                      opacity: 0.18,
                      transform: 'scale(1.05)',
                    }
                  },
                }}
              >
                {/* アイコンコンテナ */}
                <Box 
                  className="icon-box"
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    p: 1.8, 
                    borderRadius: '14px', 
                    backgroundColor: 'action.hover',
                    color: 'text.primary',
                    transition: 'all 0.3s ease',
                    position: 'relative',
                    zIndex: 1,
                    flexShrink: 0,
                  }}
                >
                  {step.icon}
                </Box>

                {/* ステップテキスト（領域を広げて数字との重なりを防ぐ） */}
                <Typography 
                  variant="body1" 
                  sx={{ 
                    fontWeight: 700, 
                    color: 'text.primary', 
                    fontSize: '1rem',
                    letterSpacing: '0.01em',
                    position: 'relative',
                    zIndex: 1,
                    pr: 4, // 背景数字と被らないように右側に余白を確保
                  }}
                >
                  {step.text}
                </Typography>

                {/* 背景のステップ番号（サイズ・位置の最適化） */}
                <Typography
                  className="bg-number"
                  sx={{
                    position: 'absolute',
                    right: 16,
                    transform: 'translateY(-50%)',
                    top: '50%',
                    fontSize: '3.8rem', // サイズを縮小して枠内に収める
                    fontWeight: 900,
                    color: 'text.primary',
                    opacity: 0.08,
                    userSelect: 'none',
                    pointerEvents: 'none',
                    transition: 'opacity 0.3s ease, transform 0.3s ease',
                    fontFamily: 'monospace',
                    zIndex: 0,
                    lineHeight: 0.8, // 上下の不要なマージンをカット
                  }}
                >
                  {String(index + 1).padStart(2, '0')}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
