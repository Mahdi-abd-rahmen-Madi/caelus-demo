import maplibregl from 'maplibre-gl';
import React, { memo, useEffect, useMemo, useRef } from 'react';
import rawAvignonRte from '../../../demo-data/geojson/avignon-rte.json';

export type RTEFeature = {
  type: 'Feature';
  geometry: {
    type: 'LineString' | 'MultiLineString';
    coordinates: any;
  };
  properties: {
    line_type: string;
    tension: string;
    etat: string;
    code_ligne: string;
  };
};

export type RTEProps = {
  map: maplibregl.Map | null;
  visible: boolean;
  layers: {
    aerien: boolean;
    souterrain: boolean;
    voltageRange: [number, number];
  };
  tensionMode?: boolean;
  opacity?: number;
  onLoadingChange?: (layer: string, loading: boolean) => void;
  onLoadError?: (error: string) => void;
  onFeatureClick?: (feature: RTEFeature, layerType: string) => void;
};

const TENSION_COLOR_EXPRESSION: any = [
  'match',
  ['get', 'tension'],
  '400kV', '#3b82f6',
  '225kV', '#a855f7',
  '150kV', '#ec4899',
  '90kV', '#ef4444',
  '63kV', '#f97316',
  '45kV', '#fbbf24',
  '#06b6d4',
];

const RTE: React.FC<RTEProps> = memo(({
  map,
  visible,
  layers,
  tensionMode = false,
  opacity = 0.85,
  onLoadingChange,
  onFeatureClick,
}) => {
  const sourceId = 'rte-source';
  const aerienLayerId = 'rte-aerien';
  const souterrainLayerId = 'rte-souterrain';
  const initializedRef = useRef(false);

  // Parse embedded Avignon RTE GeoJSON once (geometry fields are stored as JSON strings)
  const rteGeoJson = useMemo(() => {
    const features = ((rawAvignonRte as any).features || [])
      .map((f: any) => {
        try {
          const geometry = typeof f.geometry === 'string' ? JSON.parse(f.geometry) : f.geometry;
          if (!geometry || !geometry.type || !geometry.coordinates) return null;
          return {
            type: 'Feature' as const,
            geometry,
            properties: f.properties || {},
          };
        } catch {
          return null;
        }
      })
      .filter(Boolean);

    return {
      type: 'FeatureCollection' as const,
      features,
    };
  }, []);

  useEffect(() => {
    if (!map) return;

    function initializeSource() {
      if (!map || !map.isStyleLoaded()) return;

      onLoadingChange?.('rte', true);

      try {
        if (map.getLayer(aerienLayerId)) map.removeLayer(aerienLayerId);
        if (map.getLayer(souterrainLayerId)) map.removeLayer(souterrainLayerId);
        if (map.getSource(sourceId)) map.removeSource(sourceId);

        map.addSource(sourceId, {
          type: 'geojson',
          data: rteGeoJson as any,
        });

        const showAerien = visible && (tensionMode || layers.aerien);
        const showSouterrain = visible && (tensionMode || layers.souterrain);

        map.addLayer({
          id: aerienLayerId,
          type: 'line',
          source: sourceId,
          filter: ['!=', ['get', 'line_type'], 'souterrain'],
          layout: {
            visibility: showAerien ? 'visible' : 'none',
            'line-join': 'round',
            'line-cap': 'round',
          },
          paint: {
            'line-color': TENSION_COLOR_EXPRESSION,
            'line-width': ['interpolate', ['linear'], ['zoom'], 8, 2, 14, 4],
            'line-opacity': opacity,
          },
        });

        map.addLayer({
          id: souterrainLayerId,
          type: 'line',
          source: sourceId,
          filter: ['==', ['get', 'line_type'], 'souterrain'],
          layout: {
            visibility: showSouterrain ? 'visible' : 'none',
            'line-join': 'round',
            'line-cap': 'round',
          },
          paint: {
            'line-color': TENSION_COLOR_EXPRESSION,
            'line-width': ['interpolate', ['linear'], ['zoom'], 8, 2, 14, 3.5],
            'line-dasharray': [2, 1.5],
            'line-opacity': opacity,
          },
        });

        initializedRef.current = true;
      } finally {
        onLoadingChange?.('rte', false);
      }
    }

    if (map.isStyleLoaded()) {
      initializeSource();
    } else {
      map.once('styledata', initializeSource);
    }

    const handleStyleData = () => {
      if (map.isStyleLoaded() && !map.getSource(sourceId)) {
        initializeSource();
      }
    };
    map.on('styledata', handleStyleData);

    const handleClick = (e: maplibregl.MapLayerMouseEvent) => {
      const feature = e.features?.[0];
      if (feature && onFeatureClick) {
        onFeatureClick(feature as unknown as RTEFeature, feature.properties?.line_type || 'rte');
      }
    };
    map.on('click', aerienLayerId, handleClick);
    map.on('click', souterrainLayerId, handleClick);

    return () => {
      map.off('styledata', handleStyleData);
      map.off('click', aerienLayerId, handleClick);
      map.off('click', souterrainLayerId, handleClick);
    };
  }, [map, rteGeoJson]);

  // Sync visibility and opacity when props change
  useEffect(() => {
    if (!map || !initializedRef.current) return;
    const showAerien = visible && (tensionMode || layers.aerien);
    const showSouterrain = visible && (tensionMode || layers.souterrain);

    try {
      if (map.getLayer(aerienLayerId)) {
        map.setLayoutProperty(aerienLayerId, 'visibility', showAerien ? 'visible' : 'none');
        map.setPaintProperty(aerienLayerId, 'line-opacity', opacity);
      }
      if (map.getLayer(souterrainLayerId)) {
        map.setLayoutProperty(souterrainLayerId, 'visibility', showSouterrain ? 'visible' : 'none');
        map.setPaintProperty(souterrainLayerId, 'line-opacity', opacity);
      }
    } catch {
      // Ignore during style transitions
    }
  }, [map, visible, tensionMode, layers.aerien, layers.souterrain, opacity]);

  return null;
});

export default RTE;
