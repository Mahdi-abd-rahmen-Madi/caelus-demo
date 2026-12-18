import React, { memo } from 'react';
import { Box, Chip, Divider, Paper, Typography } from '@mui/material';
import CellTowerRoundedIcon from '@mui/icons-material/CellTowerRounded';
import WaterDropRoundedIcon from '@mui/icons-material/WaterDropRounded';
import PictureAsPdfRoundedIcon from '@mui/icons-material/PictureAsPdfRounded';
import PolylineRoundedIcon from '@mui/icons-material/PolylineRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { useTranslation } from 'react-i18next';
import type { SneakPeekMode } from './StoryTour';

interface ProductionSneakPeekDeckProps {
  mode: SneakPeekMode;
  onSelectMode: (mode: SneakPeekMode) => void;
}

export const ProductionSneakPeekDeck: React.FC<ProductionSneakPeekDeckProps> = memo(({
  mode,
  onSelectMode,
}) => {
  const { i18n } = useTranslation();
  const isFr = i18n.language?.startsWith('fr');

  if (mode === 'none') return null;

  const activeMode = mode;

  return (
    <Paper
      elevation={0}
      sx={{
        position: 'fixed',
        top: 102,
        right: 20,
        width: { xs: 'calc(100vw - 40px)', md: 380 },
        maxWidth: 'calc(100vw - 40px)',
        zIndex: 1075,
        borderRadius: '20px',
        overflow: 'hidden',
        backgroundColor: 'rgba(15, 23, 42, 0.90)',
        backdropFilter: 'blur(20px) saturate(160%)',
        WebkitBackdropFilter: 'blur(20px) saturate(160%)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        boxShadow: '0 24px 54px -12px rgba(15, 23, 42, 0.45)',
        color: '#f8fafc',
        transition: 'all 0.25s ease',
      }}
    >
      {/* Top Preview Header */}
      <Box
        sx={{
          px: 2,
          py: 1.35,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.18) 0%, rgba(6, 182, 212, 0.10) 100%)',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.85 }}>
          <LockOutlinedIcon sx={{ fontSize: 14, color: '#a5b4fc' }} />
          <Typography
            variant="caption"
            sx={{
              fontWeight: 700,
              fontSize: '0.7rem',
              letterSpacing: '0.07em',
              color: '#e2e8f0',
              textTransform: 'uppercase',
            }}
          >
            {isFr ? 'Aperçu Plateforme Complète' : 'Production Module Preview'}
          </Typography>
        </Box>
        <Chip
          label="Private Backend"
          size="small"
          sx={{
            height: 20,
            fontSize: '0.64rem',
            fontWeight: 700,
            backgroundColor: 'rgba(99, 102, 241, 0.22)',
            color: '#c7d2fe',
            border: '1px solid rgba(165, 180, 252, 0.3)',
          }}
        />
      </Box>

      {/* Module Tabs */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 0.5,
          p: 1,
          backgroundColor: 'rgba(255, 255, 255, 0.03)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        {[
          { id: 'telecom' as const, label: isFr ? 'Télécom' : 'Telecom', color: '#06b6d4', icon: <CellTowerRoundedIcon sx={{ fontSize: 15 }} /> },
          { id: 'water' as const, label: isFr ? 'Eau' : 'Water', color: '#3b82f6', icon: <WaterDropRoundedIcon sx={{ fontSize: 15 }} /> },
          { id: 'project' as const, label: isFr ? 'Projets' : 'Projects', color: '#10b981', icon: <PolylineRoundedIcon sx={{ fontSize: 15 }} /> },
          { id: 'pdf' as const, label: 'PDF', color: '#8b5cf6', icon: <PictureAsPdfRoundedIcon sx={{ fontSize: 15 }} /> },
        ].map((tab) => {
          const isActive = activeMode === tab.id;
          return (
            <Box
              key={tab.id}
              component="button"
              type="button"
              onClick={() => onSelectMode(tab.id)}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 0.35,
                py: 0.7,
                px: 0.5,
                borderRadius: '10px',
                cursor: 'pointer',
                fontFamily: 'inherit',
                border: isActive ? `1px solid ${tab.color}` : '1px solid transparent',
                backgroundColor: isActive ? `${tab.color}24` : 'transparent',
                color: isActive ? '#ffffff' : '#94a3b8',
                transition: 'all 0.15s ease',
                '&:hover': {
                  backgroundColor: isActive ? `${tab.color}28` : 'rgba(255, 255, 255, 0.06)',
                  color: '#ffffff',
                },
              }}
            >
              <Box sx={{ color: isActive ? tab.color : 'inherit', display: 'flex' }}>{tab.icon}</Box>
              <Typography component="span" sx={{ fontSize: '0.67rem', fontWeight: isActive ? 700 : 500, lineHeight: 1 }}>
                {tab.label}
              </Typography>
            </Box>
          );
        })}
      </Box>

      {/* Active Module Visual Content */}
      <Box sx={{ p: 2 }}>
        {activeMode === 'telecom' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography sx={{ fontWeight: 700, fontSize: '0.92rem', color: '#ffffff' }}>
                {isFr ? 'Infrastructure Télécom & Fibre' : 'Telecom, Fiber & 5G Coverage'}
              </Typography>
              <Chip label="Go MVT + PostGIS" size="small" sx={{ height: 20, fontSize: '0.62rem', fontWeight: 700, bgcolor: 'rgba(6, 182, 212, 0.2)', color: '#67e8f9' }} />
            </Box>
            <Typography sx={{ fontSize: '0.77rem', color: '#94a3b8', lineHeight: 1.45 }}>
              {isFr
                ? 'Croisement temps réel des réseaux fibre ARCEP/ZAPM, antennes ANFR 4G/5G et datacenters de colocation.'
                : 'Real-time spatial join of ARCEP fiber/ZAPM zones, ANFR 4G/5G towers, and colocation datacenters.'}
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.85 }}>
              {[
                { dot: '#06b6d4', title: 'ARCEP Fiber / ZAPM', meta: 'Dark-fiber backbone & splice zones' },
                { dot: '#a855f7', title: 'ANFR 4G / 5G Stations', meta: '3.5 GHz • Orange, SFR, Bouygues, Free' },
                { dot: '#38bdf8', title: 'Colocation Datacenters', meta: 'Latency & carrier diversity check' },
              ].map((row) => (
                <Box
                  key={row.title}
                  sx={{
                    p: 1.1,
                    borderRadius: '11px',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.1,
                  }}
                >
                  <Box sx={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: row.dot, boxShadow: `0 0 10px ${row.dot}`, flexShrink: 0 }} />
                  <Box sx={{ minWidth: 0 }}>
                    <Typography sx={{ fontSize: '0.78rem', fontWeight: 600, color: '#f8fafc', lineHeight: 1.2 }}>{row.title}</Typography>
                    <Typography sx={{ fontSize: '0.69rem', color: '#94a3b8' }}>{row.meta}</Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        )}

        {activeMode === 'water' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography sx={{ fontWeight: 700, fontSize: '0.92rem', color: '#ffffff' }}>
                {isFr ? 'Eau & Refroidissement Datacenter' : 'Water & Sustainable Cooling'}
              </Typography>
              <Chip label="BNPE / Sandre" size="small" sx={{ height: 20, fontSize: '0.62rem', fontWeight: 700, bgcolor: 'rgba(59, 130, 246, 0.2)', color: '#93c5fd' }} />
            </Box>
            <Typography sx={{ fontSize: '0.77rem', color: '#94a3b8', lineHeight: 1.45 }}>
              {isFr
                ? 'Base Nationale Eau pour identifier les sources de refroidissement durables et contraintes de captage.'
                : 'National French water datasets to locate sustainable cooling sources and protected catchment perimeters.'}
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.85 }}>
              {[
                { dot: '#0284c7', title: 'Station d’épuration (STEP)', meta: 'Recycled water (REUT / Sandre)' },
                { dot: '#8b5cf6', title: 'Captage Nappe / Forage', meta: 'Deep groundwater (BNPE)' },
                { dot: '#06b6d4', title: 'Prélèvement Cours d’eau', meta: 'Surface water / Rivers (BNPE)' },
                { dot: '#eab308', title: 'Protection des captages (AAC)', meta: 'Protected drinking-water zones' },
              ].map((row) => (
                <Box
                  key={row.title}
                  sx={{
                    p: 1,
                    borderRadius: '11px',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.1,
                  }}
                >
                  <Box sx={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: row.dot, boxShadow: `0 0 10px ${row.dot}`, flexShrink: 0 }} />
                  <Box sx={{ minWidth: 0 }}>
                    <Typography sx={{ fontSize: '0.77rem', fontWeight: 600, color: '#f8fafc', lineHeight: 1.2 }}>{row.title}</Typography>
                    <Typography sx={{ fontSize: '0.68rem', color: '#94a3b8' }}>{row.meta}</Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        )}

        {activeMode === 'project' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography sx={{ fontWeight: 700, fontSize: '0.92rem', color: '#ffffff' }}>
                {isFr ? 'Projets Multi-Parcelles & Scoring' : 'Multi-Parcel Projects & Spatial Audit'}
              </Typography>
              <Chip label="PostGIS Joins" size="small" sx={{ height: 20, fontSize: '0.62rem', fontWeight: 700, bgcolor: 'rgba(16, 185, 129, 0.2)', color: '#6ee7b7' }} />
            </Box>
            <Typography sx={{ fontSize: '0.77rem', color: '#94a3b8', lineHeight: 1.45 }}>
              {isFr
                ? 'Assemblez plusieurs parcelles ou tracez un polygone d’étude pour calculer automatiquement les distances et contraintes.'
                : 'Assemble cadastral parcels or draw custom study polygons to compute server-side PostGIS proximity & constraint checks.'}
            </Typography>

            <Box
              sx={{
                p: 1.35,
                borderRadius: '12px',
                backgroundColor: 'rgba(16, 185, 129, 0.08)',
                border: '1px solid rgba(16, 185, 129, 0.28)',
                display: 'flex',
                flexDirection: 'column',
                gap: 0.85,
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography sx={{ fontSize: '0.76rem', fontWeight: 700, color: '#a7f3d0' }}>
                  Sample Site Audit (Illustrative)
                </Typography>
                <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#ffffff' }}>
                  4.2 ha • 3 parcels
                </Typography>
              </Box>
              <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)' }} />
              {[
                { k: 'RTE 225kV Grid', v: '1.89 km', ok: true },
                { k: 'PPRN Flood Zone', v: 'Outside perimeter', ok: true },
                { k: 'Natura 2000 / SUP', v: 'No intersection', ok: true },
                { k: 'Proprietary Score', v: 'Hidden (Private IP)', ok: false },
              ].map((item) => (
                <Box key={item.k} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography sx={{ fontSize: '0.73rem', color: '#cbd5e1' }}>{item.k}</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    {item.ok && <CheckCircleRoundedIcon sx={{ fontSize: 13, color: '#34d399' }} />}
                    <Typography sx={{ fontSize: '0.73rem', fontWeight: 600, color: item.ok ? '#f8fafc' : '#94a3b8' }}>
                      {item.v}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        )}

        {activeMode === 'pdf' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography sx={{ fontWeight: 700, fontSize: '0.92rem', color: '#ffffff' }}>
                {isFr ? 'Dossier PDF Multi-Pages Automatisé' : 'Automated 10+ Page PDF Dossier'}
              </Typography>
              <Chip label="Celery Async" size="small" sx={{ height: 20, fontSize: '0.62rem', fontWeight: 700, bgcolor: 'rgba(139, 92, 246, 0.25)', color: '#ddd6fe' }} />
            </Box>
            <Typography sx={{ fontSize: '0.77rem', color: '#94a3b8', lineHeight: 1.45 }}>
              {isFr
                ? 'Génération en arrière-plan d’un rapport exécutif complet avec captures cartographiques haute définition.'
                : 'Background worker compiles a board-ready feasibility report with automated map captures and regulatory summaries.'}
            </Typography>

            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0.75 }}>
              {[
                '01 • Cover & Site KPIs',
                '02 • IGN Cadastre & PLU',
                '03 • BRGM Flood & Seismic',
                '04 • ICPE / Seveso Audit',
                '05 • RTE Power & Telecom',
                '06 • Datacenter Readiness',
              ].map((page) => (
                <Box
                  key={page}
                  sx={{
                    p: 0.9,
                    borderRadius: '9px',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(139, 92, 246, 0.25)',
                    fontSize: '0.71rem',
                    fontWeight: 600,
                    color: '#e2e8f0',
                  }}
                >
                  {page}
                </Box>
              ))}
            </Box>
          </Box>
        )}
      </Box>
    </Paper>
  );
});

export default ProductionSneakPeekDeck;
