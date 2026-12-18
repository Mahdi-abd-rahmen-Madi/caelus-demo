import React from 'react';
import { Box, Chip, Paper, Tooltip, Typography } from '@mui/material';
import BoltIcon from '@mui/icons-material/Bolt';
import LanguageSwitcher from './LanguageSwitcher';
import { InlineSearch } from './mapcomponent/InlineSearch';

interface NavbarProps {
  searchQuery?: string;
  handleSearch?: (event: React.FormEvent) => void;
  setSearchQuery?: (query: string) => void;
  onLocationSelect?: (location: [number, number], type?: string) => void;
  onSearchTrigger?: (location: [number, number]) => void;
}

const Navbar: React.FC<NavbarProps> = ({
  handleSearch,
  setSearchQuery,
  onLocationSelect,
  onSearchTrigger,
}) => {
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
        {/* Left - Brand */}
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
            }}
          >
            C
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.75 }}>
            <Typography
              variant="h6"
              component="span"
              sx={{
                fontWeight: 700,
                color: '#1e293b',
                fontSize: { xs: '1rem', sm: '1.25rem' },
                letterSpacing: '-0.5px',
              }}
            >
              Caelus
            </Typography>
            <Typography
              component="a"
              href="https://cometa.fr"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                fontSize: '0.75rem',
                fontWeight: 500,
                color: '#64748b',
                textDecoration: 'none',
                display: { xs: 'none', sm: 'inline-flex' },
                alignItems: 'center',
                gap: '3px',
                px: 0.8,
                py: 0.2,
                borderRadius: '12px',
                backgroundColor: '#f1f5f9',
                border: '1px solid #e2e8f0',
                transition: 'all 0.2s ease',
                '&:hover': {
                  color: '#6366f1',
                  borderColor: '#c7d2fe',
                  backgroundColor: '#eef2ff',
                },
              }}
            >
              <span>by</span>
              <strong style={{ fontWeight: 700, color: '#1e293b' }}>Cometa</strong>
              <span style={{ fontSize: '0.65rem' }}>↗</span>
            </Typography>
          </Box>
        </Box>

        {/* Center - Global Inline Search Bar */}
        <Box
          sx={{
            position: { xs: 'relative', md: 'absolute' },
            left: { md: '50%' },
            transform: { md: 'translateX(-50%)' },
            width: { xs: '48%', md: '100%' },
            maxWidth: '500px',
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

        {/* Right - Demo Status Badge & Language */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Tooltip title="Démonstration interactive publique avec données géospatiales d'Avignon">
            <Chip
              icon={<BoltIcon sx={{ fontSize: '15px !important', color: '#ca8a04 !important' }} />}
              label="Démo • Avignon"
              size="small"
              sx={{
                display: { xs: 'none', sm: 'inline-flex' },
                fontWeight: 700,
                fontSize: '0.75rem',
                backgroundColor: 'rgba(234, 179, 8, 0.12)',
                color: '#854d0e',
                border: '1px solid rgba(234, 179, 8, 0.35)',
                transition: 'all 0.2s ease',
                '&:hover': {
                  transform: 'translateY(-1px)',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
                },
              }}
            />
          </Tooltip>
          <LanguageSwitcher />
        </Box>
      </Box>
    </Paper>
  );
};

export default React.memo(Navbar);
