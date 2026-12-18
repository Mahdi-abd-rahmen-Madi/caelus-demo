import {
  CenterFocusStrong,
  Edit,
  Fullscreen,
  Grid3x3,
  Layers,
  MyLocation,
  SquareFoot,
  Straighten,
  Warning
} from '@mui/icons-material';
import {
  Box,
  IconButton,
  Typography,
  useTheme
} from '@mui/material';
import React, { memo, useCallback, useMemo, useState } from 'react';

export interface QuickActionsProps {
  onCenterMap?: () => void;
  onResetView?: () => void;
  onFullscreen?: () => void;
  onToggleGrid?: () => void;
  onToggleMeasure?: () => void;
  onToggleBuffer?: () => void;
  onTogglePinMode?: () => void;
  onToggleParcelles?: () => void;
  onToggleRisques?: () => void;
  isGridActive?: boolean;
  isMeasureActive?: boolean;
  isBufferActive?: boolean;
  isPinModeActive?: boolean;
  isParcellesActive?: boolean;
  isRisquesActive?: boolean;
  orientation?: 'vertical' | 'horizontal';
}

interface DockActionItem {
  id: string;
  icon: React.ReactNode;
  label: string;
  subtitle: string;
  shortcut?: string;
  color: string;
  isActive: boolean;
  onClick: () => void;
  isDividerAfter?: boolean;
}

