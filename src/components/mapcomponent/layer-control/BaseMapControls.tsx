import React from 'react';
import { Box, Typography } from '@mui/material';
import MapIcon from '@mui/icons-material/Map';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import SatelliteAltIcon from '@mui/icons-material/SatelliteAlt';
import { useTranslation } from 'react-i18next';
import type { BaseMapType } from '../../../types/dashboard';

export interface BaseMapControlsProps {
  internalSelectedBaseMap: BaseMapType;
  onBaseMapChange: (value: BaseMapType) => void;
}

const BaseMapControls: React.FC<BaseMapControlsProps> = ({
  internalSelectedBaseMap,
  onBaseMapChange
}) => {
  const { t } = useTranslation();

  const baseMaps = [
    { value: 'maptiler-satellite', icon: SatelliteAltIcon, label: 'Satellite' },
    { value: 'carto-positron', icon: LightModeIcon, label: 'Light' },
    { value: 'carto-darkmatter', icon: DarkModeIcon, label: 'Dark' },
    { value: 'osm', icon: MapIcon, label: 'OSM' },
    { value: 'osm-hot', icon: LocalFireDepartmentIcon, label: 'HOT' },
  ] as const;

  return (
    <Box sx={{ px: 1, pt: 1.25, pb: 0.75 }}>
      <Box
        sx={{
          p: 1,
          borderRadius: '12px',
          backgroundColor: 'rgba(248, 250, 252, 0.9)',
          border: '1px solid rgba(226, 232, 240, 0.7)',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 0.5, mb: 0.75 }}>
          <Box sx={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#6366f1' }} />
          <Typography
            variant="caption"
            sx={{
              fontSize: '11px',
              fontWeight: 700,
              color: '#6366f1',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
            }}
          >
            {t('base_map')}
          </Typography>
        </Box>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0.6 }}>
          {baseMaps.map((map) => {
            const isSelected = internalSelectedBaseMap === map.value;
            return (
              <Box
                key={map.value}
                onClick={() => onBaseMapChange(map.value as BaseMapType)}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 0.35,
                  py: 0.7,
                  px: 0.4,
                  borderRadius: '10px',
                  backgroundColor: isSelected ? 'rgba(99, 102, 241, 0.12)' : '#ffffff',
                  border: isSelected
                    ? '1.5px solid rgba(99, 102, 241, 0.5)'
                    : '1px solid rgba(226, 232, 240, 0.9)',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  '&:hover': {
                    backgroundColor: 'rgba(99, 102, 241, 0.08)',
                    borderColor: 'rgba(99, 102, 241, 0.35)',
                  },
                }}
              >
                <map.icon
                  sx={{
                    fontSize: 15,
                    color: isSelected ? '#4f46e5' : '#64748b',
                  }}
                />
                <Typography
                  variant="caption"
                  sx={{
                    fontSize: '10px',
                    fontWeight: isSelected ? 700 : 500,
                    color: isSelected ? '#4338ca' : '#475569',
                    lineHeight: 1.1,
                  }}
                >
                  {map.label}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
};

export default BaseMapControls;
