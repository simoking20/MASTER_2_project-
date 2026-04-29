"use client";

import "leaflet/dist/leaflet.css";
import * as RL from "react-leaflet";
import type { GeoJsonObject } from "geojson";

//  SAFE CASTS 
const MapContainer = RL.MapContainer as any;
const TileLayer = RL.TileLayer as any;
const GeoJSON = RL.GeoJSON as any;
const CircleMarker = RL.CircleMarker as any;
const Tooltip = RL.Tooltip as any;

//  import your geojson
import algeriaGeoJson from "./dz.json";

const geoData = algeriaGeoJson as GeoJsonObject;

const wilayas = [
  { name: "Algiers", accidents: 1234, lat: 36.75, lng: 3.06 },
  { name: "Oran", accidents: 987, lat: 35.69, lng: -0.64 },
  { name: "Constantine", accidents: 856, lat: 36.36, lng: 6.61 },
  { name: "Annaba", accidents: 654, lat: 36.9, lng: 7.76 },
  { name: "Blida", accidents: 743, lat: 36.47, lng: 2.83 },
  { name: "Batna", accidents: 612, lat: 35.55, lng: 6.17 },
  { name: "Sétif", accidents: 698, lat: 36.19, lng: 5.41 },
  { name: "Tlemcen", accidents: 534, lat: 34.88, lng: -1.32 },
  { name: "Béjaïa", accidents: 589, lat: 36.75, lng: 5.07 },
  { name: "Tizi Ouzou", accidents: 623, lat: 36.71, lng: 4.05 },
];

export default function AlgeriaMap() {
  const maxAccidents = Math.max(...wilayas.map((w) => w.accidents));

  const getMarkerSize = (accidents: number) => {
    const ratio = accidents / maxAccidents;
    return 6 + ratio * 20;
  };

  const getMarkerColor = (accidents: number) => {
    if (accidents > 900) return "#dc2626";
    if (accidents > 700) return "#f59e0b";
    if (accidents > 500) return "#059669";
    return "#64748b";
  };

  return (
    <div className="w-full h-[500px]">
      <MapContainer
        center={[28, 2]}
        zoom={5}
        className="w-full h-full"
      >
        {/* BASE MAP */}
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {/* ALGERIA GEOJSON */}
        <GeoJSON
          data={geoData}
          style={() => ({
            color: "#059669",
            weight: 2,
            fillOpacity: 0.05,
          })}
        />

        {/* MARKERS */}
        {wilayas.map((w) => (
          <CircleMarker
            key={w.name}
            center={[w.lat, w.lng]}
            radius={getMarkerSize(w.accidents)}
            pathOptions={{
              color: getMarkerColor(w.accidents),
              fillColor: getMarkerColor(w.accidents),
              fillOpacity: 0.6,
            }}
          >
            <Tooltip>
              <strong>{w.name}</strong>
              <br />
              {w.accidents} accidents
            </Tooltip>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}