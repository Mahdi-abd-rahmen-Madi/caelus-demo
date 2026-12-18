import LayersIcon from '@mui/icons-material/Layers';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { Box, Chip, Divider, Paper, Tooltip, Typography } from '@mui/material';
import React, { memo, useMemo, useRef, useState } from 'react';
import { MAP_CONFIG } from '../../../config/mapConfig';
import type { BaseMapType } from '../../../types/dashboard';
import BaseMapControls from './BaseMapControls';
import GeorisquesControls from './GeorisquesControls';
import IGNVectorControls from './IGNVectorControls';
import InfrastructureControls from './InfrastructureControls';
import ParcelControls from './ParcelControls';
import SettingsControls from './SettingsControls';
import UrbanPlanningControls from './UrbanPlanningControls';
import type {
    BDTOPOLayers,
    EnedisV2Layers,
    ICPEFilters,
    PCILayers,
    // SeismicZoneFilters removed - WMS shows all zones by default
    PLULayers
} from './types/layerControlTypes';

interface LayerControlProps {
  internalSelectedBaseMap: BaseMapType;
  currentZoom: number;
  showRailwayNetwork: boolean;
  showANFRStations?: boolean;
  // Enedis V2 props
  showEnedisV2Network: boolean;
  enedisV2Layers: EnedisV2Layers;
  // Canalisations props
  showCanalisationsNetwork: boolean;
  showIndustrialInstallations: boolean;
  icpeFilters: ICPEFilters;
  showSeismicZones: boolean;
  showSeismicV1: boolean;
  // seismicZoneFilters removed - WMS shows all zones by default
  // Vector tile versions for testing
  showSevesoInstallationsVector: boolean;
  showInondationV1: boolean;
  showAlearg: boolean;
  showMvtLocalise: boolean;
  showCavitesNonMinieresBRGM: boolean;
  showPprnPerimetreInond: boolean;
  showPprnSeisme: boolean;
  // SSP (Sites et Sols Pollués) props
  showSspClassificationSis: boolean;
  showSspInstruction: boolean;
  showSspEtablissement: boolean;
  // RTE Network props
  rteTensionMode: boolean;
  // Dynamic MVT Simple props
  showDynamicMVTSimple: boolean;
  // PLU (Plan Local d'Urbanisme) props
  showPluNetwork: boolean;
  pluLayers: PLULayers;
  // Risk Trackers props
  showRiskTrackers: boolean;
  // IGN Vector Layers props
  showPCINetwork: boolean;
  pciLayers: PCILayers;
  showBDTOPONetwork: boolean;
  bdtopoLayers: BDTOPOLayers;
  onBaseMapChange: (value: BaseMapType) => void;
  onRailwayNetworkToggle: (visible: boolean) => void;
  onANFRStationsToggle?: (visible: boolean) => void;
  // Enedis V2 handlers
  onEnedisV2NetworkToggle: (visible: boolean) => void;
  onEnedisV2LayerToggle: (layer: string, visible: boolean) => void;
  // Canalisations handlers
  onCanalisationsNetworkToggle: (visible: boolean) => void;
  onIndustrialInstallationsToggle: (visible: boolean) => void;
  onICPEFilterToggle: (classification: string, visible: boolean) => void;
  onSeismicZonesToggle: (visible: boolean) => void;
  onSeismicV1Toggle: (visible: boolean) => void;
  // onSeismicZoneFilterToggle removed - WMS shows all zones by default
  // Vector tile handlers for testing
  onSevesoInstallationsVectorToggle: (visible: boolean) => void;
  onInondationV1Toggle: (visible: boolean) => void;
  onAleargToggle: (visible: boolean) => void;
  onMvtLocaliseToggle: (visible: boolean) => void;
  onCavitesNonMinieresBRGMToggle: (visible: boolean) => void;
  onPprnPerimetreInondToggle: (visible: boolean) => void;
  onPprnSeismeToggle: (visible: boolean) => void;
  // SSP (Sites et Sols Pollués) handlers
  onSspClassificationSisToggle: (visible: boolean) => void;
  onSspInstructionToggle: (visible: boolean) => void;
  onSspEtablissementToggle: (visible: boolean) => void;
  // RTE Network handlers
  onRTETensionModeToggle: (visible: boolean) => void;
  // Dynamic MVT Simple handlers
  onDynamicMVTSimpleToggle: (visible: boolean) => void;
  // PLU handlers
  onPluNetworkToggle: (visible: boolean) => void;
  onPluLayerToggle: (layer: string, visible: boolean) => void;
  // Risk Trackers handlers
  onRiskTrackersToggle: (visible: boolean) => void;
  // IGN Vector Layers handlers
  onPCINetworkToggle: (visible: boolean) => void;
  onPCILayerToggle: (layer: string, visible: boolean) => void;
  onBDTOPONetworkToggle: (visible: boolean) => void;
  onBDTOPOLayerToggle: (layer: string, visible: boolean) => void;
  hidden?: boolean;
}

