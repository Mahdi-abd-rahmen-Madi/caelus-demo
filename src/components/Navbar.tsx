import React from 'react';
import { Box, Button, Chip, Paper, Tooltip, Typography } from '@mui/material';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import LanguageSwitcher from './LanguageSwitcher';
import { InlineSearch } from './mapcomponent/InlineSearch';
import { useTranslation } from 'react-i18next';

interface NavbarProps {
  searchQuery?: string;
  handleSearch?: (event: React.FormEvent) => void;
  setSearchQuery?: (query: string) => void;
  onLocationSelect?: (location: [number, number], type?: string) => void;
  onSearchTrigger?: (location: [number, number]) => void;
  isStoryOpen?: boolean;
  onToggleStory?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({
  handleSearch,
  setSearchQuery,
  onLocationSelect,
  onSearchTrigger,
  isStoryOpen = false,
  onToggleStory,
}) => {
  const { i18n } = useTranslation();
  const isFr = i18n.language?.startsWith('fr');

  return (
    <Paper
      elevation={0}
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 64,
        zIndex: (theme) => theme.zIndex.drawer + 1,
        background: 'rgba(255, 255, 255, 0.98)',
        backdropFilter: 'blur(12px)',
        borderRadius: 0,
        borderBottom: '1px solid rgba(148, 163, 184, 0.2)',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.08)',
        display: 'flex',
        alignItems: 'center',
        padding: { xs: '0 12px', sm: '0 24px' },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
        }}
      >
        {/* Left - Brand (Demo) */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 32,
              height: 32,
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 700,
              fontSize: '18px',
              flexShrink: 0,
              boxShadow: '0 2px 8px rgba(99, 102, 241, 0.28)',
            }}
          >
            C
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.9 }}>
            <Typography
              variant="h6"
              component="span"
              sx={{
                fontWeight: 700,
                color: '#1e293b',
                fontSize: { xs: '1rem', sm: '1.2rem' },
                letterSpacing: '-0.4px',
              }}
            >
              Caelus
            </Typography>
            <Chip
              label="DEMO"
              size="small"
              sx={{
                height: 22,
                fontSize: '0.68rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                color: '#4f46e5',
                backgroundColor: '#eef2ff',
                border: '1px solid #c7d2fe',
              }}
            />
          </Box>
        </Box>

        {/* Center - Global Inline Search Bar */}
        <Box
          sx={{
            position: { xs: 'relative', md: 'absolute' },
            left: { md: '50%' },
            transform: { md: 'translateX(-50%)' },
            width: { xs: '42%', md: '100%' },
            maxWidth: '460px',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          {handleSearch && (
            <InlineSearch
              variant="navbar"
              handleSearch={handleSearch}
              setSearchQuery={setSearchQuery || (() => {})}
              onLocationSelect={onLocationSelect}
              onSearchTrigger={onSearchTrigger}
            />
          )}
        </Box>

        {/* Right - Guided Story Trigger & Language */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
          {onToggleStory && (
            <Tooltip
              title={
                isStoryOpen
                  ? (isFr ? 'Fermer la visite guidée' : 'Exit guided story')
                  : (isFr ? 'Lancer la visite guidée interactive (mode StoryMaps)' : 'Launch interactive StoryMaps guided tour')
              }
            >
              <Button
                size="small"
                variant={isStoryOpen ? 'outlined' : 'contained'}
                startIcon={<AutoStoriesIcon sx={{ fontSize: 16 }} />}
                onClick={onToggleStory}
                sx={{
                  borderRadius: '10px',
                  px: 1.5,
                  py: 0.6,
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  textTransform: 'none',
                  whiteSpace: 'nowrap',
                  ...(isStoryOpen
                    ? {
                        color: '#4f46e5',
                        borderColor: '#c7d2fe',
                        backgroundColor: '#eef2ff',
                        '&:hover': {
                          borderColor: '#818cf8',
                          backgroundColor: '#e0e7ff',
                        },
                      }
                    : {
                        background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                        color: '#ffffff',
                        boxShadow: '0 4px 12px rgba(79, 70, 229, 0.25)',
                        '&:hover': {
                          background: 'linear-gradient(135deg, #4f46e5 0%, #4338ca 100%)',
                          boxShadow: '0 6px 16px rgba(79, 70, 229, 0.35)',
                        },
                      }),
                }}
              >
                {isStoryOpen
                  ? (isFr ? 'Exploration libre' : 'Free Explore')
                  : (isFr ? 'Visite guidée' : 'Guided Story')}
              </Button>
            </Tooltip>
          )}
          <LanguageSwitcher />
        </Box>
      </Box>
    </Paper>
  );
};

export default React.memo(Navbar);
