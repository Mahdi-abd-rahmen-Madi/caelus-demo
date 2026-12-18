import React from 'react';
import { Paper, Typography, Box, Chip } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import BoltIcon from '@mui/icons-material/Bolt';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';

interface NavbarProps {
  onSearchClick?: () => void;
  searchQuery?: string;
}

const Navbar: React.FC<NavbarProps> = ({
  onSearchClick,
  searchQuery,
}) => {
  const { t } = useTranslation();
  return (
    <Paper
      elevation={0}
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 64,
        zIndex: (theme) => theme.zIndex.drawer + 2,
        backgroundColor: '#ffffff',
        borderRadius: 0,
        borderBottom: '1px solid #e2e8f0',
        boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)',
        display: 'flex',
        alignItems: 'center',
        padding: { xs: '0 12px', sm: '0 24px' },
      }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'auto 1fr auto', md: '1fr minmax(280px, 440px) 1fr' },
          alignItems: 'center',
          gap: 2,
          width: '100%',
        }}
      >
        {/* Left - Brand */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
          <Box
            sx={{
              width: 34,
              height: 34,
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 700,
              fontSize: '1.05rem',
              boxShadow: '0 2px 8px rgba(79, 70, 229, 0.28)',
              flexShrink: 0,
            }}
          >
            C
          </Box>
          <Typography
            variant="h6"
            component="div"
            sx={{
              fontWeight: 700,
              color: '#0f172a',
              letterSpacing: '-0.02em',
              fontSize: { xs: '1rem', sm: '1.15rem' },
            }}
          >
            Caelus
          </Typography>
          <Chip
            label="by Cometa"
            size="small"
            sx={{
              display: { xs: 'none', sm: 'inline-flex' },
              height: 22,
              fontWeight: 500,
              fontSize: '0.72rem',
              bgcolor: '#f8fafc',
              color: '#475569',
              border: '1px solid #e2e8f0',
            }}
          />
        </Box>

        {/* Center - Pill Search Bar */}
        <Box
          component="button"
          type="button"
          onClick={onSearchClick}
          aria-label={t('search_location') || 'Entrez une localisation'}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.25,
            width: '100%',
            height: 40,
            px: 2,
            borderRadius: '999px',
            border: '1px solid #e2e8f0',
            backgroundColor: '#ffffff',
            boxShadow: '0 1px 4px rgba(15, 23, 42, 0.04)',
            color: searchQuery ? '#0f172a' : '#64748b',
            fontSize: '0.875rem',
            fontWeight: 400,
            cursor: 'pointer',
            textAlign: 'left',
            transition: 'all 0.2s ease',
            '&:hover': {
              borderColor: '#cbd5e1',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.06)',
              backgroundColor: '#f8fafc',
            },
          }}
        >
          <SearchIcon sx={{ fontSize: 18, color: '#94a3b8', flexShrink: 0 }} />
          <Typography
            variant="body2"
            noWrap
            sx={{
              color: searchQuery ? '#0f172a' : '#64748b',
              fontSize: '0.875rem',
              fontWeight: searchQuery ? 500 : 400,
            }}
          >
            {searchQuery || t('search_location') || 'Entrez une localisation'}
          </Typography>
        </Box>

        {/* Right - Demo Pill & Language Switcher */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 1.5 }}>
          <Chip
            icon={<BoltIcon sx={{ fontSize: 15, color: '#b45309 !important' }} />}
            label="Demo • Avignon"
            size="small"
            sx={{
              display: { xs: 'none', sm: 'inline-flex' },
              height: 30,
              px: 0.5,
              fontWeight: 600,
              fontSize: '0.75rem',
              bgcolor: '#fef9c3',
              color: '#92400e',
              border: '1px solid #fde68a',
              borderRadius: '999px',
            }}
          />
          <LanguageSwitcher />
        </Box>
      </Box>
    </Paper>
  );
};

export default Navbar;
