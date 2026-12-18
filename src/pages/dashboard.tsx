import { Box, CircularProgress } from '@mui/material';
import maplibregl from 'maplibre-gl';
import { Suspense, lazy, useCallback, useMemo, useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { QuickActions } from '../components/mapcomponent/QuickActions';
import ScaleControl from '../components/mapcomponent/ScaleControl';
import { Search } from '../components/mapcomponent/Search';
import { SidePanel } from '../components/mapcomponent/sidepanel';
import StoryTour, { type SneakPeekMode } from '../components/StoryTour';
import CapabilitiesPreviewModal from '../components/CapabilitiesPreviewModal';
import { useAppState } from '../context/AppStateContext';
import { useDashboardState } from '../context/AppStateSelectors';
import { getParcelDetailWithGeorisques } from '../services/api';
import type { EnhancedFilterProps, EnhancedParcelProperties } from '../types/dashboard';

// Lazy load heavy components with dynamic imports
const MapComponent = lazy(() => import('../components/mapcomponent/map'));

const DashboardContent = () => {
  const [mapInstance, setMapInstance] = useState<any>(null);
  const [mapCenter, setMapCenter] = useState<[number, number]>([0, 0]);
  const [isCriteriasOpen, setIsCriteriasOpen] = useState(false);
  const [isSidePanelCollapsed, setIsSidePanelCollapsed] = useState(true);
  const [isStoryOpen, setIsStoryOpen] = useState(true);
  const [showGrid, setShowGrid] = useState(false);
  const [showStoryRing, setShowStoryRing] = useState(false);
  const [showStoryMeasure, setShowStoryMeasure] = useState(false);
  const [sneakPeekMode, setSneakPeekMode] = useState<SneakPeekMode>('none');
  const [capabilitiesModal, setCapabilitiesModal] = useState<{ open: boolean; feature?: string }>({ open: false });

  useEffect(() => {
    const handleOpenCapabilities = (e: Event) => {
      const detail = (e as CustomEvent<{ feature?: string }>).detail;
      setCapabilitiesModal({ open: true, feature: detail?.feature });
    };
    window.addEventListener('caelus:open-capabilities-modal', handleOpenCapabilities);
    return () => window.removeEventListener('caelus:open-capabilities-modal', handleOpenCapabilities);
  }, []);
  const [quickLayersState, setQuickLayersState] = useState({ parcelles: false, risques: false });

  useEffect(() => {
    const handleQuickLayersSync = (e: Event) => {
      const detail = (e as CustomEvent<{ parcelles: boolean; risques: boolean }>).detail;
      if (detail) {
        setQuickLayersState(detail);
      }
    };
    window.addEventListener('caelus:quick-layers-state', handleQuickLayersSync);
    return () => window.removeEventListener('caelus:quick-layers-state', handleQuickLayersSync);
  }, []);

  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  // Global Keyboard Shortcuts matching QuickActions dock keycaps
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === 'f' || e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        e.stopPropagation();
        window.dispatchEvent(new CustomEvent('caelus:focusSearch'));
        return;
      }

      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        if (e.key === 'Escape') {
          target.blur();
        }
        return;
      }

      switch (e.key.toLowerCase()) {
        case 'm':
          if (isStoryOpen) {
            setShowStoryMeasure((prev) => !prev);
          } else {
            setShowRulerTool((prev) => {
              const next = !prev;
              if (next) setShowBufferZone(false);
              return next;
            });
          }
          break;
        case 'b':
          if (isStoryOpen) {
            setShowStoryRing((prev) => !prev);
          } else {
            setShowBufferZone((prev) => {
              const next = !prev;
              if (next) setShowRulerTool(false);
              return next;
            });
          }
          break;
        case 'g':
          setShowGrid((prev) => !prev);
          break;
        case 'f':
          handleToggleFullscreen();
          break;
        case '/':
          e.preventDefault();
          window.dispatchEvent(new CustomEvent('caelus:focusSearch'));
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [handleToggleFullscreen, isStoryOpen]);

  // Pure Metric Grid overlay on MapLibre (controlled solely by showGrid / G)
  useEffect(() => {
    if (!mapInstance) return;
    const sourceId = 'caelus-metric-grid-source';
    const layerId = 'caelus-metric-grid-layer';

    const updateGrid = () => {
      try {
        if (!mapInstance.isStyleLoaded()) return;
        const bounds = mapInstance.getBounds();
        const zoom = mapInstance.getZoom();
        const step = zoom >= 14 ? 0.005 : zoom >= 11 ? 0.015 : zoom >= 8 ? 0.1 : 0.5;
        const minLng = Math.floor(bounds.getWest() / step) * step;
        const maxLng = Math.ceil(bounds.getEast() / step) * step;
        const minLat = Math.floor(bounds.getSouth() / step) * step;
        const maxLat = Math.ceil(bounds.getNorth() / step) * step;

        const features: any[] = [];
        for (let lng = minLng; lng <= maxLng; lng += step) {
          features.push({
            type: 'Feature',
            geometry: { type: 'LineString', coordinates: [[lng, minLat], [lng, maxLat]] },
            properties: {},
          });
        }
        for (let lat = minLat; lat <= maxLat; lat += step) {
          features.push({
            type: 'Feature',
            geometry: { type: 'LineString', coordinates: [[minLng, lat], [maxLng, lat]] },
            properties: {},
          });
        }

        const data = { type: 'FeatureCollection', features };
        const existingSource = mapInstance.getSource(sourceId);
        if (existingSource) {
          existingSource.setData(data);
        } else {
          mapInstance.addSource(sourceId, { type: 'geojson', data });
          mapInstance.addLayer({
            id: layerId,
            type: 'line',
            source: sourceId,
            paint: {
              'line-color': 'rgba(255, 255, 255, 0.5)',
              'line-width': 1.2,
              'line-dasharray': [3, 3],
            },
          });
        }
      } catch {
        // Ignore while map style reloads
      }
    };

    if (showGrid) {
      updateGrid();
      mapInstance.on('moveend', updateGrid);
      mapInstance.on('styledata', updateGrid);
    } else {
      try {
        if (mapInstance.getLayer(layerId)) mapInstance.removeLayer(layerId);
        if (mapInstance.getSource(sourceId)) mapInstance.removeSource(sourceId);
      } catch {
        // Ignore cleanup errors
      }
    }

    return () => {
      mapInstance.off('moveend', updateGrid);
      mapInstance.off('styledata', updateGrid);
    };
  }, [mapInstance, showGrid]);

  // Animated 1 km Proximity Buffer Ring showcase (expands smoothly 0 -> 1 km on Ch 6)
  useEffect(() => {
    if (!mapInstance) return;
    const ringSourceId = 'caelus-story-ring-source';
    const ringFillId = 'caelus-story-ring-fill';
    const ringLineId = 'caelus-story-ring-line';
    const pinLayerId = 'caelus-story-ring-pin';
    let animFrameId: number | null = null;
    let ringLabelMarker: maplibregl.Marker | null = null;

    const buildCirclePolygon = (centerLng: number, centerLat: number, radiusKm: number, steps = 64) => {
      const coords: [number, number][] = [];
      const earthRadiusKm = 6371;
      const latRad = (centerLat * Math.PI) / 180;
      const dLat = (radiusKm / earthRadiusKm) * (180 / Math.PI);
      const dLng = dLat / Math.cos(latRad);
      for (let i = 0; i <= steps; i++) {
        const theta = (i / steps) * 2 * Math.PI;
        coords.push([centerLng + dLng * Math.cos(theta), centerLat + dLat * Math.sin(theta)]);
      }
      return coords;
    };

    const makeRingData = (radiusKm: number) => ({
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: { type: 'Polygon', coordinates: [buildCirclePolygon(4.8335, 43.9375, Math.max(0.02, radiusKm))] },
          properties: { kind: 'ring' },
        },
        {
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [4.8335, 43.9375] },
          properties: { kind: 'center' },
        },
      ],
    });

    const ensureRingLayers = (radiusKm: number) => {
      try {
        if (!mapInstance.getStyle()) return false;
        const ringData = makeRingData(radiusKm);
        const existingRing = mapInstance.getSource(ringSourceId);
        if (existingRing) {
          existingRing.setData(ringData);
        } else {
          mapInstance.addSource(ringSourceId, { type: 'geojson', data: ringData });
          mapInstance.addLayer({
            id: ringFillId,
            type: 'fill',
            source: ringSourceId,
            filter: ['==', ['get', 'kind'], 'ring'],
            paint: { 'fill-color': '#10b981', 'fill-opacity': 0.16 },
          });
          mapInstance.addLayer({
            id: ringLineId,
            type: 'line',
            source: ringSourceId,
            filter: ['==', ['get', 'kind'], 'ring'],
            paint: { 'line-color': '#10b981', 'line-width': 3, 'line-dasharray': [2, 1.5] },
          });
          mapInstance.addLayer({
            id: pinLayerId,
            type: 'circle',
            source: ringSourceId,
            filter: ['==', ['get', 'kind'], 'center'],
            paint: {
              'circle-radius': 8,
              'circle-color': '#10b981',
              'circle-stroke-width': 3,
              'circle-stroke-color': '#ffffff',
            },
          });
        }
        return true;
      } catch {
        return false;
      }
    };

    const startRingAnimation = () => {
      if (animFrameId !== null) cancelAnimationFrame(animFrameId);
      const startTime = performance.now();
      const duration = 650;

      if (!ringLabelMarker) {
        const el = document.createElement('div');
        el.style.cssText =
          'background:rgba(6,78,59,0.92);color:#ecfdf5;padding:3px 9px;border-radius:999px;font-family:Inter,system-ui,sans-serif;font-size:11px;font-weight:700;border:1.5px solid #10b981;box-shadow:0 4px 12px rgba(0,0,0,0.25);white-space:nowrap;pointer-events:none;';
        el.textContent = '1.0 km Buffer';
        ringLabelMarker = new maplibregl.Marker({ element: el, anchor: 'top', offset: [0, 8] })
          .setLngLat([4.8335, 43.9285])
          .addTo(mapInstance);
      }

      const tick = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        ensureRingLayers(eased * 1.0);
        if (t < 1) {
          animFrameId = requestAnimationFrame(tick);
        }
      };
      animFrameId = requestAnimationFrame(tick);
    };

    const cleanupRing = () => {
      if (animFrameId !== null) {
        cancelAnimationFrame(animFrameId);
        animFrameId = null;
      }
      if (ringLabelMarker) {
        ringLabelMarker.remove();
        ringLabelMarker = null;
      }
      try {
        if (mapInstance.getLayer(pinLayerId)) mapInstance.removeLayer(pinLayerId);
        if (mapInstance.getLayer(ringLineId)) mapInstance.removeLayer(ringLineId);
        if (mapInstance.getLayer(ringFillId)) mapInstance.removeLayer(ringFillId);
        if (mapInstance.getSource(ringSourceId)) mapInstance.removeSource(ringSourceId);
      } catch {
        // Ignore cleanup errors
      }
    };

    if (showStoryRing && isStoryOpen) {
      startRingAnimation();
      mapInstance.on('styledata', startRingAnimation);
    } else {
      cleanupRing();
    }

    return () => {
      mapInstance.off('styledata', startRingAnimation);
      cleanupRing();
    };
  }, [mapInstance, showStoryRing, isStoryOpen]);

  // Animated 1.60 km Distance Measurement showcase (draws smoothly with live ticking counter!)
  useEffect(() => {
    if (!mapInstance) return;
    const measureSourceId = 'caelus-story-measure-source';
    const measureLineId = 'caelus-story-measure-line';
    const measureGlowId = 'caelus-story-measure-glow';
    const measurePointsId = 'caelus-story-measure-points';
    let labelMarker: maplibregl.Marker | null = null;
    let labelEl: HTMLDivElement | null = null;
    let animFrameId: number | null = null;

    const startPt: [number, number] = [4.8335, 43.9375];
    // Exact nearest point on real RTE 225kV line AVIGNL61CTAUR from avignon-rte.json
    const endPt: [number, number] = [4.8567645, 43.9405915];
    const totalKm = 1.89;

    const ensureMeasureLayers = (currentEnd: [number, number]) => {
      try {
        if (!mapInstance.getStyle()) return false;
        const measureData = {
          type: 'FeatureCollection',
          features: [
            {
              type: 'Feature',
              geometry: { type: 'LineString', coordinates: [startPt, currentEnd] },
              properties: { kind: 'line' },
            },
            {
              type: 'Feature',
              geometry: { type: 'Point', coordinates: startPt },
              properties: { kind: 'pt' },
            },
            {
              type: 'Feature',
              geometry: { type: 'Point', coordinates: currentEnd },
              properties: { kind: 'pt' },
            },
          ],
        };

        const existing = mapInstance.getSource(measureSourceId);
        if (existing) {
          existing.setData(measureData);
        } else {
          mapInstance.addSource(measureSourceId, { type: 'geojson', data: measureData });
          mapInstance.addLayer({
            id: measureGlowId,
            type: 'line',
            source: measureSourceId,
            filter: ['==', ['get', 'kind'], 'line'],
            paint: {
              'line-color': '#f59e0b',
              'line-width': 10,
              'line-opacity': 0.28,
            },
          });
          mapInstance.addLayer({
            id: measureLineId,
            type: 'line',
            source: measureSourceId,
            filter: ['==', ['get', 'kind'], 'line'],
            paint: {
              'line-color': '#fbbf24',
              'line-width': 4,
              'line-dasharray': [2, 1.2],
            },
          });
          mapInstance.addLayer({
            id: measurePointsId,
            type: 'circle',
            source: measureSourceId,
            filter: ['==', ['get', 'kind'], 'pt'],
            paint: {
              'circle-radius': 7.5,
              'circle-color': '#f59e0b',
              'circle-stroke-width': 3,
              'circle-stroke-color': '#ffffff',
            },
          });
        }
        return true;
      } catch {
        return false;
      }
    };

    const startMeasureAnimation = () => {
      if (animFrameId !== null) cancelAnimationFrame(animFrameId);
      const startTime = performance.now();
      const duration = 900;

      if (!labelMarker) {
        labelEl = document.createElement('div');
        labelEl.style.cssText =
          'background:rgba(15,23,42,0.94);color:#ffffff;padding:5px 12px;border-radius:999px;font-family:Inter,system-ui,sans-serif;font-size:12px;font-weight:700;border:2px solid #f59e0b;box-shadow:0 8px 22px rgba(0,0,0,0.35);white-space:nowrap;pointer-events:none;';
        labelEl.textContent = '0.00 km → RTE 225kV';
        labelMarker = new maplibregl.Marker({ element: labelEl, anchor: 'bottom', offset: [0, -10] })
          .setLngLat(startPt)
          .addTo(mapInstance);
      }

      const tick = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const curLng = startPt[0] + (endPt[0] - startPt[0]) * eased;
        const curLat = startPt[1] + (endPt[1] - startPt[1]) * eased;
        ensureMeasureLayers([curLng, curLat]);

        if (labelMarker && labelEl) {
          const midLng = (startPt[0] + curLng) / 2;
          const midLat = (startPt[1] + curLat) / 2;
          labelMarker.setLngLat([midLng, midLat]);
          labelEl.textContent = `${(totalKm * eased).toFixed(2)} km → RTE 225kV`;
        }

        if (t < 1) {
          animFrameId = requestAnimationFrame(tick);
        }
      };
      animFrameId = requestAnimationFrame(tick);
    };

    const cleanupMeasure = () => {
      if (animFrameId !== null) {
        cancelAnimationFrame(animFrameId);
        animFrameId = null;
      }
      if (labelMarker) {
        labelMarker.remove();
        labelMarker = null;
        labelEl = null;
      }
      try {
        if (mapInstance.getLayer(measurePointsId)) mapInstance.removeLayer(measurePointsId);
        if (mapInstance.getLayer(measureLineId)) mapInstance.removeLayer(measureLineId);
        if (mapInstance.getLayer(measureGlowId)) mapInstance.removeLayer(measureGlowId);
        if (mapInstance.getSource(measureSourceId)) mapInstance.removeSource(measureSourceId);
      } catch {
        // Ignore cleanup errors
      }
    };

    if (showStoryMeasure && isStoryOpen) {
      startMeasureAnimation();
      mapInstance.on('styledata', startMeasureAnimation);
    } else {
      cleanupMeasure();
    }

    return () => {
      mapInstance.off('styledata', startMeasureAnimation);
      cleanupMeasure();
    };
  }, [mapInstance, showStoryMeasure, isStoryOpen]);

  // Illustrative Sneak-Peek Map Overlays for Backend-Powered Capabilities (Chapter 7)
  useEffect(() => {
    if (!mapInstance) return;
    const sourceId = 'caelus-sneak-peek-source';
    const fillId = 'caelus-sneak-peek-fill';
    const lineId = 'caelus-sneak-peek-line';
    const pointId = 'caelus-sneak-peek-points';
    const markers: maplibregl.Marker[] = [];

    const addBadgeMarker = (lngLat: [number, number], text: string, borderColor: string, bgColor = 'rgba(15,23,42,0.92)') => {
      const el = document.createElement('div');
      el.style.cssText = `background:${bgColor};color:#ffffff;padding:4px 10px;border-radius:999px;font-family:Inter,system-ui,sans-serif;font-size:11px;font-weight:700;border:1.5px solid ${borderColor};box-shadow:0 6px 16px rgba(0,0,0,0.3);white-space:nowrap;pointer-events:none;`;
      el.textContent = text;
      const m = new maplibregl.Marker({ element: el, anchor: 'bottom', offset: [0, -10] })
        .setLngLat(lngLat)
        .addTo(mapInstance);
      markers.push(m);
    };

    const cleanup = () => {
      markers.forEach((m) => m.remove());
      markers.length = 0;
      try {
        if (mapInstance.getLayer(pointId)) mapInstance.removeLayer(pointId);
        if (mapInstance.getLayer(lineId)) mapInstance.removeLayer(lineId);
        if (mapInstance.getLayer(fillId)) mapInstance.removeLayer(fillId);
        if (mapInstance.getSource(sourceId)) mapInstance.removeSource(sourceId);
      } catch {
        // Ignore cleanup errors
      }
    };

    const renderSneakPeek = () => {
      cleanup();
      if (!isStoryOpen || sneakPeekMode === 'none' || !mapInstance.getStyle()) return;

      try {
        let data: any = { type: 'FeatureCollection', features: [] };
        let accentColor = '#06b6d4';

        if (sneakPeekMode === 'telecom') {
          accentColor = '#06b6d4';
          data = {
            type: 'FeatureCollection',
            features: [
              {
                type: 'Feature',
                geometry: {
                  type: 'LineString',
                  coordinates: [
                    [4.798, 43.951],
                    [4.816, 43.946],
                    [4.8335, 43.9375],
                    [4.854, 43.936],
                    [4.868, 43.944],
                  ],
                },
                properties: { kind: 'line' },
              },
              {
                type: 'Feature',
                geometry: {
                  type: 'LineString',
                  coordinates: [
                    [4.816, 43.946],
                    [4.828, 43.956],
                    [4.847, 43.954],
                  ],
                },
                properties: { kind: 'line' },
              },
              { type: 'Feature', geometry: { type: 'Point', coordinates: [4.816, 43.946] }, properties: { kind: 'pt' } },
              { type: 'Feature', geometry: { type: 'Point', coordinates: [4.8335, 43.9375] }, properties: { kind: 'pt' } },
              { type: 'Feature', geometry: { type: 'Point', coordinates: [4.847, 43.954] }, properties: { kind: 'pt' } },
            ],
          };
          addBadgeMarker([4.816, 43.946], '📡 Fiber POP / ZAPM (Preview)', '#06b6d4');
          addBadgeMarker([4.847, 43.954], '📶 ANFR 5G Macro Site (Preview)', '#a855f7');
          addBadgeMarker([4.8335, 43.9375], '🏢 Candidate DC Site • Dual Fiber', '#06b6d4');
        } else if (sneakPeekMode === 'water') {
          accentColor = '#3b82f6';
          data = {
            type: 'FeatureCollection',
            features: [
              {
                type: 'Feature',
                geometry: {
                  type: 'Polygon',
                  coordinates: [[
                    [4.792, 43.949],
                    [4.806, 43.953],
                    [4.812, 43.943],
                    [4.797, 43.939],
                    [4.792, 43.949],
                  ]],
                },
                properties: { kind: 'fill' },
              },
              { type: 'Feature', geometry: { type: 'Point', coordinates: [4.802, 43.946] }, properties: { kind: 'pt' } },
              { type: 'Feature', geometry: { type: 'Point', coordinates: [4.823, 43.933] }, properties: { kind: 'pt' } },
            ],
          };
          addBadgeMarker([4.802, 43.946], '💧 Rhône River Intake — BNPE (Preview)', '#3b82f6');
          addBadgeMarker([4.823, 43.933], '♻️ STEP Recycled Cooling Water (Preview)', '#0ea5e9');
        } else if (sneakPeekMode === 'project') {
          accentColor = '#10b981';
          data = {
            type: 'FeatureCollection',
            features: [
              {
                type: 'Feature',
                geometry: {
                  type: 'Polygon',
                  coordinates: [[
                    [4.829, 43.9405],
                    [4.839, 43.9405],
                    [4.839, 43.9345],
                    [4.829, 43.9345],
                    [4.829, 43.9405],
                  ]],
                },
                properties: { kind: 'fill' },
              },
              { type: 'Feature', geometry: { type: 'Point', coordinates: [4.834, 43.9375] }, properties: { kind: 'pt' } },
            ],
          };
          addBadgeMarker([4.834, 43.9375], '📐 Multi-Parcel Project • 4.2 ha • PostGIS Audit', '#10b981');
        }

        mapInstance.addSource(sourceId, { type: 'geojson', data });
        mapInstance.addLayer({
          id: fillId,
          type: 'fill',
          source: sourceId,
          filter: ['==', ['get', 'kind'], 'fill'],
          paint: { 'fill-color': accentColor, 'fill-opacity': 0.22 },
        });
        mapInstance.addLayer({
          id: lineId,
          type: 'line',
          source: sourceId,
          filter: ['any', ['==', ['get', 'kind'], 'line'], ['==', ['get', 'kind'], 'fill']],
          paint: { 'line-color': accentColor, 'line-width': 3.5, 'line-opacity': 0.92 },
        });
        mapInstance.addLayer({
          id: pointId,
          type: 'circle',
          source: sourceId,
          filter: ['==', ['get', 'kind'], 'pt'],
          paint: {
            'circle-radius': 8,
            'circle-color': accentColor,
            'circle-stroke-width': 3,
            'circle-stroke-color': '#ffffff',
          },
        });
      } catch {
        // Ignore style reload errors
      }
    };

    renderSneakPeek();
    mapInstance.on('styledata', renderSneakPeek);
    return () => {
      mapInstance.off('styledata', renderSneakPeek);
      cleanup();
    };
  }, [mapInstance, sneakPeekMode, isStoryOpen]);


  // Pin drop state - managed here and passed to SidePanel and Map
  const [isPinMode, setIsPinMode] = useState(false);
  const [pinLocation, setPinLocation] = useState<{ lng: number; lat: number; isValid?: boolean } | null>(null);

  // Ruler and Buffer Zone state
  const [showRulerTool, setShowRulerTool] = useState(false);
  const [showBufferZone, setShowBufferZone] = useState(false);
  const [bufferRadius] = useState(1000); // 1km default
  const [bufferCenter, setBufferCenter] = useState<[number, number]>([0, 0]); // Independent buffer location


  // Pin drop handlers
  const handleTogglePinMode = () => {
    setIsPinMode(prev => !prev);
  };

  const handlePlacePin = async (lng: number, lat: number) => {
    // For now, just place the pin without validation
    // TODO: Add validation against departments
    const newPinLocation = { lng, lat, isValid: true };
    setPinLocation(newPinLocation);
    setIsPinMode(false); // Exit pin mode after placing

    // Update the main location to use pin location
    setLocation([lng, lat]);

    // Pin placement counts as a search action
    setHasSearched(true);

    // Fly to pin location with a reasonable zoom level (not too close)
    if (mapInstance) {
      mapInstance.flyTo({
        center: [lng, lat],
        zoom: 10, // Moderate zoom level instead of 15
        speed: 1, // Slightly faster animation
      });
    }
  };

  const handleRemovePin = () => {
    setPinLocation(null);
    setIsPinMode(false);
  };

  // Ruler and Buffer Zone handlers
  const handleRulerToolToggle = (visible: boolean) => {
    setShowRulerTool(visible);
    // Deactivate buffer zone when ruler is activated
    if (visible) {
      setShowBufferZone(false);
    }
  };

  const handleBufferZoneToggle = (visible: boolean) => {
    setShowBufferZone(visible);
    // Deactivate ruler when buffer zone is activated
    if (visible) {
      setShowRulerTool(false);
    }
  };

  const handleBufferCenterChange = (center: [number, number]) => {
    setBufferCenter(center);
  };

  // Use dashboard state from new context
  const dashboardState = useDashboardState();
  const {
    location,
    searchQuery,
    radius,
    tabValue,
    selectedZoneTypes,
    enhancedFilters,
    hasSearched
  } = dashboardState;

  // Use app state actions
  const {
    setSearchQuery,
    setLocation,
    setEnhancedFilters,
    setHasSearched,
    selectParcel,
    setRadius,
    setSelectedZoneTypes
  } = useAppState();

  // Handle map load and setup center tracking with debouncing
  const handleMapLoadWithCenterTracking = useCallback((map: any) => {
    setMapInstance(map);

    // Debounced center update to reduce frequent state changes
    let timeoutId: number;
    map.on('moveend', () => {
      clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        const newCenter = map.getCenter();
        setMapCenter([newCenter.lng, newCenter.lat]);
      }, 100); // 100ms debounce
    });
  }, []);

  // Helper function to get PLU zone type from code
  const getPluZoneTypeFromCode = (code: string): string | null => {
    if (!code) return null;

    // Common PLU zone codes and their types
    const zoneTypes: Record<string, string> = {
      'U': 'Zone urbaine',
      'AU': 'Zone à urbaniser',
      'A': 'Zone agricole',
      'N': 'Zone naturelle',
      'NC': 'Zone non classée',
      'AH': 'Zone agricole à habitat',
      'AUS': 'Zone à urbaniser de façon différée',
      'AUC': 'Zone à urbaniser en continuité',
      'NH': 'Zone naturelle et forestière',
      'NB': 'Zone naturelle à protéger',
      'E': 'Espaces naturels',
      'L': 'Loisirs',
      'T': 'Tourisme',
      'I': 'Activités économiques',
      'IC': 'Activités économiques de type commerce',
      'IG': 'Activités économiques de type artisanat',
      'IB': 'Activités économiques de type bureau',
      'IL': 'Activités économiques de type industrie',
      'IE': 'Activités économiques de type entrepôt',
      'IU': 'Activités économiques de type usine'
    };

    return zoneTypes[code] || null;
  };

  // Handle flying to a specific parcel with throttling and context selection
  const handleFlyToParcel = useCallback(async (parcel: any) => {
    try {
      // Helper function to extract coordinates from geometry if properties are undefined
      const extractCoordinatesFromParcel = (props: any): { longitude: number | null; latitude: number | null } => {
        // First try to use longitude/latitude format (from GeoJSON and detail endpoints)
        if (props.longitude !== null && props.longitude !== undefined &&
          props.latitude !== null && props.latitude !== undefined &&
          !isNaN(props.longitude) && !isNaN(props.latitude) &&
          isFinite(props.longitude) && isFinite(props.latitude)) {
          return {
            longitude: props.longitude,
            latitude: props.latitude
          };
        }

        // Fallback: try centroid.lng/lat format (from highest-score endpoint)
        if (props.centroid && props.centroid.lng !== null && props.centroid.lng !== undefined &&
          props.centroid.lat !== null && props.centroid.lat !== undefined &&
          !isNaN(props.centroid.lng) && !isNaN(props.centroid.lat) &&
          isFinite(props.centroid.lng) && isFinite(props.centroid.lat)) {
          return {
            longitude: props.centroid.lng,
            latitude: props.centroid.lat
          };
        }

        // Log issue and return null
        console.warn('Unable to extract valid coordinates from parcel properties:', {
          parcel_id: props.parcel_id,
          longitude: props.longitude,
          latitude: props.latitude,
          centroid: props.centroid
        });

        return {
          longitude: null,
          latitude: null
        };
      };

      // Extract coordinates with fallback
      const { longitude, latitude } = extractCoordinatesFromParcel(parcel);

      // Check if coordinates are valid
      if (longitude === null || latitude === null) {
        console.warn('Invalid parcel coordinates - unable to fly to parcel:', { longitude, latitude, parcel_id: parcel.parcel_id });
        return;
      }

      // First, select the parcel with basic data to fly there immediately
      const basicParcel: EnhancedParcelProperties & { longitude: number; latitude: number } = {
        ...parcel,
        // Use extracted coordinates
        longitude: longitude,
        latitude: latitude,
        // Use actual PLU data if available, otherwise null
        plu_zone_code: parcel.plu_zone_code || null,
        plu_zone_type: parcel.plu_zone_type || getPluZoneTypeFromCode(parcel.plu_zone_code) || null,
        // Infrastructure proximity fields will be null until detailed data is loaded
        nearest_enedis_distance_m: null,
        nearest_enedis_line_type: null,
        nearest_hta_souterrain_distance_m: null,
        nearest_railway_distance_m: null,
        // Map existing fields
        area: parcel.area,
        department_code: parcel.department_code,
        seismic_risk_score: parcel.seismic_risk_score,
        seismic_zone_class: parcel.seismic_zone_class,
        flood_zone_class: parcel.flood_zone_class,
        parcel_id: parcel.parcel_id,
        slope_value: parcel.slope_value
      };

      // Select the parcel immediately to start the fly animation
      selectParcel(basicParcel);

      if (mapInstance) {
        // Use requestAnimationFrame to smooth out the animation
        requestAnimationFrame(() => {
          mapInstance.flyTo({
            center: [longitude, latitude],
            zoom: 16, // Zoom in close to see the parcel
            speed: 2.0,
            curve: 1.4,
            essential: true
          });
        });
      }

      // Fetch detailed parcel data in the background
      try {
        const detailedParcel = await getParcelDetailWithGeorisques(parcel.parcel_id);

        // Only proceed if we got valid detailed parcel data
        if (detailedParcel && detailedParcel.parcel_id) {
          // Validate detailed parcel coordinates
          const detailedLongitude = detailedParcel.longitude;
          const detailedLatitude = detailedParcel.latitude;

        const isValidCoordinate = (coord: any): boolean => {
          return coord !== null &&
            coord !== undefined &&
            !isNaN(coord) &&
            isFinite(coord) &&
            typeof coord === 'number';
        };

        // Update the selected parcel with detailed data
        const enhancedDetailedParcel: EnhancedParcelProperties & { longitude: number; latitude: number } = {
          ...detailedParcel,
          longitude: isValidCoordinate(detailedLongitude) ? detailedLongitude : longitude,
          latitude: isValidCoordinate(detailedLatitude) ? detailedLatitude : latitude,
          // Ensure all required fields are present
          plu_zone_code: detailedParcel.plu_zone_code ?? basicParcel.plu_zone_code,
          plu_zone_type: detailedParcel.plu_zone_type ?? basicParcel.plu_zone_type,
          // Georisques data
          georisques_data: detailedParcel.georisques_data ?? basicParcel.georisques_data,
        };

        // Update the selected parcel with detailed data
          selectParcel(enhancedDetailedParcel);
        }
      } catch (error) {
        console.warn('Failed to fetch detailed parcel data, using basic data:', error);
        // Keep using the basic parcel data if detailed fetch fails
      }
    } catch (error) {
      console.error('Error in handleFlyToParcel:', error);
    }
  }, [mapInstance, selectParcel]);

  // Handle location selection from sidepanel with throttling
  const handleLocationSelect = useCallback((newLocation: [number, number]) => {
    setLocation(newLocation);

    // Fly to location if map is available with throttling
    if (mapInstance) {
      requestAnimationFrame(() => {
        mapInstance.flyTo({
          center: newLocation,
          zoom: 13, // Zoom to level 15 to immediately show parcel tiles
        });
      });
    }
  }, [mapInstance, setLocation]);

  // Removed commune and department handlers

  // Handle search trigger from criteria (for proper parcel loading)
  const handleSearchTrigger = useCallback((location: [number, number], searchRadius: number) => {
    setLocation(location);
    setHasSearched(true);

    // Update radius if different
    if (searchRadius !== radius) {
      // Note: We might need to add a setRadius function to context
      console.log('Search radius:', searchRadius, 'Current radius:', radius);
    }
  }, [setLocation, setHasSearched, radius]);

  // Handle pin location changes with throttling
  const handlePinLocationChange = useCallback((pinCoords: [number, number] | null) => {
    if (pinCoords && pinCoords[0] !== 0 && pinCoords[1] !== 0) {
      // Update the main location to use pin location
      setLocation(pinCoords);

      // Fly to pin location if map is available with throttling
      if (mapInstance) {
        requestAnimationFrame(() => {
          mapInstance.flyTo({
            center: pinCoords,
            zoom: 15,
          });
        });
      }
    }
  }, [mapInstance, setLocation]);

  // Handler functions for components
  const handleEnhancedFilterChange = useCallback((filters: EnhancedFilterProps) => {
    setEnhancedFilters(filters);
  }, [setEnhancedFilters]);

  const handleZoneTypeChange = useCallback((zoneType: string, checked: boolean) => {
    if (checked) {
      setSelectedZoneTypes([...selectedZoneTypes, zoneType]);
    } else {
      setSelectedZoneTypes(selectedZoneTypes.filter((type: string) => type !== zoneType));
    }
  }, [selectedZoneTypes, setSelectedZoneTypes]);

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
  }, [setHasSearched]);

  const handleRadiusChange = useCallback((_: any, newValue: number | number[]) => {
    const radiusValue = Array.isArray(newValue) ? newValue[0] : newValue;
    setRadius(radiusValue);
  }, [setRadius]);

  // Memoize expensive calculations with stable dependencies
  const memoizedHandlers = useMemo(() => ({
    handleMapLoadWithCenterTracking,
    handleFlyToParcel,
    handleLocationSelect,
    handlePinLocationChange,
    handleSearchTrigger
  }), [
    handleMapLoadWithCenterTracking,
    handleFlyToParcel,
    handleLocationSelect,
    handlePinLocationChange,
    handleSearchTrigger
  ]);

  // Memoize MapComponent props to prevent unnecessary re-renders
  const mapComponentProps = useMemo(() => ({
    center: location,
    zoom: mapCenter[0] === 0 && mapCenter[1] === 0 ? 8 : undefined,
    onLoad: memoizedHandlers.handleMapLoadWithCenterTracking,
    selectedZoneTypes,
    enhancedFilters,
    minCandidateScore: 0,
    radius,
    location,
    isPinMode,
    onPinDrop: handlePlacePin,
    pinLocation,
    hasSearched,
    showRulerTool,
    showBufferZone,
    bufferRadius,
    bufferCenter,
    onBufferCenterChange: handleBufferCenterChange,
    isStoryOpen
  }), [
    location,
    mapCenter,
    memoizedHandlers.handleMapLoadWithCenterTracking,
    selectedZoneTypes,
    enhancedFilters,
    radius,
    isPinMode,
    handlePlacePin,
    pinLocation,
    hasSearched,
    showRulerTool,
    showBufferZone,
    bufferRadius,
    bufferCenter,
    handleBufferCenterChange,
    isStoryOpen
  ]);

  return (
    <Box sx={{
      width: '100vw',
      height: '100vh',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      overflow: 'hidden',
      margin: 0,
      padding: 0
    }}>
      {/* Navbar */}
      <Navbar
        searchQuery={searchQuery}
        handleSearch={handleSearch}
        setSearchQuery={setSearchQuery}
        onLocationSelect={memoizedHandlers.handleLocationSelect}
        onSearchTrigger={(loc) => memoizedHandlers.handleSearchTrigger(loc, radius)}
        isStoryOpen={isStoryOpen}
        onToggleStory={() => setIsStoryOpen((prev) => !prev)}
      />

      {/* Map Section - Full-bleed with navbar offset */}
      <Box sx={{
        position: 'absolute',
        top: 64,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100%',
        height: 'calc(100% - 64px)',
        zIndex: 1
      }}>
        <Suspense fallback={
          <Box sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100%',
            bgcolor: '#f8fafc'
          }}>
            <CircularProgress />
          </Box>
        }>
          <MapComponent {...mapComponentProps} />

          {/* Floating Dock Quick Actions Toolbar */}
          <Box sx={{
            position: 'absolute',
            bottom: 28,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'row',
            overflow: 'visible',
            pointerEvents: 'none',
            transition: 'left 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
          }}>
            <Box sx={{ pointerEvents: 'auto' }}>
              <QuickActions
                orientation="horizontal"
                onCenterMap={() => mapInstance?.flyTo({ center: [4.8055, 43.9493], zoom: 12, speed: 1.2 })}
                onResetView={() => mapInstance?.flyTo({ center: [4.8055, 43.9493], zoom: 9, speed: 1.2 })}
                onFullscreen={handleToggleFullscreen}
                onToggleGrid={() => setShowGrid((prev) => !prev)}
                onToggleMeasure={() => {
                  if (isStoryOpen) {
                    setShowStoryMeasure((prev) => !prev);
                  } else {
                    handleRulerToolToggle(!showRulerTool);
                  }
                }}
                onToggleBuffer={() => {
                  if (isStoryOpen) {
                    setShowStoryRing((prev) => !prev);
                  } else {
                    handleBufferZoneToggle(!showBufferZone);
                  }
                }}
                onTogglePinMode={handleTogglePinMode}
                onToggleParcelles={() => window.dispatchEvent(new CustomEvent('caelus:toggle-parcelles'))}
                onToggleRisques={() => window.dispatchEvent(new CustomEvent('caelus:toggle-risques'))}
                isGridActive={showGrid}
                isMeasureActive={isStoryOpen ? showStoryMeasure : showRulerTool}
                isBufferActive={isStoryOpen ? showStoryRing : showBufferZone}
                isPinModeActive={isPinMode}
                isParcellesActive={quickLayersState.parcelles}
                isRisquesActive={quickLayersState.risques}
              />
            </Box>
          </Box>
        </Suspense>
      </Box>

      {/* SidePanel with Hover-Peek & Edge Toggle — hidden during Story Mode */}
      {!isStoryOpen && (
        <SidePanel
          tabValue={tabValue}
          searchQuery={searchQuery}
          radius={radius}
          location={location}
          onSearchClick={() => setIsCriteriasOpen(true)}
          onFlyToParcel={memoizedHandlers.handleFlyToParcel}
          enhancedFilters={enhancedFilters}
          onEnhancedFilterChange={handleEnhancedFilterChange}
          selectedZoneTypes={selectedZoneTypes}
          onZoneTypeChange={handleZoneTypeChange}
          onPinLocationChange={memoizedHandlers.handlePinLocationChange}
          isPinMode={isPinMode}
          pinLocation={pinLocation}
          onTogglePinMode={handleTogglePinMode}
          onRemovePin={handleRemovePin}
          hasSearched={hasSearched}
          isCollapsed={isSidePanelCollapsed}
          onToggleCollapse={() => setIsSidePanelCollapsed((prev) => !prev)}
        />
      )}

      {/* Native MapLibre Dynamic Scale Control */}
      <ScaleControl map={mapInstance} />

      {/* Search Overlay */}
      <Search
        isOpen={isCriteriasOpen}
        onClose={() => setIsCriteriasOpen(false)}
        radius={radius}
        handleSearch={handleSearch}
        handleRadiusChange={handleRadiusChange}
        setSearchQuery={setSearchQuery}
        onLocationSelect={memoizedHandlers.handleLocationSelect}
        onSearchTrigger={memoizedHandlers.handleSearchTrigger}
      />

      {/* ArcGIS StoryMaps-style Guided Visit */}
      <StoryTour
        open={isStoryOpen}
        mapInstance={mapInstance}
        onClose={() => {
          setIsStoryOpen(false);
          setShowStoryRing(false);
          setShowStoryMeasure(false);
          setSneakPeekMode('none');
        }}
        onApplyGrid={setShowGrid}
        onApplyStoryRing={setShowStoryRing}
        onApplyStoryMeasure={setShowStoryMeasure}
        onApplySneakPeek={setSneakPeekMode}
        onOpenCapabilitiesModal={(feature) => setCapabilitiesModal({ open: true, feature })}
        isGridActive={showGrid}
        isStoryRingActive={showStoryRing}
        isStoryMeasureActive={showStoryMeasure}
        sneakPeekMode={sneakPeekMode}
      />

      {/* Full Production Capabilities Preview Modal */}
      <CapabilitiesPreviewModal
        open={capabilitiesModal.open}
        onClose={() => setCapabilitiesModal({ open: false })}
        highlightedFeature={capabilitiesModal.feature}
      />

    </Box>
  );
};

const Dashboard = () => (
  <DashboardContent />
);

export default Dashboard;