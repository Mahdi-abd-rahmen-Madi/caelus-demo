import React from 'react';
import { Box, ButtonBase, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { APP_CONFIG } from '../config/appConfig';

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();

  const currentLanguage = (
    (localStorage.getItem('caelus_language') as 'fr' | 'en') ||
    (i18n.language?.startsWith('fr') ? 'fr' : 'en')
  );

  const handleLanguageChange = (newLanguage: 'fr' | 'en') => {
    i18n.changeLanguage(newLanguage);
    if (APP_CONFIG.i18n.persistLanguage) {
      localStorage.setItem('caelus_language', newLanguage);
    }
  };

  return (
    <Box
      role="group"
      aria-label="Language switcher"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        p: '3px',
        borderRadius: '10px',
        backgroundColor: '#f1f5f9',
        border: '1px solid #e2e8f0',
      }}
    >
      {(['en', 'fr'] as const).map((lang) => {
        const active = currentLanguage === lang;
        return (
          <ButtonBase
            key={lang}
            onClick={() => handleLanguageChange(lang)}
            sx={{
              px: 1.1,
              py: 0.45,
              borderRadius: '7px',
              backgroundColor: active ? '#ffffff' : 'transparent',
              boxShadow: active ? '0 1px 3px rgba(15, 23, 42, 0.1)' : 'none',
              transition: 'all 0.15s ease',
            }}
          >
            <Typography
              component="span"
              sx={{
                fontSize: '0.72rem',
                fontWeight: active ? 700 : 500,
                color: active ? '#0f172a' : '#64748b',
                textTransform: 'uppercase',
                letterSpacing: '0.03em',
                lineHeight: 1,
              }}
            >
              {lang}
            </Typography>
          </ButtonBase>
        );
      })}
    </Box>
  );
};

export default LanguageSwitcher;