export const QuickActions: React.FC<QuickActionsProps> = memo(({
  onCenterMap,
  onResetView,
  onFullscreen,
  onToggleGrid,
  onToggleMeasure,
  onToggleBuffer,
  onTogglePinMode,
  onToggleParcelles,
  onToggleRisques,
  isGridActive = false,
  isMeasureActive = false,
  isBufferActive = false,
  isPinModeActive = false,
  isParcellesActive = false,
  isRisquesActive = false,
  orientation = 'horizontal'
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const handleCenterMap = useCallback(() => onCenterMap?.(), [onCenterMap]);
  const handleResetView = useCallback(() => onResetView?.(), [onResetView]);
  const handleFullscreen = useCallback(() => onFullscreen?.(), [onFullscreen]);
  const handleToggleGrid = useCallback(() => onToggleGrid?.(), [onToggleGrid]);
  const handleToggleMeasure = useCallback(() => onToggleMeasure?.(), [onToggleMeasure]);
  const handleToggleBuffer = useCallback(() => onToggleBuffer?.(), [onToggleBuffer]);
  const handleTogglePin = useCallback(() => onTogglePinMode?.(), [onTogglePinMode]);
  const handleToggleParcelles = useCallback(() => onToggleParcelles?.(), [onToggleParcelles]);
  const handleToggleRisques = useCallback(() => onToggleRisques?.(), [onToggleRisques]);

  const dockItems: DockActionItem[] = useMemo(() => [
    {
      id: 'center',
      icon: <MyLocation sx={{ fontSize: 20 }} />,
      label: 'Centrer sur Avignon',
      subtitle: 'Zone de démonstration',
      color: '#6366f1',
      isActive: false,
      onClick: handleCenterMap
    },
    {
      id: 'reset',
      icon: <CenterFocusStrong sx={{ fontSize: 20 }} />,
      label: 'Vue globale',
      subtitle: 'Réinitialiser la vue',
      color: '#8b5cf6',
      isActive: false,
      onClick: handleResetView
    },
    {
      id: 'fullscreen',
      icon: <Fullscreen sx={{ fontSize: 20 }} />,
      label: 'Plein écran',
      subtitle: "Basculer l'affichage",
      shortcut: 'F',
      color: '#06b6d4',
      isActive: false,
      onClick: handleFullscreen
    },
    {
      id: 'grid',
      icon: <Grid3x3 sx={{ fontSize: 20 }} />,
      label: 'Carroyage',
      subtitle: 'Grille métrique',
      shortcut: 'G',
      color: '#3b82f6',
      isActive: isGridActive,
      onClick: handleToggleGrid,
      isDividerAfter: true
    },
    {
      id: 'measure',
      icon: <Straighten sx={{ fontSize: 20 }} />,
      label: 'Mesure Distance',
      subtitle: 'Règle kilométrique',
      shortcut: 'M',
      color: '#f59e0b',
      isActive: isMeasureActive,
      onClick: handleToggleMeasure
    },
    {
      id: 'buffer',
      icon: <SquareFoot sx={{ fontSize: 20 }} />,
      label: 'Zone Tampon',
      subtitle: 'Rayon de proximité',
      shortcut: 'B',
      color: '#10b981',
      isActive: isBufferActive,
      onClick: handleToggleBuffer
    },
    {
      id: 'pin',
      icon: <Edit sx={{ fontSize: 20 }} />,
      label: 'Placer un Repère',
      subtitle: "Point d'analyse",
      color: '#ec4899',
      isActive: isPinModeActive,
      onClick: handleTogglePin,
      isDividerAfter: true
    },
    {
      id: 'parcelles',
      icon: <Layers sx={{ fontSize: 20 }} />,
      label: 'Couche Parcelles',
      subtitle: 'Cadastre PCI & PLU',
      color: '#14b8a6',
      isActive: isParcellesActive,
      onClick: handleToggleParcelles
    },
    {
      id: 'risques',
      icon: <Warning sx={{ fontSize: 20 }} />,
      label: 'Couche Risques',
      subtitle: 'Inondation, séisme, Seveso',
      color: '#ef4444',
      isActive: isRisquesActive,
      onClick: handleToggleRisques
    }
  ], [
    handleCenterMap,
    handleResetView,
    handleFullscreen,
    handleToggleGrid,
    isGridActive,
    handleToggleMeasure,
    isMeasureActive,
    handleToggleBuffer,
    isBufferActive,
    handleTogglePin,
    isPinModeActive,
    handleToggleParcelles,
    isParcellesActive,
    handleToggleRisques,
    isRisquesActive
  ]);

  const activeDisplay = useMemo(() => {
    if (hoveredIndex !== null && dockItems[hoveredIndex]) {
      const item = dockItems[hoveredIndex];
      return {
        title: item.label,
        subtitle: item.subtitle,
        shortcut: item.shortcut,
        color: item.color,
        isActive: item.isActive
      };
    }

    if (isBufferActive) {
      return {
        title: 'Zone Tampon active',
        subtitle: 'Déplacez le rayon sur la carte',
        shortcut: 'B',
        color: '#10b981',
        isActive: true
      };
    }
    if (isMeasureActive) {
      return {
        title: 'Règle de Mesure active',
        subtitle: 'Cliquez 2 points sur la carte',
        shortcut: 'M',
        color: '#f59e0b',
        isActive: true
      };
    }
    if (isPinModeActive) {
      return {
        title: 'Placement de repère actif',
        subtitle: 'Cliquez sur la carte pour analyser',
        color: '#ec4899',
        isActive: true
      };
    }

    return null;
  }, [hoveredIndex, dockItems, isBufferActive, isMeasureActive, isPinModeActive]);

  const isHorizontal = orientation === 'horizontal';

  return (
    <Box
      className="tour-quick-actions"
      onMouseLeave={() => setHoveredIndex(null)}
      sx={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 0.6,
        p: 0.75,
        borderRadius: '30px',
        background: isDark
          ? 'linear-gradient(135deg, rgba(30, 41, 59, 0.88) 0%, rgba(15, 23, 42, 0.82) 100%)'
          : 'linear-gradient(135deg, rgba(255, 255, 255, 0.90) 0%, rgba(255, 255, 255, 0.72) 100%)',
        backdropFilter: 'blur(22px) saturate(190%)',
        WebkitBackdropFilter: 'blur(22px) saturate(190%)',
        border: isDark
          ? '1px solid rgba(255, 255, 255, 0.14)'
          : '1px solid rgba(255, 255, 255, 0.9)',
        boxShadow: isDark
          ? '0 24px 48px -12px rgba(0, 0, 0, 0.55), inset 0 1px 1px rgba(255, 255, 255, 0.16)'
          : '0 20px 45px -10px rgba(0, 0, 0, 0.16), 0 0 0 1px rgba(255, 255, 255, 0.7), inset 0 1.5px 2px rgba(255, 255, 255, 0.95), inset 0 -1.5px 2px rgba(0, 0, 0, 0.04)',
        overflow: 'visible',
        userSelect: 'none',
        transition: 'box-shadow 0.3s ease, border-color 0.3s ease'
      }}
    >
      {/* Dynamic Island Label inside the dock */}
      <Box
        sx={{
          overflow: 'hidden',
          maxHeight: activeDisplay ? 36 : 0,
          opacity: activeDisplay ? 1 : 0,
          transform: activeDisplay ? 'translateY(0) scale(1)' : 'translateY(6px) scale(0.96)',
          transition: 'max-height 0.28s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease, transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
          pointerEvents: 'none',
          display: 'flex',
          justifyContent: 'center',
          width: '100%'
        }}
      >
        {activeDisplay && (
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.9,
              px: 1.5,
              py: 0.45,
              borderRadius: '9999px',
              background: isDark
                ? 'rgba(15, 23, 42, 0.85)'
                : 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(12px)',
              border: isDark
                ? '1px solid rgba(255, 255, 255, 0.12)'
                : '1px solid rgba(0, 0, 0, 0.08)',
              boxShadow: isDark
                ? '0 4px 12px rgba(0,0,0,0.3)'
                : '0 4px 14px rgba(0, 0, 0, 0.08)'
            }}
          >
            <Box
              sx={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                backgroundColor: activeDisplay.color,
                boxShadow: `0 0 10px ${activeDisplay.color}`,
                flexShrink: 0
              }}
            />

            <Typography
              sx={{
                fontSize: 12.5,
                fontWeight: 650,
                color: isDark ? '#f8fafc' : '#0f172a',
                letterSpacing: '-0.01em',
                whiteSpace: 'nowrap'
              }}
            >
              {activeDisplay.title}
            </Typography>

            {activeDisplay.subtitle && (
              <Typography
                sx={{
                  fontSize: 11,
                  color: isDark ? '#94a3b8' : '#64748b',
                  whiteSpace: 'nowrap',
                  fontWeight: 450
                }}
              >
                • {activeDisplay.subtitle}
              </Typography>
            )}

            {activeDisplay.shortcut && (
              <Box
                sx={{
                  px: 0.7,
                  py: 0.15,
                  borderRadius: '4px',
                  background: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(15, 23, 42, 0.07)',
                  border: isDark ? '1px solid rgba(255, 255, 255, 0.16)' : '1px solid rgba(15, 23, 42, 0.1)',
                  color: isDark ? '#cbd5e1' : '#334155',
                  fontSize: 10,
                  fontWeight: 700,
                  fontFamily: 'monospace',
                  lineHeight: 1
                }}
              >
                {activeDisplay.shortcut}
              </Box>
            )}

            {activeDisplay.isActive && (
              <Box
                sx={{
                  px: 0.8,
                  py: 0.15,
                  borderRadius: '9999px',
                  background: `${activeDisplay.color}22`,
                  border: `1px solid ${activeDisplay.color}44`,
                  color: activeDisplay.color,
                  fontSize: 10,
                  fontWeight: 700,
                  lineHeight: 1.1
                }}
              >
                Actif
              </Box>
            )}
          </Box>
        )}
      </Box>

      {/* Dock Icons Shelf */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: isHorizontal ? 'row' : 'column',
          alignItems: 'center',
          gap: 0.8,
          px: 0.6,
          py: 0.25,
          overflow: 'visible'
        }}
      >
        {dockItems.map((item, index) => {
          const isHovered = hoveredIndex === index;
          const isNeighbor = hoveredIndex !== null && Math.abs(hoveredIndex - index) === 1;

          let scale = 1;
          let translateY = 0;
          if (isHovered) {
            scale = 1.26;
            translateY = isHorizontal ? -6 : 0;
          } else if (isNeighbor) {
            scale = 1.10;
            translateY = isHorizontal ? -2.5 : 0;
          }

          return (
            <React.Fragment key={item.id}>
              <Box
                sx={{
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  transform: `scale(${scale}) translateY(${translateY}px)`,
                  transition: 'transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  zIndex: isHovered ? 20 : isNeighbor ? 10 : 1,
                  cursor: 'pointer'
                }}
                onMouseEnter={() => setHoveredIndex(index)}
              >
                <IconButton
                  size="small"
                  onClick={item.onClick}
                  aria-label={item.label}
                  sx={{
                    width: 38,
                    height: 38,
                    borderRadius: '50%',
                    backgroundColor: item.isActive
                      ? `${item.color}28`
                      : isHovered
                        ? `${item.color}18`
                        : isDark
                          ? 'rgba(255, 255, 255, 0.04)'
                          : 'rgba(0, 0, 0, 0.02)',
                    color: item.isActive
                      ? item.color
                      : isHovered
                        ? item.color
                        : isDark
                          ? '#94a3b8'
                          : '#526071',
                    border: item.isActive
                      ? `1.5px solid ${item.color}77`
                      : isHovered
                        ? `1px solid ${item.color}44`
                        : '1px solid transparent',
                    boxShadow: item.isActive
                      ? `0 0 14px ${item.color}55, inset 0 0 8px ${item.color}22`
                      : isHovered
                        ? `0 8px 18px -4px ${item.color}55`
                        : 'none',
                    transition: 'all 0.22s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    '&:hover': {
                      backgroundColor: `${item.color}24`
                    },
                    '&:active': {
                      transform: 'scale(0.92)'
                    }
                  }}
                >
                  {item.icon}
                </IconButton>

                {/* Glowing LED indicator dot for active features */}
                <Box
                  sx={{
                    width: 4.5,
                    height: 4.5,
                    borderRadius: '50%',
                    backgroundColor: item.color,
                    boxShadow: item.isActive ? `0 0 8px ${item.color}` : 'none',
                    opacity: item.isActive ? 1 : 0,
                    transform: item.isActive ? 'scale(1)' : 'scale(0)',
                    transition: 'all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    mt: 0.35
                  }}
                />
              </Box>

              {item.isDividerAfter && (
                <Box
                  sx={{
                    width: isHorizontal ? '1px' : '22px',
                    height: isHorizontal ? '22px' : '1px',
                    background: isDark
                      ? 'linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.16), transparent)'
                      : 'linear-gradient(to bottom, transparent, rgba(0, 0, 0, 0.14), transparent)',
                    mx: isHorizontal ? 0.4 : 0,
                    my: isHorizontal ? 0 : 0.4,
                    flexShrink: 0
                  }}
                />
              )}
            </React.Fragment>
          );
        })}
      </Box>
    </Box>
  );
});

export default QuickActions;
