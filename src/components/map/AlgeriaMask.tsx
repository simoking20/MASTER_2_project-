import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';

// Fetch Algeria GeoJSON and create a mask
export default function AlgeriaMask() {
  const map = useMap();

  useEffect(() => {
    let maskLayer: L.GeoJSON;

    fetch('https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson')
      .then(res => res.json())
      .then(data => {
        // Find Algeria in the GeoJSON
        const algeria = data.features.find(
          (f: any) => f.properties.ISO_A3 === 'DZA'
        );

        if (!algeria) return;

        // World bounding box polygon
        const world = {
          type: 'Polygon' as const,
          coordinates: [[
            [-180, -90], [180, -90],
            [180, 90],  [-180, 90],
            [-180, -90]
          ]]
        };

        // Mask = world with Algeria hole punched out
        const mask = {
          type: 'Feature' as const,
          properties: {},
          geometry: {
            type: 'Polygon' as const,
            coordinates: [
              world.coordinates[0],                        // outer ring (world)
              ...algeria.geometry.coordinates[0]           // inner ring (Algeria hole)
            ]
          }
        };

        maskLayer = L.geoJSON(mask as any, {
          style: {
            color: '#fff',        // border color
            fillColor: '#94a3b8', // mask color (matches your bg)
            fillOpacity: 0.85,
            weight: 2,
          }
        }).addTo(map);
      });

    return () => {
      if (maskLayer) map.removeLayer(maskLayer);
    };
  }, [map]);

  return null;
}