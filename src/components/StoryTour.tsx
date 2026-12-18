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
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import LayersRoundedIcon from '@mui/icons-material/LayersRounded';
import ApartmentRoundedIcon from '@mui/icons-material/ApartmentRounded';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded';
import StraightenRoundedIcon from '@mui/icons-material/StraightenRounded';
import ArchitectureRoundedIcon from '@mui/icons-material/ArchitectureRounded';
import CellTowerRoundedIcon from '@mui/icons-material/CellTowerRounded';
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
  showANFRStations?: boolean;
}

export type SneakPeekMode = 'none' | 'telecom' | 'water' | 'project' | 'pdf';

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
  showStoryRing?: boolean;
  showStoryMeasure?: boolean;
  defaultSneakPeek?: SneakPeekMode;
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
      showANFRStations: false,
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
      pitch: 56,
      bearing: -24,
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
      eyebrow: '03 • 3D CADASTRE & BUILDINGS',
      title: 'Parcel-Level Precision: 3D IGN Buildings & Cadastre',
      body: 'Flying down to 50 m scale in 3D perspective reveals official IGN PCI cadastral boundaries alongside BD TOPO buildings extruded to their real measured heights (hauteur in meters)—enabling instant volume and footprint inspection.',
      highlightLabel: 'Active Layers (3D Parcel Scale)',
      highlightValue: 'IGN PCI Parcels • 3D BD TOPO Buildings (Real IGN Heights)',
      stack: ['3D Fill-Extrusion', 'IGN BD TOPO Heights', 'MVT Vector Tiles', 'WebGL'],
    },
    fr: {
      eyebrow: '03 • CADASTRE & BÂTIMENTS 3D',
      title: 'Précision Parcellaire : Bâtiments 3D & Cadastre IGN',
      body: 'À l’échelle 50 m en perspective 3D, les limites cadastrales IGN PCI s’affichent avec les bâtiments BD TOPO extrudés à leur hauteur réelle mesurée (attribut hauteur en mètres) pour évaluer volumes et emprises.',
      highlightLabel: 'Couches actives (Échelle 3D)',
      highlightValue: 'Parcelles IGN PCI • Bâtiments 3D BD TOPO (Hauteurs réelles)',
      stack: ['Extrusion 3D WebGL', 'Hauteurs IGN BD TOPO', 'Tuiles MVT', 'MapLibre'],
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
      showANFRStations: true,
    },
    showGrid: false,
    en: {
      eyebrow: '05 • POWER, RAIL & TELECOM (5G)',
      title: 'RTE High-Voltage Grid, Rail & Live ANFR 5G Towers',
      body: 'Power and connectivity drive datacenter viability. Caelus combines RTE high-voltage lines, railway corridors, and 172 real official ANFR 5G+ (3.5 GHz) & 4G antenna stations across Avignon—click any 5G+ badge to inspect operators and tower height.',
      highlightLabel: 'Live Infrastructure Layers',
      highlightValue: 'RTE High-Voltage • Rail • 172 Official ANFR 5G+/4G Towers',
      stack: ['ANFR Open Data', 'Canvas 2x Badges', 'RTE GeoJSON', 'WebGL'],
    },
    fr: {
      eyebrow: '05 • ÉNERGIE, RAIL & TÉLÉCOM (5G)',
      title: 'Réseau RTE, Rail & Antennes ANFR 5G en Direct',
      body: 'Énergie et connectivité conditionnent tout datacenter. Caelus combine les lignes RTE haute tension, le rail et 172 antennes officielles ANFR 5G+ (3,5 GHz) et 4G à Avignon — cliquez sur un badge 5G+ pour voir opérateurs et hauteur.',
      highlightLabel: 'Infrastructures en direct',
      highlightValue: 'Lignes RTE • Rail • 172 Antennes ANFR 5G+/4G officielles',
      stack: ['ANFR Open Data', 'Badges Canvas 2x', 'GeoJSON RTE', 'WebGL'],
    },
  },
  {
    id: 'toolkit',
    accent: '#10b981',
    icon: <StraightenRoundedIcon sx={{ fontSize: 18, color: '#ffffff' }} />,
    camera: {
      center: [4.8335, 43.9375],
      zoom: 13.6,
      pitch: 25,
      bearing: 0,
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
      showRailwayNetwork: false,
      showANFRStations: false,
    },
    showGrid: false,
    showStoryRing: true,
    showStoryMeasure: true,
    en: {
      eyebrow: '06 • SPATIAL ANALYSIS TOOLKIT',
      title: 'Interactive Distance, Buffers & Live Shortcuts',
      body: 'Analysts measure directly on the map—see the exact 1.89 km link snapped to the RTE 225kV line (AVIGNL61CTAUR) and the 1 km buffer ring. Toggle any tool below or press its shortcut:',
      highlightLabel: 'Interactive Live Controls',
      highlightValue: 'Click any control below or press its shortcut key',
      stack: ['Distance Vector', 'Proximity Buffer', 'Geoplateforme Search'],
    },
    fr: {
      eyebrow: '06 • BOÎTE À OUTILS SIG',
      title: 'Mesure de Distance, Tampons & Raccourcis Live',
      body: 'Les analystes mesurent en direct : observez la distance exacte de 1,89 km vers la ligne RTE 225kV (AVIGNL61CTAUR) et le rayon tampon de 1 km. Activez les outils ci-dessous :',
      highlightLabel: 'Contrôles interactifs en direct',
      highlightValue: 'Cliquez sur un outil ou utilisez son raccourci clavier',
      stack: ['Mesure Distance', 'Zone Tampon', 'Recherche Géoplateforme'],
    },
  },
  {
    id: 'sneak-peek',
    accent: '#06b6d4',
    icon: <CellTowerRoundedIcon sx={{ fontSize: 18, color: '#ffffff' }} />,
    camera: {
      center: [4.825, 43.942],
      zoom: 13.0,
      pitch: 34,
      bearing: -10,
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
      rteTensionMode: true,
      showRailwayNetwork: false,
      showANFRStations: true,
    },
    showGrid: false,
    defaultSneakPeek: 'telecom',
    en: {
      eyebrow: '07 • BACKEND CAPABILITIES SNEAK PEEK',
      title: 'Telecom, Cooling Water, Projects & PDF Reports',
      body: 'In production, a private PostGIS + Go MVT + Celery backend unlocks telecom fiber/5G layers, cooling-water intakes, multi-parcel scoring, and 10+ page PDF dossiers. Switch the illustrative map previews below:',
      highlightLabel: 'Illustrative Preview',
      highlightValue: 'Sanitized preview — real datasets live in private PostGIS',
      stack: ['ARCEP Fiber & 5G', 'BNPE / STEP Cooling', 'PostGIS Projects', 'Celery PDFs'],
    },
    fr: {
      eyebrow: '07 • APERÇU CAPACITÉS BACKEND',
      title: 'Télécoms, Eau/Cooling, Projets & Rapports PDF',
      body: 'En production, le backend privé PostGIS + Go MVT + Celery débloque la fibre ARCEP/5G, les sources d’eau (BNPE/STEP), les projets multi-parcelles et les rapports PDF. Testez les aperçus illustratifs :',
      highlightLabel: 'Aperçu illustratif',
      highlightValue: 'Aperçu anonymisé — données complètes dans PostGIS privé',
      stack: ['Fibre ARCEP & 5G', 'Eau BNPE / STEP', 'Projets PostGIS', 'PDF Celery'],
    },
  },
  {
    id: 'architecture',
    accent: '#8b5cf6',
    icon: <ArchitectureRoundedIcon sx={{ fontSize: 18, color: '#ffffff' }} />,
    camera: {
      center: [4.815, 43.944],
      zoom: 12.4,
      pitch: 32,
      bearing: 15,
    },
    layers: {
      showPCINetwork: true,
      showBDTOPONetwork: true,
      showPluNetwork: false,
      pluZoning: false,
      showPprnPerimetreInond: true,
      showPprnSeisme: false,
      showInondationV1: false,
      showCanalisationsNetwork: true,
      rteTensionMode: true,
      showRailwayNetwork: true,
      showANFRStations: false,
    },
    showGrid: false,
    en: {
      eyebrow: '08 • PRODUCTION ARCHITECTURE',
      title: 'Full-Stack Geospatial Engineering — Explore Freely',
      body: 'Here all key layers come together—RTE high-voltage grid, rail corridors, pipelines, and flood zones. Behind this zero-backend demo sits a full production stack: Django/DRF + PostGIS, a Go vector tile server, Celery workers, and Docker/Caddy.',
      highlightLabel: 'Full Production Stack',
      highlightValue: 'Django/DRF • PostGIS • Go MVT • Celery • Docker • CI/CD',
      stack: ['Django/DRF', 'PostGIS', 'Go MVT', 'Celery', 'Caddy'],
    },
    fr: {
      eyebrow: '08 • ARCHITECTURE DE PRODUCTION',
      title: 'Ingénierie SIG Full-Stack — À Vous d’Explorer',
      body: 'Toutes les couches clés réunies : réseau haute tension RTE, rail, canalisations et zones inondables. Derrière cette démo autonome : Django/DRF + PostGIS, serveur de tuiles Go, workers Celery et Docker/Caddy.',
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
  onApplyStoryRing?: (visible: boolean) => void;
  onApplyStoryMeasure?: (visible: boolean) => void;
  onApplySneakPeek?: (mode: SneakPeekMode) => void;
  onOpenCapabilitiesModal?: (feature?: string) => void;
  isGridActive?: boolean;
  isStoryRingActive?: boolean;
  isStoryMeasureActive?: boolean;
  sneakPeekMode?: SneakPeekMode;
}

export const StoryTour: React.FC<StoryTourProps> = memo(({
  open,
  mapInstance,
  onClose,
  onApplyGrid,
  onApplyStoryRing,
  onApplyStoryMeasure,
  onApplySneakPeek,
  isGridActive = false,
  isStoryRingActive = false,
  isStoryMeasureActive = false,
  sneakPeekMode = 'none',
}) => {
  const { i18n } = useTranslation();
  const isFr = i18n.language?.startsWith('fr');

  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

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
    if (onApplyStoryRing) {
      onApplyStoryRing(Boolean(chapter.showStoryRing));
    }
    if (onApplyStoryMeasure) {
      onApplyStoryMeasure(Boolean(chapter.showStoryMeasure));
    }
    if (onApplySneakPeek) {
      onApplySneakPeek(chapter.defaultSneakPeek || 'none');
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
  }, [open, stepIndex, chapter, mapInstance, onApplyGrid, onApplyStoryRing, onApplyStoryMeasure, onApplySneakPeek]);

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
      onApplyStoryRing?.(false);
      onApplyStoryMeasure?.(false);
      onApplySneakPeek?.('none');
      onClose();
    }
  }, [stepIndex, onClose, onApplyGrid, onApplyStoryRing, onApplyStoryMeasure, onApplySneakPeek]);

  const handlePrev = useCallback(() => {
    setStepIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const handleExit = useCallback(() => {
    setIsPlaying(false);
    onApplyGrid?.(false);
    onApplyStoryRing?.(false);
    onApplyStoryMeasure?.(false);
    onApplySneakPeek?.('none');
    if (mapInstance && typeof mapInstance.easeTo === 'function') {
      try {
        mapInstance.easeTo({ pitch: 0, bearing: 0, duration: 700 });
      } catch {
        // Ignore
      }
    }
    onClose();
  }, [mapInstance, onClose, onApplyGrid, onApplyStoryRing, onApplyStoryMeasure, onApplySneakPeek]);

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

        {/* Highlight Banner or Interactive Controls on Chapters 6 & 7 */}
        {chapter.id === 'sneak-peek' ? (
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0.85, mb: 1.15 }}>
            {[
              {
                id: 'telecom' as const,
                label: isFr ? 'Fibre & 5G' : 'Telecom & 5G',
                badge: 'MVT',
                color: '#06b6d4',
                active: sneakPeekMode === 'telecom',
                onClick: () => onApplySneakPeek?.(sneakPeekMode === 'telecom' ? 'none' : 'telecom'),
              },
              {
                id: 'water' as const,
                label: isFr ? 'Eau & Cooling' : 'Water Cooling',
                badge: 'BNPE',
                color: '#3b82f6',
                active: sneakPeekMode === 'water',
                onClick: () => onApplySneakPeek?.(sneakPeekMode === 'water' ? 'none' : 'water'),
              },
              {
                id: 'project' as const,
                label: isFr ? 'Projet Site' : 'Site Project',
                badge: 'GIS',
                color: '#10b981',
                active: sneakPeekMode === 'project',
                onClick: () => onApplySneakPeek?.(sneakPeekMode === 'project' ? 'none' : 'project'),
              },
              {
                id: 'pdf' as const,
                label: isFr ? 'Dossier PDF' : 'PDF Dossier',
                badge: '10p+',
                color: '#8b5cf6',
                active: sneakPeekMode === 'pdf',
                onClick: () => onApplySneakPeek?.(sneakPeekMode === 'pdf' ? 'none' : 'pdf'),
              },
            ].map((item) => (
              <Box
                key={item.id}
                component="button"
                type="button"
                onClick={item.onClick}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 0.65,
                  px: 1.1,
                  py: 0.75,
                  borderRadius: '10px',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  backgroundColor: item.active ? `${item.color}18` : '#f8fafc',
                  border: item.active
                    ? `1.5px solid ${item.color}`
                    : '1px solid rgba(203, 213, 225, 0.9)',
                  boxShadow: item.active ? `0 2px 10px ${item.color}30` : 'none',
                  transition: 'all 0.16s ease',
                  '&:hover': {
                    borderColor: item.color,
                    backgroundColor: `${item.color}12`,
                  },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6, minWidth: 0 }}>
                  <Box
                    sx={{
                      width: 7,
                      height: 7,
                      borderRadius: '50%',
                      backgroundColor: item.active ? item.color : '#cbd5e1',
                      boxShadow: item.active ? `0 0 8px ${item.color}` : 'none',
                      flexShrink: 0,
                    }}
                  />
                  <Typography
                    component="span"
                    noWrap
                    sx={{
                      fontSize: '0.73rem',
                      fontWeight: 600,
                      color: item.active ? '#0f172a' : '#475569',
                    }}
                  >
                    {item.label}
                  </Typography>
                </Box>
                <Box
                  component="span"
                  sx={{
                    px: 0.55,
                    py: 0.15,
                    borderRadius: '5px',
                    backgroundColor: item.active ? item.color : '#e2e8f0',
                    color: item.active ? '#ffffff' : '#334155',
                    fontSize: '0.62rem',
                    fontWeight: 700,
                    fontFamily: 'monospace',
                    lineHeight: 1.1,
                    flexShrink: 0,
                  }}
                >
                  {item.badge}
                </Box>
              </Box>
            ))}
          </Box>
        ) : chapter.id === 'toolkit' ? (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 0.85,
              mb: 1.15,
            }}
          >
            {[
              {
                keycap: 'M',
                label: isFr ? 'Distance 1,89 km' : '1.89 km Ruler',
                color: '#f59e0b',
                active: isStoryMeasureActive,
                onClick: () => onApplyStoryMeasure?.(!isStoryMeasureActive),
              },
              {
                keycap: 'B',
                label: isFr ? 'Tampon 1 km' : '1 km Buffer',
                color: '#10b981',
                active: isStoryRingActive,
                onClick: () => onApplyStoryRing?.(!isStoryRingActive),
              },
              {
                keycap: 'G',
                label: isFr ? 'Carroyage' : 'Metric Grid',
                color: '#3b82f6',
                active: isGridActive,
                onClick: () => onApplyGrid?.(!isGridActive),
              },
              {
                keycap: 'Ctrl+F',
                label: isFr ? 'Chercher ville' : 'Search City',
                color: '#6366f1',
                active: false,
                onClick: () => window.dispatchEvent(new CustomEvent('caelus:focusSearch')),
              },
            ].map((ctrl) => (
              <Box
                key={ctrl.keycap}
                component="button"
                type="button"
                onClick={ctrl.onClick}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 0.75,
                  px: 1.1,
                  py: 0.75,
                  borderRadius: '10px',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  backgroundColor: ctrl.active ? `${ctrl.color}18` : '#f8fafc',
                  border: ctrl.active
                    ? `1.5px solid ${ctrl.color}`
                    : '1px solid rgba(203, 213, 225, 0.9)',
                  boxShadow: ctrl.active ? `0 2px 10px ${ctrl.color}30` : 'none',
                  transition: 'all 0.16s ease',
                  '&:hover': {
                    borderColor: ctrl.color,
                    backgroundColor: `${ctrl.color}12`,
                  },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6, minWidth: 0 }}>
                  <Box
                    sx={{
                      width: 7,
                      height: 7,
                      borderRadius: '50%',
                      backgroundColor: ctrl.active ? ctrl.color : '#cbd5e1',
                      boxShadow: ctrl.active ? `0 0 8px ${ctrl.color}` : 'none',
                      flexShrink: 0,
                    }}
                  />
                  <Typography
                    component="span"
                    noWrap
                    sx={{
                      fontSize: '0.73rem',
                      fontWeight: 600,
                      color: ctrl.active ? '#0f172a' : '#475569',
                    }}
                  >
                    {ctrl.label}
                  </Typography>
                </Box>
                <Box
                  component="span"
                  sx={{
                    px: 0.55,
                    py: 0.15,
                    borderRadius: '5px',
                    backgroundColor: ctrl.active ? ctrl.color : '#e2e8f0',
                    color: ctrl.active ? '#ffffff' : '#334155',
                    fontSize: '0.64rem',
                    fontWeight: 700,
                    fontFamily: 'monospace',
                    lineHeight: 1.1,
                    flexShrink: 0,
                  }}
                >
                  {ctrl.keycap}
                </Box>
              </Box>
            ))}
          </Box>
        ) : (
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
        )}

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
            <>
              <Tooltip title={isFr ? 'Me contacter sur LinkedIn' : 'Connect on LinkedIn'}>
                <IconButton
                  size="small"
                  component="a"
                  href="https://www.linkedin.com/in/mahdi-m-a835a0188/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  sx={{
                    width: 30,
                    height: 30,
                    border: '1px solid #cbd5e1',
                    color: '#0A66C2',
                    '&:hover': {
                      backgroundColor: 'rgba(10, 102, 194, 0.1)',
                      borderColor: '#0A66C2',
                    },
                  }}
                >
                  <LinkedInIcon sx={{ fontSize: 16 }} />
                </IconButton>
              </Tooltip>
              <Tooltip title="View GitHub Repository">
                <IconButton
                  size="small"
                  component="a"
                  href="https://github.com/Mahdi-abd-rahmen-Madi/caelus-demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Repository"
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
            </>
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
