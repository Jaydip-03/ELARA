import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { DestinationMapMarker } from "../../data/destinations/destinationTypes";

interface DestinationMicroMapProps {
  center: [number, number];
  zoom: number;
  markers: DestinationMapMarker[];
  destinationName: string;
}

export const DestinationMicroMap: React.FC<DestinationMicroMapProps> = ({
  center,
  zoom,
  markers,
  destinationName,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerInstancesRef = useRef<{ [id: string]: L.Marker }>({});
  const [activeMarkerId, setActiveMarkerId] = useState<string | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Clean up previous instance
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const map = L.map(mapContainerRef.current, {
      center: center,
      zoom: zoom,
      zoomControl: false,
      scrollWheelZoom: false,
      attributionControl: false,
    });

    // OpenStreetMap tiles styled with muted editorial warmth (no API key required)
    L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        maxZoom: 18,
        minZoom: 4,
      }
    ).addTo(map);

    const tilePane = map.getPane("tilePane");
    if (tilePane) {
      tilePane.style.filter = "grayscale(85%) sepia(18%) contrast(94%) brightness(102%)";
    }

    // Zoom control in top-right
    L.control
      .zoom({
        position: "topright",
      })
      .addTo(map);

    markerInstancesRef.current = {};

    markers.forEach((marker) => {
      // Color coded pin based on category
      const color =
        marker.category === "sanctuary"
          ? "#C4A47C"
          : marker.category === "viewpoint"
          ? "#2D7A82"
          : marker.category === "experience"
          ? "#9A4B36"
          : "#E06D44";

      const icon = L.divIcon({
        className: "custom-micro-marker",
        html: `
          <div style="display: flex; flex-direction: column; align-items: center; cursor: pointer;">
            <div style="width: 12px; height: 12px; border-radius: 50%; background: ${color}; border: 2px solid #FFFFFF; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></div>
            <div style="background: rgba(255, 255, 255, 0.95); color: #1C1B18; font-size: 10px; font-weight: 600; padding: 2px 6px; border-radius: 2px; border: 1px solid rgba(0,0,0,0.12); margin-top: 3px; white-space: nowrap; box-shadow: 0 1px 3px rgba(0,0,0,0.15); font-family: sans-serif;">
              ${marker.name}
            </div>
          </div>
        `,
        iconSize: [80, 35],
        iconAnchor: [40, 6],
      });

      const leafletMarker = L.marker([marker.lat, marker.lng], { icon })
        .addTo(map)
        .bindPopup(
          `<div style="font-family: sans-serif; padding: 4px 6px; max-width: 220px;">
            <span style="font-size: 9px; text-transform: uppercase; letter-spacing: 0.15em; color: ${color}; font-weight: 700; display: block; margin-bottom: 2px;">
              ${marker.category}
            </span>
            <strong style="font-size: 13px; color: #1C1B18; display: block; margin-bottom: 3px;">${marker.name}</strong>
            <p style="font-size: 11px; color: #5A554E; margin: 0; line-height: 1.4;">${marker.snippet}</p>
          </div>`
        );

      leafletMarker.on("click", () => {
        setActiveMarkerId(marker.id);
      });

      markerInstancesRef.current[marker.id] = leafletMarker;
    });

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [center, zoom, markers]);

  const handleMarkerSelect = (marker: DestinationMapMarker) => {
    setActiveMarkerId(marker.id);
    const map = mapInstanceRef.current;
    const instance = markerInstancesRef.current[marker.id];
    if (map && instance) {
      map.flyTo([marker.lat, marker.lng], Math.max(zoom, 10), { duration: 1.2 });
      instance.openPopup();
    }
  };

  const handleResetMap = () => {
    setActiveMarkerId(null);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo(center, zoom, { duration: 1.2 });
      mapInstanceRef.current.closePopup();
    }
  };

  return (
    <div className="bg-white border border-black/10 rounded-[3px] overflow-hidden shadow-xs relative flex flex-col">
      {/* Top Header Bar */}
      <div className="p-4 sm:p-5 bg-[#FAF8F5] border-b border-black/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#E06D44]" />
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] font-semibold text-[#1C1B18]">
            Interactive Regional Atlas · {destinationName}
          </span>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 text-[10px] font-sans-clean">
          <span className="flex items-center gap-1.5 text-[#5A554E]">
            <span className="w-2 h-2 rounded-full bg-[#E06D44]" /> Monuments
          </span>
          <span className="flex items-center gap-1.5 text-[#5A554E]">
            <span className="w-2 h-2 rounded-full bg-[#C4A47C]" /> Sanctuaries
          </span>
          <span className="flex items-center gap-1.5 text-[#5A554E]">
            <span className="w-2 h-2 rounded-full bg-[#2D7A82]" /> Viewpoints
          </span>
        </div>
      </div>

      {/* Main Map Canvas */}
      <div className="relative isolate z-10 min-h-[440px] sm:min-h-[500px]">
        <div
          ref={mapContainerRef}
          className="w-full h-full min-h-[440px] sm:min-h-[500px]"
          style={{ background: "#F5F3ED" }}
        />

        {/* Floating Quick Filter List on Bottom Left */}
        <div className="absolute bottom-4 left-4 z-20 flex flex-wrap items-center gap-2 max-w-[85%]">
          <button
            type="button"
            onClick={handleResetMap}
            className="bg-[#1C1B18] text-white text-[10px] font-sans-clean uppercase tracking-[0.16em] font-semibold px-3 py-1.5 rounded-[2px] shadow-sm hover:bg-[#E06D44] transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <span>⟲</span>
            <span>Reset View</span>
          </button>

          {markers.map((marker) => (
            <button
              key={marker.id}
              type="button"
              onClick={() => handleMarkerSelect(marker)}
              className={`text-[10px] font-sans-clean px-2.5 py-1.5 rounded-[2px] shadow-xs transition-colors cursor-pointer border ${
                activeMarkerId === marker.id
                  ? "bg-[#E06D44] text-white border-[#E06D44] font-medium"
                  : "bg-white/95 text-[#1C1B18] border-black/10 hover:bg-white hover:border-black/30"
              }`}
            >
              {marker.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
