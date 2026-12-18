import React, { useEffect, memo } from 'react';
import * as maplibregl from 'maplibre-gl';

interface ScaleControlProps {
  map: maplibregl.Map | null;
}

const ScaleControl: React.FC<ScaleControlProps> = ({ map }) => {
  useEffect(() => {
    if (!map) return;

    const scaleControl = new maplibregl.ScaleControl({
      maxWidth: 150,
      unit: 'metric'
    });

    map.addControl(scaleControl, 'top-left');

    return () => {
      try {
        if (map && (scaleControl as any)._map && (map as any)._controlContainer) {
          map.removeControl(scaleControl);
        }
      } catch {
        // Ignore cleanup errors if map already destroyed
      }
    };
  }, [map]);

  return null;
};

export default memo(ScaleControl);
