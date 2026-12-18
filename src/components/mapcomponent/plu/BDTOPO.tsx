import React from 'react';
import type { IGNLayerConfig, IGNVectorTileConfig } from '../../../utils/ignVectorTileLayer';
import IGNVectorTileLayer from '../../../utils/ignVectorTileLayer';
import type { BDTOPOFeature, BDTOPOLayerType, BDTOPOProps } from './types';

// Real IGN BD TOPO building height expression (hauteur in meters, fallback 5m)
const REAL_HEIGHT_EXPRESSION: any = [
  'coalesce',
  ['to-number', ['get', 'hauteur']],
  ['to-number', ['get', 'HAUTEUR']],
  ['to-number', ['get', 'height']],
  5
];

// Height-based architectural 3D shading
const BUILDING_3D_PAINT: Record<string, any> = {
  'fill-extrusion-color': [
    'interpolate',
    ['linear'],
    REAL_HEIGHT_EXPRESSION,
    0, '#f1f5f9',
    6, '#cbd5e1',
    12, '#93c5fd',
    20, '#6366f1',
    35, '#4338ca'
  ],
  'fill-extrusion-height': REAL_HEIGHT_EXPRESSION,
  'fill-extrusion-base': 0,
  'fill-extrusion-vertical-gradient': true,
};

const BDTOPO: React.FC<BDTOPOProps> = ({
  map,
  visible = false,
  opacity = 0.9,
  minZoom = 12,
  maxZoom = 20,
  bdtopoLayers,
  onLoadError,
  onFeatureClick
}) => {
  const config: IGNVectorTileConfig = {
    serviceType: 'bdtopo',
    sourceId: 'bdtopo-source',
    minZoom: 0,
    maxZoom: 20,
    attribution: '© IGN'
  };

  // 3D extruded BD TOPO building layers using real IGN hauteur attribute
  const layers: IGNLayerConfig[] = [
    {
      id: 'batiment',
      type: 'fill-extrusion',
      sourceLayer: 'batiment',
      paint: BUILDING_3D_PAINT
    },
    {
      id: 'building',
      type: 'fill-extrusion',
      sourceLayer: 'building',
      paint: BUILDING_3D_PAINT
    },
    {
      id: 'buildings',
      type: 'fill-extrusion',
      sourceLayer: 'buildings',
      paint: BUILDING_3D_PAINT
    },
    {
      id: 'bati',
      type: 'fill-extrusion',
      sourceLayer: 'bati',
      paint: BUILDING_3D_PAINT
    },
    {
      id: 'BATIMENT',
      type: 'fill-extrusion',
      sourceLayer: 'BATIMENT',
      paint: BUILDING_3D_PAINT
    }
  ];

  const layerVisibility = {
    'batiment': bdtopoLayers?.buildings || false,
    'building': bdtopoLayers?.buildings || false,
    'buildings': bdtopoLayers?.buildings || false,
    'bati': bdtopoLayers?.buildings || false,
    'BATIMENT': bdtopoLayers?.buildings || false
  };

  const handleFeatureClick = (feature: any) => {
    if (onFeatureClick) {
      const bdtopoFeature = feature as BDTOPOFeature;
      const layerType: BDTOPOLayerType = 'buildings';
      onFeatureClick(bdtopoFeature, layerType);
    }
  };

  const handleLoadError = (_layerId: string, error: string) => {
    if (onLoadError) {
      const layerType: BDTOPOLayerType = 'buildings';
      onLoadError(layerType, error);
    }
  };

  return (
    <IGNVectorTileLayer
      map={map}
      visible={visible}
      opacity={Math.min(0.92, Math.max(0.75, opacity))}
      minZoom={minZoom}
      maxZoom={maxZoom}
      config={config}
      layers={layers}
      layerVisibility={layerVisibility}
      onFeatureClick={handleFeatureClick}
      onLoadError={handleLoadError}
    />
  );
};

export default BDTOPO;
