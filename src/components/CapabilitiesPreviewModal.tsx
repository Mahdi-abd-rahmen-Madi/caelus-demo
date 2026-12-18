import React, { memo } from 'react';
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
} from '@mui/material';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import CellTowerRoundedIcon from '@mui/icons-material/CellTowerRounded';
import WaterDropRoundedIcon from '@mui/icons-material/WaterDropRounded';
import PictureAsPdfRoundedIcon from '@mui/icons-material/PictureAsPdfRounded';
import PolylineRoundedIcon from '@mui/icons-material/PolylineRounded';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import GitHubIcon from '@mui/icons-material/GitHub';
import { useTranslation } from 'react-i18next';

interface CapabilitiesPreviewModalProps {
  open: boolean;
  onClose: () => void;
  highlightedFeature?: string;
}

const CAPABILITIES = [
  {
    id: 'telecom',
    color: '#06b6d4',
    icon: <CellTowerRoundedIcon sx={{ fontSize: 20, color: '#ffffff' }} />,
    en: {
      title: 'Telecom, Fiber & Colocation',
      badge: 'PostGIS + Go MVT',
      desc: 'Overlays ARCEP fiber backbones & ZAPM zones, ANFR 4G/5G antenna towers, and nearby colocation datacenters to evaluate dark-fiber access and latency corridors.',
      tags: ['ARCEP Fiber / ZAPM', 'ANFR 4G/5G', 'Datacenter Proximity'],
    },
    fr: {
      title: 'Télécoms, Fibre & Datacenters',
      badge: 'PostGIS + Go MVT',
      desc: 'Superpose les réseaux fibre ARCEP/ZAPM, les antennes ANFR 4G/5G et les datacenters existants pour évaluer la redondance fibre et la latence.',
      tags: ['Fibre ARCEP / ZAPM', 'Antennes ANFR 5G', 'Proximité Datacenters'],
    },
  },
  {
    id: 'water',
    color: '#3b82f6',
    icon: <WaterDropRoundedIcon sx={{ fontSize: 20, color: '#ffffff' }} />,
    en: {
      title: 'Water & Datacenter Cooling',
      badge: 'BNPE / Sandre ETL',
      desc: 'Maps wastewater treatment plants (STEP / recycled REUT water), groundwater boreholes, river intakes, and catchment protection zones (AAC) for sustainable cooling.',
      tags: ['STEP Recycled Water', 'BNPE Intakes', 'AAC Protection'],
    },
    fr: {
      title: 'Eau & Refroidissement Datacenter',
      badge: 'ETL BNPE / Sandre',
      desc: 'Cartographie les stations d’épuration (eau recyclée REUT), forages, prélèvements cours d’eau et périmètres de captage (AAC) pour le refroidissement durable.',
      tags: ['STEP Eau Recyclée', 'Prélèvements BNPE', 'Périmètres AAC'],
    },
  },
  {
    id: 'reports',
    color: '#8b5cf6',
    icon: <PictureAsPdfRoundedIcon sx={{ fontSize: 20, color: '#ffffff' }} />,
    en: {
      title: 'Automated Multi-Page PDF Dossiers',
      badge: 'Async Celery Worker',
      desc: 'Generates executive 10+ page site-feasibility PDFs in the background with high-res map captures, cadastral tables, BRGM hazard summaries, ICPE audits, and power/telecom scores.',
      tags: ['Map Captures', 'BRGM & ICPE Audit', 'Background Queue'],
    },
    fr: {
      title: 'Rapports PDF Multi-Pages Automatisés',
      badge: 'Worker Async Celery',
      desc: 'Génère en arrière-plan des dossiers de faisabilité complets (10+ pages) incluant captures cartographiques, cadastre, synthèse Géorisques, ICPE et proximité réseaux.',
      tags: ['Captures Carte', 'Audit BRGM & ICPE', 'File Asynchrone'],
    },
  },
  {
    id: 'projects',
    color: '#10b981',
    icon: <PolylineRoundedIcon sx={{ fontSize: 20, color: '#ffffff' }} />,
    en: {
      title: 'Multi-Parcel Projects & Spatial Scoring',
      badge: 'Django/DRF + PostGIS',
      desc: 'Draw custom study perimeters, assemble multi-parcel land banks, run server-side PostGIS spatial joins (Natura 2000, SUP, Enedis HTA/BT), and rank candidate sites.',
      tags: ['Custom Polygons', 'Natura 2000 & SUP', 'PostGIS Spatial Joins'],
    },
    fr: {
      title: 'Projets Multi-Parcelles & Scoring SIG',
      badge: 'Django/DRF + PostGIS',
      desc: 'Tracez des périmètres d’étude, assemblez plusieurs parcelles cadastrales, exécutez des jointures spatiales PostGIS (Natura 2000, SUP, Enedis) et comparez vos sites.',
      tags: ['Polygones d’étude', 'Natura 2000 & SUP', 'Jointures PostGIS'],
    },
  },
];

