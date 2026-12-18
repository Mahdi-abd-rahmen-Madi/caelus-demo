import React, { memo, useCallback, useEffect, useState } from 'react';
import {
  Box,
  Button,
  Chip,
  IconButton,
  LinearProgress,
  Paper,
  Tooltip,
  Typography,
} from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import ExploreRoundedIcon from '@mui/icons-material/ExploreRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import LayersRoundedIcon from '@mui/icons-material/LayersRounded';
import ApartmentRoundedIcon from '@mui/icons-material/ApartmentRounded';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded';
import StraightenRoundedIcon from '@mui/icons-material/StraightenRounded';
import ArchitectureRoundedIcon from '@mui/icons-material/ArchitectureRounded';
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';
import { useTranslation } from 'react-i18next';

export interface StoryLayerPreset {
  showPCINetwork?: boolean;
  showBDTOPONetwork?: boolean;
  showPluNetwork?: boolean;
  pluZoning?: boolean;
  showPprnPerimetreInond?: boolean;
  showPprnSeisme?: boolean;
  showInondationV1?: boolean;
  showCanalisationsNetwork?: boolean;
  rteTensionMode?: boolean;
  showRailwayNetwork?: boolean;
}

interface StoryChapter {
  id: string;
  accent: string;
  icon: React.ReactNode;
  camera: {
    center: [number, number];
    zoom: number;
    pitch: number;
    bearing: number;
  };
  layers: StoryLayerPreset;
  showGrid?: boolean;
  en: {
    eyebrow: string;
    title: string;
    body: string;
    highlightLabel: string;
    highlightValue: string;
    stack: string[];
  };
  fr: {
    eyebrow: string;
    title: string;
    body: string;
    highlightLabel: string;
    highlightValue: string;
    stack: string[];
  };
}

