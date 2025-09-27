"use client";

import React, { useEffect, useRef } from 'react';

import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { seaRoutes, ports, biodiversityHotspots } from '@/lib/maritimeData';

interface MapComponentProps {
  layer?: string;
  selectedId?: string | null;
  onFeatureSelect?: (feature: any) => void;
  heatmapPoints?: { lat: number; lng: number; intensity: number }[];
}


const layerConfig: Record<string, {
  id: string;
  paint: any;
  type: string;
  getData: (selectedId?: string | null) => any;
}> = {
  biodiversity: {
    id: 'biodiversity',
    paint: {
      'circle-radius': 7,
      'circle-color': '#0074D9',
      'circle-stroke-width': 1.2,
      'circle-stroke-color': '#fff',
    },
    type: 'circle',
    getData: (selectedId) => ({
      type: 'FeatureCollection',
  features: selectedId ? biodiversityHotspots.filter((h: any) => h.id === selectedId).map((h: any) => ({
        type: 'Feature',
        geometry: { type: 'Point', coordinates: h.coordinates },
        properties: { ...h },
      })) : [],
    }),
  },
  searoutes: {
    id: 'seaRoutes',
    paint: {
      'line-width': 1.2,
      'line-color': '#2563eb', // Tailwind blue-600
      'line-opacity': 0.85,
      'line-dasharray': [2, 2],
    },
    type: 'line',
    getData: (selectedId) => ({
      type: 'FeatureCollection',
  features: selectedId ? seaRoutes.filter((r: any) => r.id === selectedId).map((r: any) => ({
        type: 'Feature',
        geometry: r.geojson,
        properties: { ...r },
      })) : [],
    }),
  },
  ports: {
    id: 'ports',
    paint: {
      'circle-radius': 8,
      'circle-color': '#00b894',
      'circle-stroke-width': 1.2,
      'circle-stroke-color': '#fff',
    },
    type: 'circle',
    getData: (selectedId) => ({
      type: 'FeatureCollection',
  features: selectedId ? ports.filter((p: any) => p.id === selectedId).map((p: any) => ({
        type: 'Feature',
        geometry: { type: 'Point', coordinates: p.coordinates },
        properties: { ...p },
      })) : [],
    }),
  },
};


const MapComponent: React.FC<MapComponentProps> = ({ layer = "oceanographics", selectedId, onFeatureSelect, heatmapPoints }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const clickHandlerRef = useRef<any>(null);


  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }
    const map = new maplibregl.Map({
      container: mapContainerRef.current!,
      style: 'https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json',
      center: [78.9629, 20.5937],
      zoom: 4,
    });
    mapRef.current = map;

    // If heatmapPoints are provided, render a heatmap layer
    if (Array.isArray(heatmapPoints) && heatmapPoints.length > 0) {
      const heatmapGeojson = {
        type: 'FeatureCollection' as const,
        features: heatmapPoints.map((pt: { lat: number; lng: number; intensity: number }) => ({
          type: "Feature" as const,
          geometry: { type: "Point" as const, coordinates: [pt.lng, pt.lat] },
          properties: { intensity: pt.intensity },
        })),
      };
      map.on('load', () => {
        map.addSource('biodiversity-heatmap', {
          type: 'geojson',
          data: heatmapGeojson,
        });
        map.addLayer({
          id: 'biodiversity-heatmap-layer',
          type: 'heatmap',
          source: 'biodiversity-heatmap',
          paint: {
            'heatmap-weight': ['get', 'intensity'],
            'heatmap-intensity': 1.5,
            'heatmap-radius': 30,
            'heatmap-color': [
              'interpolate', ['linear'], ['heatmap-density'],
              0, 'rgba(255,255,255,0)',
              0.2, 'rgba(255,200,0,0.6)',
              0.4, 'rgba(255,100,0,0.8)',
              0.6, 'rgba(255,0,0,1)',
              1, 'rgba(255,0,0,1)'
            ],
            'heatmap-opacity': 0.7,
          },
        });
      });
      return () => {
        map.remove();
        mapRef.current = null;
      };
    }

    // Default: render regular layer
    const config = layerConfig[layer as keyof typeof layerConfig];
    const data = config.getData(selectedId);
    map.on('load', () => {
      map.addSource(config.id, {
        type: 'geojson',
        data: data,
      });
      if (config.type === 'circle') {
        map.addLayer({
          id: config.id + 'Layer',
          type: 'circle',
          source: config.id,
          paint: config.paint,
        } as maplibregl.CircleLayerSpecification, undefined);
      } else if (config.type === 'line') {
        map.addLayer({
          id: config.id + 'Layer',
          type: 'line',
          source: config.id,
          paint: config.paint,
        } as maplibregl.LineLayerSpecification, undefined);
      }

      // Remove previous click handler
      if (clickHandlerRef.current) {
        map.off('click', clickHandlerRef.current);
      }

      // Add click handler for features
      clickHandlerRef.current = (e: any) => {
        const features = map.queryRenderedFeatures(e.point, { layers: [config.id + 'Layer'] });
        if (features.length && onFeatureSelect) {
          onFeatureSelect(features[0].properties);
        }
      };
      map.on('click', clickHandlerRef.current);
    });

    return () => {
      if (mapRef.current && clickHandlerRef.current) {
        mapRef.current.off('click', clickHandlerRef.current);
      }
      map.remove();
      mapRef.current = null;
    };
  }, [layer, selectedId, onFeatureSelect, heatmapPoints]);

  return (
    <div
      ref={mapContainerRef}
      style={{ width: '100%', height: '400px', borderRadius: '0.75rem', overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.08)' }}
      className="w-full h-[400px] md:h-[500px]"
    />
  );
};

export default MapComponent;