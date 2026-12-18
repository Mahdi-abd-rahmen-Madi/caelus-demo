import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PlaceIcon from '@mui/icons-material/Place';
import SearchIcon from '@mui/icons-material/Search';
import { Box, Paper, Tooltip, Typography } from '@mui/material';
import { memo, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { EnhancedFilterProps } from '../../types/dashboard';
import { SuitableParcelsList } from '../SuitableParcelsList';
import { Filters } from './Filters';

interface SidePanelProps {
  tabValue: number;
  searchQuery: string;
  radius: number;
  location: [number, number];
  onSearchClick: () => void;
  onFlyToParcel?: (parcel: any) => void;
  enhancedFilters?: EnhancedFilterProps;
  onEnhancedFilterChange?: (filters: EnhancedFilterProps) => void;
  selectedZoneTypes?: string[];
  onZoneTypeChange?: (zoneType: string, checked: boolean) => void;
  onPinLocationChange?: (location: [number, number] | null) => void;
  isPinMode?: boolean;
  pinLocation?: { lng: number; lat: number; isValid?: boolean } | null;
  onTogglePinMode?: () => void;
  onRemovePin?: () => void;
  hasSearched?: boolean;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const SidePanel = ({
  radius,
  location,
  onSearchClick,
  onFlyToParcel,
  enhancedFilters,
  onEnhancedFilterChange,
  selectedZoneTypes = [],
  onZoneTypeChange,
  onPinLocationChange,
  isPinMode = false,
  pinLocation = null,
  onTogglePinMode,
  onRemovePin,
  hasSearched = false,
  isCollapsed = true,
  onToggleCollapse
}: SidePanelProps) => {
  const { t } = useTranslation();
  const [isHoverPeeked, setIsHoverPeeked] = useState(false);
  const hoverTimeoutRef = useRef<number | null>(null);

  const isEffectivelyCollapsed = isCollapsed && !isHoverPeeked;

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current !== null) {
      window.clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    window.dispatchEvent(new CustomEvent('caelus:sidepanel-hover', { detail: { isHovered: true } }));
    if (isCollapsed) setIsHoverPeeked(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = window.setTimeout(() => {
      setIsHoverPeeked(false);
      window.dispatchEvent(new CustomEvent('caelus:sidepanel-hover', { detail: { isHovered: false } }));
    }, 300);
  };

  const handleToggleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isCollapsed) {
      if (hoverTimeoutRef.current !== null) {
        window.clearTimeout(hoverTimeoutRef.current);
        hoverTimeoutRef.current = null;
      }
      setIsHoverPeeked(false);
      window.dispatchEvent(new CustomEvent('caelus:sidepanel-hover', { detail: { isHovered: false } }));
    }
    onToggleCollapse?.();
  };

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current !== null) {
        window.clearTimeout(hoverTimeoutRef.current);
      }
      window.dispatchEvent(new CustomEvent('caelus:sidepanel-hover', { detail: { isHovered: false } }));
    };
  }, []);

  const handleRemovePin = () => {
    if (onRemovePin) {
      onRemovePin();
    }
    if (onPinLocationChange) {
      onPinLocationChange(null);
    }
  };

  return (
    <Box
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      sx={{
        position: 'fixed',
        left: 0,
        top: 64,
        height: 'calc(100vh - 64px)',
        zIndex: 1050,
        pointerEvents: 'none',
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: '280px',
          height: '100%',
          position: 'absolute',
          left: 0,
          top: 0,
          zIndex: 1050,
          background: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(12px)',
          borderRadius: 0,
          borderRight: '1px solid rgba(226, 232, 240, 0.9)',
          boxShadow: '4px 0 20px rgba(15, 23, 42, 0.08)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          margin: 0,
          padding: 0,
          pointerEvents: 'auto',
          transform: isEffectivelyCollapsed ? 'translateX(-100%)' : 'translateX(0)',
          transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        {/* Header */}
        <Box
          sx={{
            p: 2,
            pb: 1.5,
            display: 'flex',
            flexDirection: 'column',
            gap: 1.25,
            background: 'linear-gradient(180deg, rgba(99, 102, 241, 0.06) 0%, rgba(255, 255, 255, 0) 100%)',
            borderBottom: '1px solid rgba(226, 232, 240, 0.8)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
              <Box
                onClick={onSearchClick}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 34,
                  height: 34,
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  boxShadow: '0 4px 10px rgba(99, 102, 241, 0.3)',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                <SearchIcon sx={{ color: 'white', fontSize: 18 }} />
              </Box>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0f172a', lineHeight: 1.2 }}>
                  Recherche & Parcelles
                </Typography>
                <Typography variant="caption" sx={{ color: '#64748b', fontSize: '11px' }}>
                  Zone d&apos;étude Avignon
                </Typography>
              </Box>
            </Box>

            <Tooltip title={isPinMode ? 'Annuler le repère' : pinLocation ? 'Supprimer le repère' : 'Placer un repère sur la carte'} arrow>
              <Box
                onClick={(e) => {
                  e.stopPropagation();
                  if (pinLocation) {
                    handleRemovePin();
                  } else {
                    onTogglePinMode?.();
                  }
                }}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 32,
                  height: 32,
                  borderRadius: '10px',
                  background: isPinMode
                    ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
                    : pinLocation
                      ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                      : '#f1f5f9',
                  color: isPinMode || pinLocation ? '#ffffff' : '#475569',
                  cursor: 'pointer',
                  border: isPinMode || pinLocation ? 'none' : '1px solid #e2e8f0',
                  transition: 'all 0.15s ease',
                  '&:hover': {
                    transform: 'translateY(-1px)',
                    boxShadow: '0 4px 10px rgba(15, 23, 42, 0.12)',
                  },
                }}
              >
                <LocationOnIcon sx={{ fontSize: 17 }} />
              </Box>
            </Tooltip>
          </Box>

          {pinLocation && (
            <Typography variant="caption" sx={{ fontSize: '10.5px', color: '#059669', fontWeight: 600 }}>
              Repère: {pinLocation.lat.toFixed(4)}, {pinLocation.lng.toFixed(4)}
            </Typography>
          )}

          {isPinMode && (
            <Typography variant="caption" sx={{ fontSize: '10.5px', color: '#ef4444', fontWeight: 600 }}>
              Cliquez sur la carte pour placer un repère
            </Typography>
          )}
        </Box>

        {/* Main Content Area */}
        <Box sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {!hasSearched && (
            <Box sx={{ p: 1.5 }}>
              <Box
                onClick={onSearchClick}
                sx={{
                  textAlign: 'center',
                  py: 3,
                  px: 2,
                  backgroundColor: '#f8fafc',
                  borderRadius: '12px',
                  border: '1px solid rgba(226, 232, 240, 0.9)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 1,
                  cursor: 'pointer',
                  transition: 'border-color 0.2s ease',
                  '&:hover': {
                    borderColor: '#a5b4fc',
                  },
                }}
              >
                <Typography variant="body2" sx={{ fontSize: '12px', color: '#334155', fontWeight: 600 }}>
                  {t('drop_pin_or_search_to_view_parcels')}
                </Typography>
                <Typography variant="caption" sx={{ fontSize: '11px', color: '#64748b' }}>
                  {t('search_by_location_or_drop_pin_on_map')}
                </Typography>
              </Box>
            </Box>
          )}

          {hasSearched && onFlyToParcel && (
            <SuitableParcelsList
              location={location}
              radius={radius}
              onFlyToParcel={onFlyToParcel}
              enhancedFilters={enhancedFilters}
              selectedZoneTypes={selectedZoneTypes}
            />
          )}
        </Box>

        {/* Advanced Filters */}
        {hasSearched && (
          <Box sx={{
            position: 'sticky',
            bottom: 0,
            backgroundColor: 'rgba(255, 255, 255, 0.98)',
            borderTop: '1px solid rgba(226, 232, 240, 0.8)',
            zIndex: 10
          }}>
            <Filters
              enhancedFilters={enhancedFilters}
              onEnhancedFilterChange={onEnhancedFilterChange}
              selectedZoneTypes={selectedZoneTypes}
              onZoneTypeChange={onZoneTypeChange}
            />
          </Box>
        )}

        {/* Footer tip matching CAELUS frontend */}
        <Box sx={{
          px: 1.5,
          py: 1.25,
          backgroundColor: '#f8fafc',
          m: 1.5,
          mt: 'auto',
          borderRadius: '12px',
          border: '1px solid rgba(226, 232, 240, 0.8)'
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 22,
                height: 22,
                borderRadius: '6px',
                backgroundColor: '#ecfdf5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <PlaceIcon sx={{ fontSize: 13, color: '#10b981' }} />
            </Box>
            <Typography variant="caption" sx={{
              fontSize: '11px',
              color: '#334155',
              fontWeight: 600,
              lineHeight: 1.3
            }}>
              Sélectionnez des parcelles sur la carte pour inspecter les risques
            </Typography>
          </Box>
          <Typography variant="caption" sx={{
            fontSize: '10px',
            color: '#94a3b8',
            display: 'block',
            mt: 0.5,
            pl: 3.75
          }}>
            Données cadastrales & BRGM Géorisques
          </Typography>
        </Box>
      </Paper>

      {/* Left-Edge Floating Collapse Toggle Tab */}
      <Box
        onClick={handleToggleClick}
        aria-label={isCollapsed ? 'Open side panel' : 'Collapse side panel'}
        sx={{
          position: 'absolute',
          left: 280,
          top: '50%',
          transform: isEffectivelyCollapsed ? 'translate(-280px, -50%)' : 'translate(0, -50%)',
          width: 28,
          height: 64,
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          border: '1px solid rgba(0, 0, 0, 0.05)',
          borderLeft: 'none',
          borderRadius: '0 12px 12px 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          pointerEvents: 'auto',
          boxShadow: '4px 0 12px rgba(0,0,0,0.08)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          color: '#64748b',
          '&:hover': {
            backgroundColor: '#ffffff',
            color: '#3b82f6',
            width: 32,
            boxShadow: '6px 0 16px rgba(0,0,0,0.12)',
          },
          '&::before': {
            content: '""',
            position: 'absolute',
            top: -40,
            bottom: -40,
            left: -20,
            right: -40,
          }
        }}
      >
        {isEffectivelyCollapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
      </Box>
    </Box>
  );
};

export default memo(SidePanel);
