import React from 'react';
import { Box, Typography } from '@mui/material';

export interface LayerGroupSectionProps {
  title: string;
  color: string;
  backgroundColor: string;
  children: React.ReactNode;
  sx?: object;
}

const LayerGroupSection: React.FC<LayerGroupSectionProps> = ({
  title,
  color,
  backgroundColor,
  children,
  sx = {}
}) => {
  return (
    <Box sx={{ mt: 1.5, px: 1 }}>
      <Box sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 0.5,
        p: 1,
        backgroundColor: backgroundColor,
        borderRadius: '12px',
        border: '1px solid rgba(226, 232, 240, 0.6)',
        ...sx
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 0.5, mb: 0.5 }}>
          <Box sx={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: color, flexShrink: 0 }} />
          <Typography variant="caption" sx={{
            fontSize: '11px',
            fontWeight: 700,
            color: color,
            textTransform: 'uppercase',
            letterSpacing: '0.04em'
          }}>
            {title}
          </Typography>
        </Box>
        {children}
      </Box>
    </Box>
  );
};

export default LayerGroupSection;