const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'overview',
    accent: '#6366f1',
    icon: <PublicRoundedIcon sx={{ fontSize: 18, color: '#ffffff' }} />,
    camera: {
      center: [4.8055, 43.9493],
      zoom: 11.2,
      pitch: 0,
      bearing: 0,
    },
    layers: {
      showPCINetwork: false,
      showBDTOPONetwork: false,
      showPluNetwork: false,
      pluZoning: false,
      showPprnPerimetreInond: false,
      showPprnSeisme: false,
      showInondationV1: false,
      showCanalisationsNetwork: false,
      rteTensionMode: false,
      showRailwayNetwork: false,
    },
    showGrid: false,
    en: {
      eyebrow: '01 • THE CHALLENGE',
      title: 'Site Selection at Scale for French Datacenters',
      body: 'Siting a 50+ MW datacenter requires cross-referencing cadastral parcels, high-voltage grid proximity, flood/seismic hazards, and zoning laws. This interactive story walks through how Caelus turns weeks of fragmented GIS due diligence into seconds.',
      highlightLabel: 'Study Corridor',
      highlightValue: 'Avignon & Rhône Valley (Embedded Public Dataset)',
      stack: ['React 19', 'MapLibre GL', 'TypeScript', 'PostGIS'],
    },
    fr: {
      eyebrow: '01 • LE DÉFI',
      title: 'Sélection de Sites Datacenter à Grande Échelle',
      body: 'Implanter un datacenter exige de croiser cadastre, réseau haute tension, risques naturels/industriels et zonage PLU. Cette visite guidée montre comment Caelus transforme des semaines d’analyse SIG en quelques secondes.',
      highlightLabel: 'Zone d’étude',
      highlightValue: 'Avignon & Vallée du Rhône (Données publiques embarquées)',
      stack: ['React 19', 'MapLibre GL', 'TypeScript', 'PostGIS'],
    },
  },
  {
    id: 'plu',
    accent: '#e11d48',
    icon: <LayersRoundedIcon sx={{ fontSize: 18, color: '#ffffff' }} />,
    camera: {
      center: [4.832, 43.938],
      zoom: 14.0,
      pitch: 20,
      bearing: -12,
    },
    layers: {
      showPCINetwork: false,
      showBDTOPONetwork: false,
      showPluNetwork: true,
      pluZoning: true,
      showPprnPerimetreInond: false,
      showPprnSeisme: false,
      showInondationV1: false,
      showCanalisationsNetwork: false,
      rteTensionMode: false,
      showRailwayNetwork: false,
    },
    showGrid: false,
    en: {
      eyebrow: '02 • URBAN ZONING (PLU)',
      title: 'Macro Zoning: Isolating Industrial & Economic Land',
      body: 'At district scale, Caelus overlays official PLU urban planning sectors (UE, UH, UTC, UF) so site-selection teams immediately separate buildable industrial corridors from agricultural or protected zones.',
      highlightLabel: 'Active Layer (District Scale)',
      highlightValue: 'PLU Zoning Sectors (GPU / Géoportail de l’Urbanisme)',
      stack: ['PLU Zoning WMS', 'GPU Regulatory Data', 'District Screening'],
    },
    fr: {
      eyebrow: '02 • ZONAGE URBAIN (PLU)',
      title: 'Zonage Macro : Isoler les Zones Industrielles',
      body: 'À l’échelle du quartier, Caelus affiche les secteurs réglementaires du PLU (UE, UH, UTC, UF) pour distinguer immédiatement les corridors économiques et industriels des zones agricoles ou protégées.',
      highlightLabel: 'Couche active (Échelle quartier)',
      highlightValue: 'Zonage PLU (Géoportail de l’Urbanisme)',
      stack: ['WMS Zonage PLU', 'Données GPU', 'Filtrage Réglementaire'],
    },
  },
  {
    id: 'cadastre',
    accent: '#14b8a6',
    icon: <ApartmentRoundedIcon sx={{ fontSize: 18, color: '#ffffff' }} />,
    camera: {
      center: [4.8335, 43.9375],
      zoom: 16.8,
      pitch: 42,
      bearing: -18,
    },
    layers: {
      showPCINetwork: true,
      showBDTOPONetwork: true,
      showPluNetwork: false,
      pluZoning: false,
      showPprnPerimetreInond: false,
      showPprnSeisme: false,
      showInondationV1: false,
      showCanalisationsNetwork: false,
      rteTensionMode: false,
      showRailwayNetwork: false,
    },
    showGrid: false,
    en: {
      eyebrow: '03 • CADASTRE & BUILDINGS',
      title: 'Parcel-Level Precision: IGN Cadastre & BD TOPO',
      body: 'Flying down to 50 m scale reveals official IGN PCI cadastral parcel boundaries and BD TOPO building footprints directly over satellite imagery—enabling instant land-area and footprint inspection.',
      highlightLabel: 'Active Layers (Parcel Scale)',
      highlightValue: 'IGN PCI Cadastral Parcels • BD TOPO Building Footprints',
      stack: ['MVT Vector Tiles', 'Zstd WASM', 'Go Tile Server', 'IGN Geoplateforme'],
    },
    fr: {
      eyebrow: '03 • CADASTRE & BÂTIMENTS',
      title: 'Précision Parcellaire : Cadastre IGN & BD TOPO',
      body: 'En zoomant à l’échelle 50 m, les limites cadastrales IGN PCI et l’emprise des bâtiments BD TOPO s’affichent nettes sur l’imagerie satellite pour évaluer chaque terrain et entrepôt.',
      highlightLabel: 'Couches actives (Échelle parcelle)',
      highlightValue: 'Parcelles IGN PCI • Emprises Bâties BD TOPO',
      stack: ['Tuiles Vectorielles MVT', 'Zstd WASM', 'Serveur Go', 'Géoplateforme IGN'],
    },
  },
  {
    id: 'risks',
    accent: '#ef4444',
    icon: <ShieldRoundedIcon sx={{ fontSize: 18, color: '#ffffff' }} />,
    camera: {
      center: [4.8055, 43.9493],
      zoom: 12.1,
      pitch: 24,
      bearing: 12,
    },
    layers: {
      showPCINetwork: true,
      showBDTOPONetwork: false,
      showPluNetwork: false,
      pluZoning: false,
      showPprnPerimetreInond: true,
      showPprnSeisme: true,
      showInondationV1: true,
      showCanalisationsNetwork: true,
      rteTensionMode: false,
      showRailwayNetwork: false,
    },
    showGrid: false,
    en: {
      eyebrow: '04 • MULTI-HAZARD SCREENING',
      title: 'Live BRGM Géorisques Hazard Intelligence',
      body: 'Mission-critical infrastructure cannot sit in high-risk zones. Caelus overlays live BRGM Géorisques WMS layers—Flood Risk (PPRN & Inondation), Seismic Zones, and Hazardous Pipelines—directly onto the map.',
      highlightLabel: 'Active Risk Layers',
      highlightValue: 'PPRN Flood • Flood Zones • Seismic • Pipelines',
      stack: ['BRGM WMS Engine', 'Priority Layer Queue', 'Dynamic Legend'],
    },
    fr: {
      eyebrow: '04 • ANALYSE MULTI-RISQUES',
      title: 'Couches BRGM Géorisques en Temps Réel',
      body: 'Une infrastructure critique doit éviter toute exposition majeure. Caelus superpose en direct les couches BRGM Géorisques — Inondation (PPRN), Zones Inondables, Séisme et Canalisations.',
      highlightLabel: 'Risques affichés',
      highlightValue: 'PPRN Inondation • Zones Inondables • Séisme • Canalisations',
      stack: ['Moteur WMS BRGM', 'File de Priorité', 'Légende Dynamique'],
    },
  },
  {
    id: 'infrastructure',
    accent: '#f59e0b',
    icon: <BoltRoundedIcon sx={{ fontSize: 18, color: '#ffffff' }} />,
    camera: {
      center: [4.815, 43.942],
      zoom: 12.6,
      pitch: 28,
      bearing: -10,
    },
    layers: {
      showPCINetwork: true,
      showBDTOPONetwork: false,
      showPluNetwork: false,
      pluZoning: false,
      showPprnPerimetreInond: false,
      showPprnSeisme: false,
      showInondationV1: false,
      showCanalisationsNetwork: false,
      rteTensionMode: true,
      showRailwayNetwork: true,
    },
    showGrid: false,
    en: {
      eyebrow: '05 • POWER & CONNECTIVITY',
      title: 'RTE High-Voltage Grid & Rail Corridors',
      body: 'Grid capacity is the #1 bottleneck in European datacenter expansion. Caelus renders RTE high-voltage transmission networks alongside national railway corridors so teams can evaluate substation distance and fiber/transport access at a glance.',
      highlightLabel: 'Infrastructure Active',
      highlightValue: 'RTE High-Voltage Lines (45kV–400kV) • Rail Network',
      stack: ['Multi-Source GeoJSON', 'proj4 CRS', 'WebGL Styling'],
    },
    fr: {
      eyebrow: '05 • ÉNERGIE & RÉSEAUX',
      title: 'Réseau Haute Tension RTE & Corridors Ferroviaires',
      body: 'La capacité électrique est le premier goulot d’étranglement des datacenters. Caelus cartographie les lignes haute tension RTE et le réseau ferroviaire pour évaluer immédiatement la proximité des postes sources.',
      highlightLabel: 'Infrastructures actives',
      highlightValue: 'Lignes RTE (45kV–400kV) • Réseau Ferroviaire',
      stack: ['GeoJSON Multi-Sources', 'proj4 CRS', 'Rendu WebGL'],
    },
  },
  {
    id: 'toolkit',
    accent: '#10b981',
    icon: <StraightenRoundedIcon sx={{ fontSize: 18, color: '#ffffff' }} />,
    camera: {
      center: [4.8055, 43.9493],
      zoom: 13.4,
      pitch: 0,
      bearing: 0,
    },
    layers: {
      showPCINetwork: true,
      showBDTOPONetwork: false,
      showPluNetwork: false,
      pluZoning: false,
      showPprnPerimetreInond: true,
      showPprnSeisme: false,
      showInondationV1: false,
      showCanalisationsNetwork: false,
      rteTensionMode: false,
      showRailwayNetwork: false,
    },
    showGrid: true,
    en: {
      eyebrow: '06 • SPATIAL ANALYSIS TOOLKIT',
      title: 'Interactive Buffers, Measurements & Live Geocoding',
      body: 'Analysts don’t just view maps—they measure. Notice the live metric grid overlay. Use the floating bottom dock for distance measurement (M), proximity buffer zones (B), metric grid (G), or search any French city in the top bar (/).',
      highlightLabel: 'Try Keyboard Shortcuts',
      highlightValue: 'M = Ruler • B = Buffer • G = Grid • / = Search',
      stack: ['Geoplateforme Geocoder', 'Floating Glass Dock', 'Keyboard UX'],
    },
    fr: {
      eyebrow: '06 • BOÎTE À OUTILS SIG',
      title: 'Zones Tampons, Mesures & Géocodage en Direct',
      body: 'Les analystes mesurent directement sur la carte (observez le carroyage métrique actif). Utilisez le dock flottant en bas pour mesurer (M), tracer une zone tampon (B), afficher le carroyage (G) ou rechercher une adresse (/).',
      highlightLabel: 'Raccourcis clavier',
      highlightValue: 'M = Règle • B = Tampon • G = Grille • / = Recherche',
      stack: ['Géocodeur Géoplateforme', 'Dock Flottant', 'Ergonomie Clavier'],
    },
  },
  {
    id: 'architecture',
    accent: '#8b5cf6',
    icon: <ArchitectureRoundedIcon sx={{ fontSize: 18, color: '#ffffff' }} />,
    camera: {
      center: [4.8055, 43.9493],
      zoom: 11.8,
      pitch: 0,
      bearing: 0,
    },
    layers: {
      showPCINetwork: true,
      showBDTOPONetwork: true,
      showPluNetwork: false,
      pluZoning: false,
      showPprnPerimetreInond: false,
      showPprnSeisme: false,
      showInondationV1: false,
      showCanalisationsNetwork: false,
      rteTensionMode: false,
      showRailwayNetwork: false,
    },
    showGrid: false,
    en: {
      eyebrow: '07 • PRODUCTION ARCHITECTURE',
      title: 'Full-Stack Geospatial Engineering — Explore Freely',
      body: 'Behind this zero-backend portfolio demo sits a full production architecture: Django/DRF + PostGIS materialized views, a custom Go vector tile server, Celery async risk-scoring pipelines, and Caddy/Docker deployment. Jump into Free Explore to test every panel and layer.',
      highlightLabel: 'Full Production Stack',
      highlightValue: 'Django/DRF • PostGIS • Go MVT • Celery • Docker • CI/CD',
      stack: ['Django/DRF', 'PostGIS', 'Go MVT', 'Celery', 'Caddy'],
    },
    fr: {
      eyebrow: '07 • ARCHITECTURE DE PRODUCTION',
      title: 'Ingénierie SIG Full-Stack — À Vous d’Explorer',
      body: 'Derrière cette démo autonome se trouve une architecture complète : Django/DRF + vues matérialisées PostGIS, serveur de tuiles vectorielles en Go, workers Celery et déploiement Docker/Caddy. Passez en exploration libre pour tester toutes les couches.',
      highlightLabel: 'Stack de production',
      highlightValue: 'Django/DRF • PostGIS • Go MVT • Celery • Docker • CI/CD',
      stack: ['Django/DRF', 'PostGIS', 'Go MVT', 'Celery', 'Caddy'],
    },
  },
];

