import React from 'react';
import { Box, Switch, Typography } from '@mui/material';

export interface LayerToggleProps {
  checked: boolean;
  onChange: () => void;
  label: string | React.ReactNode;
  color?: string;
  size?: 'small' | 'medium';
  disabled?: boolean;
  indicator?: React.ReactNode;
  sx?: object;
  debugMode?: boolean;
  layerId?: string;
}

const LayerToggle: React.FC<LayerToggleProps> = ({
  checked,
  onChange,
  label,
  color = '#6366f1',
  size = 'small',
  disabled = false,
  indicator,
  sx = {},
  debugMode = false,
  layerId
}) => {
  const handleChange = () => {
    if (debugMode && layerId) {
      console.log(`[LayerToggle] Toggle ${layerId} changed from ${checked} to ${!checked}`);
    }
    onChange();
  };

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        px: 1,
        py: 0.4,
        borderRadius: '8px',
        transition: 'all 0.15s ease',
        '&:hover': {
          backgroundColor: 'rgba(99, 102, 241, 0.04)'
        },
        ...sx
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, pr: 0.5, flex: 1, minWidth: 0 }}>
        {indicator}
        <Typography
          variant="body2"
          component="div"
          noWrap
          title={typeof label === 'string' ? label : undefined}
          sx={{
            fontSize: '11.5px',
            fontWeight: checked ? 600 : 450,
            color: checked ? '#1e293b' : 'rgba(51, 65, 85, 0.9)',
            lineHeight: 1.3
          }}
        >
          {label}
        </Typography>
      </Box>
      <Switch
        checked={checked}
        onChange={handleChange}
        size={size}
        disabled={disabled}
        sx={{
          flexShrink: 0,
          '& .MuiSwitch-switchBase.Mui-checked': {
            color: color,
          },
          '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
            backgroundColor: `${color}44`,
          },
        }}
      />
    </Box>
  );
};

export default LayerToggle;