export const CapabilitiesPreviewModal: React.FC<CapabilitiesPreviewModalProps> = memo(({
  open,
  onClose,
  highlightedFeature,
}) => {
  const { i18n } = useTranslation();
  const isFr = i18n.language?.startsWith('fr');

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '20px',
          backgroundColor: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(226, 232, 240, 0.9)',
          boxShadow: '0 24px 60px -12px rgba(15, 23, 42, 0.25)',
          overflow: 'hidden',
        },
      }}
    >
      <DialogTitle
        sx={{
          px: 3,
          py: 2.25,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.08) 0%, rgba(139, 92, 246, 0.06) 100%)',
          borderBottom: '1px solid rgba(226, 232, 240, 0.85)',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: '11px',
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
            }}
          >
            <LockOutlinedIcon sx={{ color: '#ffffff', fontSize: 20 }} />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.05rem', color: '#0f172a', lineHeight: 1.2 }}>
              {isFr ? 'Aperçu des Capacités Plateforme Complète' : 'Full Production Platform — Capabilities Sneak Peek'}
            </Typography>
            <Typography variant="caption" sx={{ color: '#64748b', fontSize: '0.78rem' }}>
              {highlightedFeature
                ? (isFr
                    ? `Module « ${highlightedFeature} » — alimenté par le backend privé PostGIS & Go MVT`
                    : `"${highlightedFeature}" — powered by the private PostGIS & Go MVT backend`)
                : (isFr
                    ? 'Modules nécessitant la base PostGIS, le serveur Go MVT et les workers Celery (non exposés dans cette démo publique)'
                    : 'Modules powered by the private PostGIS database, Go vector tile server & Celery workers (kept private outside this static demo)')}
            </Typography>
          </Box>
        </Box>
        <IconButton size="small" onClick={onClose} aria-label="Close">
          <CloseRoundedIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 3 }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
            gap: 2,
          }}
        >
          {CAPABILITIES.map((cap) => {
            const copy = isFr ? cap.fr : cap.en;
            return (
              <Box
                key={cap.id}
                sx={{
                  p: 2,
                  borderRadius: '14px',
                  backgroundColor: '#f8fafc',
                  border: '1px solid rgba(226, 232, 240, 0.95)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1.25,
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.1 }}>
                    <Box
                      sx={{
                        width: 34,
                        height: 34,
                        borderRadius: '9px',
                        backgroundColor: cap.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: `0 4px 10px ${cap.color}44`,
                        flexShrink: 0,
                      }}
                    >
                      {cap.icon}
                    </Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0f172a', fontSize: '0.88rem', lineHeight: 1.2 }}>
                      {copy.title}
                    </Typography>
                  </Box>
                  <Chip
                    label={copy.badge}
                    size="small"
                    sx={{
                      height: 20,
                      fontSize: '0.64rem',
                      fontWeight: 700,
                      backgroundColor: `${cap.color}16`,
                      color: cap.color,
                      border: `1px solid ${cap.color}33`,
                    }}
                  />
                </Box>

                <Typography variant="body2" sx={{ fontSize: '0.8rem', color: '#475569', lineHeight: 1.5 }}>
                  {copy.desc}
                </Typography>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.6, mt: 'auto' }}>
                  {copy.tags.map((tag) => (
                    <Chip
                      key={tag}
                      label={tag}
                      size="small"
                      sx={{
                        height: 20,
                        fontSize: '0.66rem',
                        fontWeight: 600,
                        backgroundColor: '#ffffff',
                        color: '#334155',
                        border: '1px solid #e2e8f0',
                      }}
                    />
                  ))}
                </Box>
              </Box>
            );
          })}
        </Box>

        <Box
          sx={{
            mt: 2.5,
            pt: 2,
            borderTop: '1px solid rgba(226, 232, 240, 0.85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 1.5,
          }}
        >
          <Typography variant="caption" sx={{ color: '#64748b', fontSize: '0.75rem' }}>
            {isFr
              ? 'Architecture complète documentée dans le README sans exposer de données privées ni de formules de scoring.'
              : 'Full system architecture is documented in the repository README without exposing private data or proprietary scoring weights.'}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              size="small"
              variant="outlined"
              startIcon={<GitHubIcon sx={{ fontSize: 16 }} />}
              component="a"
              href="https://github.com/Mahdi-abd-rahmen-Madi/caelus-demo"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ borderRadius: '9px', textTransform: 'none', fontWeight: 600, fontSize: '0.78rem' }}
            >
              Architecture README
            </Button>
            <Button
              size="small"
              variant="contained"
              onClick={onClose}
              sx={{
                borderRadius: '9px',
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '0.78rem',
                background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
              }}
            >
              {isFr ? 'Retour à la carte' : 'Back to Map'}
            </Button>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
});

export default CapabilitiesPreviewModal;
