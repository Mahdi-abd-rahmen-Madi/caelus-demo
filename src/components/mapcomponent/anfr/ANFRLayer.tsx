import maplibregl from 'maplibre-gl';
import React, { memo, useEffect, useRef } from 'react';
import avignonAnfrData from '../../../demo-data/geojson/avignon-anfr.json';

interface ANFRLayerProps {
  map: maplibregl.Map | null;
  visible?: boolean;
}

const BADGE_DEFS: Record<string, { label: string; color: string }> = {
  '5g_3500': { label: '5G+', color: '#7c3aed' },
  '5g': { label: '5G', color: '#2563eb' },
  '4g': { label: '4G', color: '#059669' },
};

const createBadgeIcon = (label: string, color: string) => {
  const pixelRatio = 2;
  const size = 26 * pixelRatio;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const c = size / 2;
  ctx.beginPath();
  ctx.arc(c, c, c - 1, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(c, c, c - 1 - 2.5 * pixelRatio, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();

  const fontSize = (label.length >= 3 ? 8 : 10) * pixelRatio;
  ctx.font = `800 ${fontSize}px Inter, "Segoe UI", Roboto, Arial, sans-serif`;
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, c, c + pixelRatio * 0.5);

  return { data: ctx.getImageData(0, 0, size, size), pixelRatio };
};

export const ANFRLayer: React.FC<ANFRLayerProps> = memo(({
  map,
  visible = false,
}) => {
  const sourceId = 'anfr-stations-source';
  const symbolLayerId = 'anfr-stations-symbol';
  const visibleRef = useRef(visible);
  const popupRef = useRef<maplibregl.Popup | null>(null);
  visibleRef.current = visible;

  useEffect(() => {
    if (!map) return;

    const initializeLayer = () => {
      if (!map || !map.getStyle()) return;

      try {
        for (const [key, def] of Object.entries(BADGE_DEFS)) {
          const iconId = `anfr-badge-${key}`;
          if (!map.hasImage(iconId)) {
            const img = createBadgeIcon(def.label, def.color);
            if (img) {
              map.addImage(iconId, img.data as any, { pixelRatio: img.pixelRatio });
            }
          }
        }

        if (!map.getSource(sourceId)) {
          map.addSource(sourceId, {
            type: 'geojson',
            data: avignonAnfrData as any,
          });
        }

        if (!map.getLayer(symbolLayerId)) {
          map.addLayer({
            id: symbolLayerId,
            type: 'symbol',
            source: sourceId,
            layout: {
              visibility: visibleRef.current ? 'visible' : 'none',
              'icon-image': [
                'match',
                ['get', 'badge'],
                '5g_3500', 'anfr-badge-5g_3500',
                '5g', 'anfr-badge-5g',
                '4g', 'anfr-badge-4g',
                'anfr-badge-4g',
              ],
              'icon-size': [
                'interpolate',
                ['linear'],
                ['zoom'],
                10, 0.72,
                13, 0.95,
                16, 1.15,
              ],
              'icon-allow-overlap': true,
              'icon-ignore-placement': false,
              'symbol-sort-key': [
                'match',
                ['get', 'badge'],
                '5g_3500', 1,
                '5g', 2,
                '4g', 3,
                4,
              ],
            },
          });
        }
      } catch {
        // Ignore during style transition
      }
    };

    const handleClick = (e: maplibregl.MapLayerMouseEvent) => {
      const feature = e.features?.[0];
      if (!feature || !feature.properties) return;
      const p = feature.properties as Record<string, any>;
      const coords = (feature.geometry as any).coordinates as [number, number];
      const badgeDef = BADGE_DEFS[p.badge] || BADGE_DEFS['4g'];

      if (popupRef.current) popupRef.current.remove();

      const html = `
        <div style="font-family:Inter,system-ui,sans-serif;min-width:210px;max-width:260px;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
            <span style="display:inline-flex;align-items:center;justify-content:center;padding:2px 8px;border-radius:999px;background:${badgeDef.color};color:#fff;font-size:11px;font-weight:800;">${badgeDef.label}</span>
            <span style="font-weight:700;font-size:12.5px;color:#0f172a;">Station ANFR #${p.sup_id || ''}</span>
          </div>
          ${p.operators ? `<div style="font-size:11.5px;font-weight:600;color:#334155;margin-bottom:4px;">${p.operators}</div>` : ''}
          ${p.systems ? `<div style="font-size:11px;color:#475569;margin-bottom:4px;"><strong>Bandes:</strong> ${p.systems}</div>` : ''}
          ${p.height ? `<div style="font-size:11px;color:#64748b;margin-bottom:2px;"><strong>Hauteur pylône:</strong> ${p.height} m</div>` : ''}
          ${p.address ? `<div style="font-size:10.5px;color:#64748b;">${p.address}</div>` : ''}
          <div style="margin-top:6px;padding-top:5px;border-top:1px solid #e2e8f0;font-size:10px;color:#94a3b8;">Source: ANFR Open Data (Officiel)</div>
        </div>
      `;

      popupRef.current = new maplibregl.Popup({ closeButton: true, maxWidth: '280px', offset: 14 })
        .setLngLat(coords)
        .setHTML(html)
        .addTo(map);
    };

    const handleMouseEnter = () => {
      map.getCanvas().style.cursor = 'pointer';
    };
    const handleMouseLeave = () => {
      map.getCanvas().style.cursor = '';
    };

    initializeLayer();
    map.on('styledata', initializeLayer);
    map.on('click', symbolLayerId, handleClick);
    map.on('mouseenter', symbolLayerId, handleMouseEnter);
    map.on('mouseleave', symbolLayerId, handleMouseLeave);

    return () => {
      map.off('styledata', initializeLayer);
      map.off('click', symbolLayerId, handleClick);
      map.off('mouseenter', symbolLayerId, handleMouseEnter);
      map.off('mouseleave', symbolLayerId, handleMouseLeave);
      if (popupRef.current) {
        popupRef.current.remove();
        popupRef.current = null;
      }
    };
  }, [map]);

  useEffect(() => {
    if (!map) return;
    try {
      if (map.getLayer(symbolLayerId)) {
        map.setLayoutProperty(symbolLayerId, 'visibility', visible ? 'visible' : 'none');
      }
    } catch {
      // Ignore during style transition
    }
  }, [map, visible]);

  return null;
});

export default ANFRLayer;