const LayerControl: React.FC<LayerControlProps> = ({
  internalSelectedBaseMap,
  currentZoom,
  showRailwayNetwork,
  showANFRStations = false,
  // Enedis V2 props
  showEnedisV2Network,
  enedisV2Layers,
  // Canalisations props
  showCanalisationsNetwork,
  showIndustrialInstallations,
  icpeFilters,
  showSeismicZones,
  showSeismicV1,
  // seismicZoneFilters removed - WMS shows all zones by default
  // Vector tile versions for testing
  showSevesoInstallationsVector,
  showInondationV1,
  showAlearg,
  showMvtLocalise,
  showCavitesNonMinieresBRGM,
  showPprnPerimetreInond,
  showPprnSeisme,
  // SSP props
  showSspClassificationSis,
  showSspInstruction,
  showSspEtablissement,
  // RTE Network props
  rteTensionMode,
  // Dynamic MVT Simple props
  showDynamicMVTSimple,
  // PLU props
  showPluNetwork,
  pluLayers,
  // Risk Trackers props
  showRiskTrackers,
  // IGN Vector Layers props
  showPCINetwork,
  pciLayers,
  showBDTOPONetwork,
  bdtopoLayers,
  onBaseMapChange,
  onRailwayNetworkToggle,
  onANFRStationsToggle,
  // Enedis V2 handlers
  onEnedisV2NetworkToggle,
  onEnedisV2LayerToggle,
  // Canalisations handlers
  onCanalisationsNetworkToggle,
  onIndustrialInstallationsToggle,
  onICPEFilterToggle,
  onSeismicZonesToggle,
  onSeismicV1Toggle,
  // onSeismicZoneFilterToggle removed - WMS shows all zones by default
  // Vector tile handlers for testing
  onSevesoInstallationsVectorToggle,
  onInondationV1Toggle,
  onAleargToggle,
  onMvtLocaliseToggle,
  onCavitesNonMinieresBRGMToggle,
  onPprnPerimetreInondToggle,
  onPprnSeismeToggle,
  // SSP handlers
  onSspClassificationSisToggle,
  onSspInstructionToggle,
  onSspEtablissementToggle,
  // RTE Network handlers
  onRTETensionModeToggle,
  // Dynamic MVT Simple handlers
  onDynamicMVTSimpleToggle,
  // PLU handlers
  onPluNetworkToggle,
  onPluLayerToggle,
  // Risk Trackers handlers
  onRiskTrackersToggle,
  // IGN Vector Layers handlers
  onPCINetworkToggle,
  onPCILayerToggle,
  onBDTOPONetworkToggle,
  onBDTOPOLayerToggle,
  hidden = false
}) => {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [isHoverPeeked, setIsHoverPeeked] = useState(false);
  const hoverTimeoutRef = useRef<number | null>(null);

  const isEffectivelyCollapsed = isCollapsed && !isHoverPeeked;

  const activeCount = useMemo(() => {
    const flags = [
      showRailwayNetwork,
      showANFRStations,
      showEnedisV2Network,
      showCanalisationsNetwork,
      showIndustrialInstallations,
      showSeismicZones,
      showSeismicV1,
      showSevesoInstallationsVector,
      showInondationV1,
      showAlearg,
      showMvtLocalise,
      showCavitesNonMinieresBRGM,
      showPprnPerimetreInond,
      showPprnSeisme,
      showSspClassificationSis,
      showSspInstruction,
      showSspEtablissement,
      rteTensionMode,
      showPluNetwork,
      showPCINetwork,
      showBDTOPONetwork,
    ];
    return flags.filter(Boolean).length;
  }, [
    showRailwayNetwork,
    showANFRStations,
    showEnedisV2Network,
    showCanalisationsNetwork,
    showIndustrialInstallations,
    showSeismicZones,
    showSeismicV1,
    showSevesoInstallationsVector,
    showInondationV1,
    showAlearg,
    showMvtLocalise,
    showCavitesNonMinieresBRGM,
    showPprnPerimetreInond,
    showPprnSeisme,
    showSspClassificationSis,
    showSspInstruction,
    showSspEtablissement,
    rteTensionMode,
    showPluNetwork,
    showPCINetwork,
    showBDTOPONetwork,
  ]);

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current !== null) {
      window.clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    if (isCollapsed) setIsHoverPeeked(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = window.setTimeout(() => {
      setIsHoverPeeked(false);
    }, 300);
  };

  if (hidden) {
    return null;
  }

  return (
    <Box
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      sx={{
        position: 'fixed',
        right: 0,
        top: 64,
        height: 'calc(100vh - 64px)',
        zIndex: 1050,
        pointerEvents: 'none',
      }}
    >
      {/* Right-Edge Floating Collapse Toggle Tab */}
      <Box
        onClick={() => {
          if (!isCollapsed) setIsHoverPeeked(false);
          setIsCollapsed((prev) => !prev);
        }}
        aria-label="Toggle layer control"
        sx={{
          position: 'absolute',
          right: 280,
          top: '50%',
          transform: isEffectivelyCollapsed ? 'translate(280px, -50%)' : 'translate(0, -50%)',
          zIndex: 1060,
          width: 28,
          height: 64,
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          border: '1px solid rgba(0, 0, 0, 0.05)',
          borderRight: 'none',
          borderRadius: '12px 0 0 12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          pointerEvents: 'auto',
          boxShadow: '-4px 0 12px rgba(0,0,0,0.08)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          color: '#64748b',
          '&:hover': {
            backgroundColor: '#ffffff',
            color: '#3b82f6',
            width: 32,
            boxShadow: '-6px 0 16px rgba(0,0,0,0.12)',
          },
          '&::before': {
            content: '""',
            position: 'absolute',
            top: -40,
            bottom: -40,
            left: -40,
            right: -20,
          },
        }}
      >
        {isEffectivelyCollapsed ? <ChevronLeftIcon /> : <ChevronRightIcon />}
      </Box>

      <Paper
        elevation={0}
        sx={{
          width: '280px',
          height: '100%',
          position: 'absolute',
          right: 0,
          top: 0,
          zIndex: 1050,
          background: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(12px)',
          borderRadius: 0,
          borderLeft: '1px solid rgba(226, 232, 240, 0.9)',
          boxShadow: '-4px 0 20px rgba(15, 23, 42, 0.08)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          margin: 0,
          padding: 0,
          transform: isEffectivelyCollapsed ? 'translateX(100%)' : 'translateX(0)',
          transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          pointerEvents: 'auto',
        }}
      >
        {/* Sidebar Header */}
        <Box
          sx={{
            p: 2,
            pb: 1.5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'linear-gradient(180deg, rgba(99, 102, 241, 0.06) 0%, rgba(255, 255, 255, 0) 100%)',
            borderBottom: '1px solid rgba(226, 232, 240, 0.8)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 34,
                height: 34,
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                boxShadow: '0 4px 10px rgba(99, 102, 241, 0.3)',
                flexShrink: 0,
              }}
            >
              <LayersIcon sx={{ color: 'white', fontSize: 19 }} />
            </Box>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0f172a', lineHeight: 1.2 }}>
                Couches Carte
              </Typography>
              <Typography variant="caption" sx={{ color: '#64748b', fontSize: '11px' }}>
                {activeCount} {activeCount > 1 ? 'couches actives' : 'couche active'}
              </Typography>
            </Box>
          </Box>

          <Chip
            size="small"
            label={`${activeCount} ON`}
            sx={{
              fontWeight: 700,
              fontSize: '11px',
              height: 22,
              backgroundColor: activeCount > 0 ? '#ecfdf5' : '#f1f5f9',
              color: activeCount > 0 ? '#059669' : '#94a3b8',
              border: activeCount > 0 ? '1px solid #a7f3d0' : '1px solid transparent',
            }}
          />
        </Box>

      {/* Scrollable Controls */}
      <Box sx={{
        flex: 1,
        overflowY: 'auto',
        overflowX: 'hidden',
        '&::-webkit-scrollbar': {
          width: '4px'
        },
        '&::-webkit-scrollbar-track': {
          background: 'transparent'
        },
        '&::-webkit-scrollbar-thumb': {
          background: 'rgba(99, 102, 241, 0.3)',
          borderRadius: '2px',
          '&:hover': {
            background: 'rgba(99, 102, 241, 0.5)'
          }
        }
      }}>
        {/* Base Map Controls */}
        <BaseMapControls
          internalSelectedBaseMap={internalSelectedBaseMap}
          onBaseMapChange={onBaseMapChange}
        />

        <Divider sx={{ mx: 1, borderColor: 'rgba(148, 163, 184, 0.2)' }} />

        {/* Layer Controls */}
        {!MAP_CONFIG.hideLayersTitle && (
          <>
            {/* Infrastructure Section */}
            <InfrastructureControls
              showRailwayNetwork={showRailwayNetwork}
              showANFRStations={showANFRStations}
              showEnedisV2Network={showEnedisV2Network}
              enedisV2Layers={enedisV2Layers}
              rteTensionMode={rteTensionMode}
              onRailwayNetworkToggle={onRailwayNetworkToggle}
              onANFRStationsToggle={onANFRStationsToggle}
              onEnedisV2NetworkToggle={onEnedisV2NetworkToggle}
              onEnedisV2LayerToggle={onEnedisV2LayerToggle}
              onRTETensionModeToggle={onRTETensionModeToggle}
            />

            {/* Parcels Section */}
            <ParcelControls
              showDynamicMVTSimple={showDynamicMVTSimple}
              onDynamicMVTSimpleToggle={onDynamicMVTSimpleToggle}
            />

            <Divider sx={{ mx: 1, borderColor: 'rgba(148, 163, 184, 0.2)' }} />

            {/* PLU Urban Planning Section */}
            <UrbanPlanningControls
              showPluNetwork={showPluNetwork}
              pluLayers={pluLayers}
              currentZoom={currentZoom}
              onPluNetworkToggle={onPluNetworkToggle}
              onPluLayerToggle={onPluLayerToggle}
            />

            <Divider sx={{ mx: 1, borderColor: 'rgba(148, 163, 184, 0.2)' }} />

            {/* IGN Vector Layers Section */}
            <IGNVectorControls
              showPCINetwork={showPCINetwork}
              pciLayers={pciLayers}
              showBDTOPONetwork={showBDTOPONetwork}
              bdtopoLayers={bdtopoLayers}
              onPCINetworkToggle={onPCINetworkToggle}
              onPCILayerToggle={onPCILayerToggle}
              onBDTOPONetworkToggle={onBDTOPONetworkToggle}
              onBDTOPOLayerToggle={onBDTOPOLayerToggle}
            />

            {/* Géorisques Section */}
            <GeorisquesControls
              showCanalisationsNetwork={showCanalisationsNetwork}
              showIndustrialInstallations={showIndustrialInstallations}
              icpeFilters={icpeFilters}
              showSeismicZones={showSeismicZones}
              showSeismicV1={showSeismicV1}
              // seismicZoneFilters removed - WMS shows all zones by default
              showSevesoInstallationsVector={showSevesoInstallationsVector}
              showInondationV1={showInondationV1}
              showAlearg={showAlearg}
              showMvtLocalise={showMvtLocalise}
              showCavitesNonMinieresBRGM={showCavitesNonMinieresBRGM}
              showPprnPerimetreInond={showPprnPerimetreInond}
              showPprnSeisme={showPprnSeisme}
              showSspClassificationSis={showSspClassificationSis}
              showSspInstruction={showSspInstruction}
              showSspEtablissement={showSspEtablissement}
              onCanalisationsNetworkToggle={onCanalisationsNetworkToggle}
              onIndustrialInstallationsToggle={onIndustrialInstallationsToggle}
              onICPEFilterToggle={onICPEFilterToggle}
              onSeismicZonesToggle={onSeismicZonesToggle}
              onSeismicV1Toggle={onSeismicV1Toggle}
              // onSeismicZoneFilterToggle removed - WMS shows all zones by default
              onSevesoInstallationsVectorToggle={onSevesoInstallationsVectorToggle}
              onInondationV1Toggle={onInondationV1Toggle}
              onAleargToggle={onAleargToggle}
              onMvtLocaliseToggle={onMvtLocaliseToggle}
              onCavitesNonMinieresBRGMToggle={onCavitesNonMinieresBRGMToggle}
              onPprnPerimetreInondToggle={onPprnPerimetreInondToggle}
              onPprnSeismeToggle={onPprnSeismeToggle}
              onSspClassificationSisToggle={onSspClassificationSisToggle}
              onSspInstructionToggle={onSspInstructionToggle}
              onSspEtablissementToggle={onSspEtablissementToggle}
            />

            <Divider sx={{ mx: 1, borderColor: 'rgba(148, 163, 184, 0.2)' }} />

            {/* Settings Section */}
            <SettingsControls
              showRiskTrackers={showRiskTrackers}
              onRiskTrackersToggle={onRiskTrackersToggle}
            />

            {/* Backend-Powered Production Layers (Sneak Peek) */}
            <Box sx={{ mt: 1.5, px: 1, pb: 2 }}>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 0.45,
                  p: 1,
                  backgroundColor: 'rgba(99, 102, 241, 0.05)',
                  borderRadius: '12px',
                  border: '1px dashed rgba(99, 102, 241, 0.3)',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 0.5, mb: 0.35 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                    <Box sx={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#6366f1' }} />
                    <Typography
                      variant="caption"
                      sx={{
                        fontSize: '10.5px',
                        fontWeight: 700,
                        color: '#4f46e5',
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                      }}
                    >
                      Full Stack (Backend)
                    </Typography>
                  </Box>
                  <LockOutlinedIcon sx={{ fontSize: 13, color: '#6366f1' }} />
                </Box>
                {[
                  { label: 'Fibre ARCEP / ZAPM & DC', color: '#06b6d4' },
                  { label: 'Eau & Cooling (BNPE/STEP)', color: '#3b82f6' },
                  { label: 'Natura 2000 & SUP', color: '#10b981' },
                  { label: 'Rapports PDF (10+ pages)', color: '#8b5cf6' },
                ].map((item) => (
                  <Tooltip key={item.label} title="Cliquer pour voir l'aperçu architecture backend" placement="left">
                    <Box
                      onClick={() =>
                        window.dispatchEvent(
                          new CustomEvent('caelus:open-capabilities-modal', {
                            detail: { feature: item.label },
                          })
                        )
                      }
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        px: 1,
                        py: 0.55,
                        borderRadius: '8px',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                        '&:hover': {
                          backgroundColor: 'rgba(99, 102, 241, 0.1)',
                        },
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.85, minWidth: 0 }}>
                        <Box sx={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: item.color, flexShrink: 0 }} />
                        <Typography variant="caption" noWrap sx={{ fontSize: '11px', fontWeight: 500, color: '#475569' }}>
                          {item.label}
                        </Typography>
                      </Box>
                      <LockOutlinedIcon sx={{ fontSize: 13, color: '#94a3b8', flexShrink: 0 }} />
                    </Box>
                  </Tooltip>
                ))}
              </Box>
            </Box>
          </>
        )}
      </Box>
      </Paper>
    </Box>
  );
};

export default memo(LayerControl);