interface StoryTourProps {
  open: boolean;
  mapInstance: any;
  onClose: () => void;
  onApplyGrid?: (visible: boolean) => void;
}

export const StoryTour: React.FC<StoryTourProps> = memo(({
  open,
  mapInstance,
  onClose,
  onApplyGrid,
}) => {
  const { i18n } = useTranslation();
  const isFr = i18n.language?.startsWith('fr');

  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const chapter = STORY_CHAPTERS[stepIndex];
  const copy = isFr ? chapter.fr : chapter.en;
  const progress = ((stepIndex + 1) / STORY_CHAPTERS.length) * 100;

  // Notify DynamicLegend to auto-minimize while StoryTour is open
  useEffect(() => {
    window.dispatchEvent(new CustomEvent('caelus:story-open', { detail: { open } }));
  }, [open]);

  // Apply map camera & layer choreography whenever step changes while open
  useEffect(() => {
    if (!open) return;

    window.dispatchEvent(
      new CustomEvent<StoryLayerPreset>('caelus:story-layers', {
        detail: chapter.layers,
      })
    );

    if (onApplyGrid) {
      onApplyGrid(Boolean(chapter.showGrid));
    }

    if (mapInstance && typeof mapInstance.flyTo === 'function') {
      try {
        mapInstance.flyTo({
          center: chapter.camera.center,
          zoom: chapter.camera.zoom,
          pitch: chapter.camera.pitch,
          bearing: chapter.camera.bearing,
          duration: 1500,
          essential: true,
        });
      } catch {
        // Ignore if map style is still initializing
      }
    }
  }, [open, stepIndex, chapter, mapInstance, onApplyGrid]);

  // Auto-play slideshow timer
  useEffect(() => {
    if (!open || !isPlaying) return;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= STORY_CHAPTERS.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 6500);

    return () => window.clearInterval(timer);
  }, [open, isPlaying]);

  const handleNext = useCallback(() => {
    if (stepIndex < STORY_CHAPTERS.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      setIsPlaying(false);
      onApplyGrid?.(false);
      onClose();
    }
  }, [stepIndex, onClose, onApplyGrid]);

  const handlePrev = useCallback(() => {
    setStepIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const handleExit = useCallback(() => {
    setIsPlaying(false);
    onApplyGrid?.(false);
    if (mapInstance && typeof mapInstance.easeTo === 'function') {
      try {
        mapInstance.easeTo({ pitch: 0, bearing: 0, duration: 700 });
      } catch {
        // Ignore
      }
    }
    onClose();
  }, [mapInstance, onClose, onApplyGrid]);

  // Keyboard navigation for slideshow feel
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        handleExit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, handleNext, handlePrev, handleExit]);

  if (!open) return null;

  return (
    <Paper
      elevation={0}
      role="region"
      aria-label="Guided Story Tour"
      sx={{
        position: 'fixed',
        top: 102,
        left: 20,
        width: { xs: 'calc(100vw - 40px)', sm: 388 },
        maxWidth: 'calc(100vw - 40px)',
        maxHeight: 'calc(100vh - 130px)',
        zIndex: 1080,
        borderRadius: '20px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'rgba(255, 255, 255, 0.94)',
        backdropFilter: 'blur(18px) saturate(160%)',
        WebkitBackdropFilter: 'blur(18px) saturate(160%)',
        border: '1px solid rgba(226, 232, 240, 0.95)',
        boxShadow: '0 24px 48px -12px rgba(15, 23, 42, 0.22), 0 4px 16px rgba(15, 23, 42, 0.08)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      {/* Top Progress Accent Bar */}
      <LinearProgress
        variant="determinate"
        value={progress}
        sx={{
          height: 4,
          backgroundColor: 'rgba(226, 232, 240, 0.7)',
          '& .MuiLinearProgress-bar': {
            backgroundColor: chapter.accent,
            transition: 'transform 0.35s ease, background-color 0.35s ease',
          },
        }}
      />

      {/* Header Row */}
      <Box
        sx={{
          px: 2.25,
          pt: 1.75,
          pb: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 30,
              height: 30,
              borderRadius: '9px',
              backgroundColor: chapter.accent,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 4px 12px ${chapter.accent}55`,
              transition: 'background-color 0.3s ease',
              flexShrink: 0,
            }}
          >
            {chapter.icon}
          </Box>
          <Typography
            variant="caption"
            sx={{
              fontWeight: 700,
              fontSize: '0.7rem',
              letterSpacing: '0.07em',
              color: chapter.accent,
              textTransform: 'uppercase',
            }}
          >
            {copy.eyebrow}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Tooltip title={isPlaying ? (isFr ? 'Pause' : 'Pause slideshow') : (isFr ? 'Lecture auto' : 'Auto-play slideshow')}>
            <IconButton
              size="small"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause slideshow' : 'Auto-play slideshow'}
              sx={{
                width: 28,
                height: 28,
                backgroundColor: isPlaying ? `${chapter.accent}18` : '#f1f5f9',
                color: isPlaying ? chapter.accent : '#475569',
                '&:hover': { backgroundColor: '#e2e8f0' },
              }}
            >
              {isPlaying ? <PauseRoundedIcon sx={{ fontSize: 16 }} /> : <PlayArrowRoundedIcon sx={{ fontSize: 16 }} />}
            </IconButton>
          </Tooltip>
          <Tooltip title={isFr ? 'Quitter vers la carte libre (Échap)' : 'Exit to Free Explore (Esc)'}>
            <IconButton
              size="small"
              onClick={handleExit}
              aria-label="Exit guided story"
              sx={{
                width: 28,
                height: 28,
                backgroundColor: '#f1f5f9',
                color: '#64748b',
                '&:hover': { backgroundColor: '#e2e8f0', color: '#0f172a' },
              }}
            >
              <CloseRoundedIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {/* Scrollable Story Body */}
      <Box sx={{ px: 2.25, pb: 1.4, overflowY: 'auto', flex: 1 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            fontSize: '1.02rem',
            lineHeight: 1.28,
            color: '#0f172a',
            letterSpacing: '-0.02em',
            mb: 0.85,
          }}
        >
          {copy.title}
        </Typography>

        <Typography
          variant="body2"
          sx={{
            fontSize: '0.81rem',
            lineHeight: 1.48,
            color: '#475569',
            mb: 1.25,
          }}
        >
          {copy.body}
        </Typography>

        {/* Highlight Banner */}
        <Box
          sx={{
            p: 1,
            borderRadius: '10px',
            backgroundColor: '#f8fafc',
            border: '1px solid rgba(226, 232, 240, 0.9)',
            mb: 1.15,
          }}
        >
          <Typography
            variant="caption"
            sx={{
              display: 'block',
              fontSize: '0.67rem',
              fontWeight: 700,
              color: '#64748b',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              mb: 0.25,
            }}
          >
            {copy.highlightLabel}
          </Typography>
          <Typography
            variant="caption"
            sx={{
              display: 'block',
              fontSize: '0.78rem',
              fontWeight: 600,
              color: '#1e293b',
            }}
          >
            {copy.highlightValue}
          </Typography>
        </Box>

        {/* Engineering Stack Pills */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.6 }}>
          {copy.stack.map((tech) => (
            <Chip
              key={tech}
              label={tech}
              size="small"
              sx={{
                height: 22,
                fontSize: '0.68rem',
                fontWeight: 600,
                backgroundColor: `${chapter.accent}12`,
                color: chapter.accent,
                border: `1px solid ${chapter.accent}30`,
              }}
            />
          ))}
        </Box>
      </Box>

      {/* Footer Navigation */}
      <Box
        sx={{
          px: 2.25,
          py: 1.4,
          borderTop: '1px solid rgba(226, 232, 240, 0.85)',
          backgroundColor: 'rgba(248, 250, 252, 0.85)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
        }}
      >
        {/* Clickable Story Chapter Dots */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.7 }}>
          {STORY_CHAPTERS.map((item, idx) => {
            const isActive = idx === stepIndex;
            return (
              <Tooltip
                key={item.id}
                title={isFr ? item.fr.title : item.en.title}
                arrow
              >
                <Box
                  onClick={() => setStepIndex(idx)}
                  sx={{
                    width: isActive ? 22 : 7,
                    height: 7,
                    borderRadius: '999px',
                    backgroundColor: isActive ? chapter.accent : '#cbd5e1',
                    cursor: 'pointer',
                    transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      backgroundColor: isActive ? chapter.accent : '#94a3b8',
                    },
                  }}
                />
              </Tooltip>
            );
          })}
        </Box>

        {/* Controls */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          {stepIndex === STORY_CHAPTERS.length - 1 && (
            <Tooltip title="View GitHub Repository">
              <IconButton
                size="small"
                component="a"
                href="https://github.com/Mahdi-abd-rahmen-Madi/caelus-demo"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  width: 30,
                  height: 30,
                  border: '1px solid #cbd5e1',
                  color: '#334155',
                  '&:hover': { backgroundColor: '#e2e8f0' },
                }}
              >
                <GitHubIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
          )}

          <IconButton
            size="small"
            disabled={stepIndex === 0}
            onClick={handlePrev}
            aria-label="Previous chapter"
            sx={{
              width: 30,
              height: 30,
              border: '1px solid #cbd5e1',
              color: '#334155',
              '&:hover': { backgroundColor: '#e2e8f0' },
            }}
          >
            <ArrowBackRoundedIcon sx={{ fontSize: 16 }} />
          </IconButton>

          <Button
            size="small"
            variant="contained"
            onClick={handleNext}
            endIcon={
              stepIndex === STORY_CHAPTERS.length - 1 ? (
                <ExploreRoundedIcon sx={{ fontSize: 16 }} />
              ) : (
                <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
              )
            }
            sx={{
              borderRadius: '10px',
              px: 1.6,
              py: 0.55,
              fontSize: '0.78rem',
              fontWeight: 600,
              textTransform: 'none',
              backgroundColor: chapter.accent,
              boxShadow: `0 4px 12px ${chapter.accent}44`,
              '&:hover': {
                backgroundColor: chapter.accent,
                filter: 'brightness(0.92)',
              },
            }}
          >
            {stepIndex === STORY_CHAPTERS.length - 1
              ? (isFr ? 'Explorer la carte' : 'Start Exploring')
              : (isFr ? 'Suivant' : 'Next')}
          </Button>
        </Box>
      </Box>
    </Paper>
  );
});

export default StoryTour;
