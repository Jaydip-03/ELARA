import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { CountryMapData } from "../../data/countries/types";

interface CountryRealMapProps {
  mapData: CountryMapData;
}

export const CountryRealMap: React.FC<CountryRealMapProps> = ({ mapData }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [name: string]: L.Marker }>({});
  const [activeMarkerName, setActiveMarkerName] = useState<string | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Remove previous instance if it exists
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    // Initialize Leaflet map with CartoDB Positron clean light-gray tiles
    const map = L.map(mapContainerRef.current, {
      center: mapData.center,
      zoom: mapData.zoom,
      zoomControl: false, // We use custom styled control
      scrollWheelZoom: false,
      attributionControl: false,
    });

    // OpenStreetMap tiles styled with muted editorial warmth (no API key required)
    L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        maxZoom: 18,
        minZoom: 3,
      }
    ).addTo(map);

    const tilePane = map.getPane("tilePane");
    if (tilePane) {
      tilePane.style.filter = "grayscale(85%) sepia(18%) contrast(94%) brightness(102%)";
    }

    // Custom styled Zoom Control in top-right
    L.control
      .zoom({
        position: "topright",
      })
      .addTo(map);

    // Store markers for interactive fly-to
    markersRef.current = {};

    // Draw a subtle antique-gold dashed expedition route connecting markers
    if (mapData.markers.length > 1) {
      const routeCoords: [number, number][] = mapData.markers.map((m) => [m.lat, m.lng]);
      L.polyline(routeCoords, {
        color: "#C4A47C",
        weight: 2,
        opacity: 0.78,
        dashArray: "6 8",
      }).addTo(map);
    }

    mapData.markers.forEach((marker) => {
      const icon = L.divIcon({
        className: "custom-leaflet-marker",
        html: `
          <div style="display: flex; flex-direction: column; align-items: center; cursor: pointer;">
            <div style="width: 11px; height: 11px; border-radius: 50%; background: #8C4A32; border: 2px solid #FAF8F5; box-shadow: 0 2px 6px rgba(28,27,24,0.4);"></div>
            <div style="background: rgba(250, 248, 245, 0.96); color: #1C1B18; font-size: 10px; font-weight: 600; padding: 2px 6px; border-radius: 2px; border: 1px solid rgba(196,164,124,0.55); margin-top: 4px; white-space: nowrap; box-shadow: 0 2px 5px rgba(0,0,0,0.12); font-family: sans-serif; letter-spacing: 0.04em;">
              ${marker.name}
            </div>
          </div>
        `,
        iconSize: [60, 30],
        iconAnchor: [30, 5],
      });

      const leafletMarker = L.marker([marker.lat, marker.lng], { icon })
        .addTo(map)
        .bindPopup(
          `<div style="font-family: sans-serif; padding: 4px 6px; max-width: 220px;">
            <strong style="font-size: 13px; color: #1C1B18; display: block; margin-bottom: 2px;">${marker.name}</strong>
            ${marker.desc ? `<p style="font-size: 11px; color: #5A554E; margin: 0; line-height: 1.4;">${marker.desc}</p>` : ""}
          </div>`
        );

      leafletMarker.on("click", () => {
        setActiveMarkerName(marker.name);
      });

      markersRef.current[marker.name] = leafletMarker;
    });

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [mapData]);

  // Handle clicking a location pill to fly to it on the map
  const handleLocationClick = (locName: string) => {
    setActiveMarkerName(locName);
    const map = mapInstanceRef.current;
    const marker = markersRef.current[locName];
    if (map && marker) {
      const latLng = marker.getLatLng();
      map.flyTo(latLng, 8, { duration: 1.2 });
      marker.openPopup();
    } else if (map) {
      // Find matching marker by substring
      const matched = mapData.markers.find((m) =>
        locName.toLowerCase().includes(m.name.toLowerCase()) ||
        m.name.toLowerCase().includes(locName.toLowerCase())
      );
      if (matched && markersRef.current[matched.name]) {
        const m = markersRef.current[matched.name];
        map.flyTo(m.getLatLng(), 8, { duration: 1.2 });
        m.openPopup();
      }
    }
  };

  // Reset map to initial country view
  const handleResetView = () => {
    setActiveMarkerName(null);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo(mapData.center, mapData.zoom, { duration: 1.2 });
      mapInstanceRef.current.closePopup();
    }
  };

  return (
    <section id="map" className="py-20 sm:py-24 bg-[#FAF8F5] border-t border-black/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Heading */}
        <div className="mb-10">
          <h2 className="font-serif-editorial text-3xl sm:text-5xl font-normal text-[#1C1B18] tracking-tight">
            What to look out for
          </h2>
        </div>

        {/* 2-Column Layout matching Reference Screenshot */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          
          {/* Left Column: 3 Distinct Highlight Cards with Left Icon Compartment */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-5">
            
            {/* 01. WE LOVE */}
            <div className="bg-white border border-[#C4A47C]/45 hover:border-[#C4A47C] transition-colors rounded-[3px] overflow-hidden flex items-stretch shadow-xs flex-1 min-h-[125px]">
              {/* Left Icon Compartment */}
              <div className="w-14 sm:w-16 flex-shrink-0 flex items-center justify-center border-r border-[#C4A47C]/25 bg-[#FAF8F5]">
                <svg className="w-4 h-4 text-[#8C4A32]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
              </div>
              {/* Right Content Compartment */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-center">
                <span className="text-[11px] font-sans-clean font-bold uppercase tracking-[0.2em] text-[#1C1B18] block mb-1.5">
                  WE LOVE:
                </span>
                <p className="text-xs sm:text-[13px] text-[#4A453F] font-sans-clean leading-relaxed font-light">
                  {mapData.weLove}
                </p>
              </div>
            </div>

            {/* 02. KEY LOCATIONS */}
            <div className="bg-white border border-[#C4A47C]/45 hover:border-[#C4A47C] transition-colors rounded-[3px] overflow-hidden flex items-stretch shadow-xs flex-1 min-h-[125px]">
              {/* Left Icon Compartment */}
              <div className="w-14 sm:w-16 flex-shrink-0 flex items-center justify-center border-r border-[#C4A47C]/25 bg-[#FAF8F5]">
                <svg className="w-4 h-4 text-[#8C4A32]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 9.172l-1.414 4.242-4.242 1.414 1.414-4.242 4.242-1.414z" />
                </svg>
              </div>
              {/* Right Content Compartment */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-center">
                <span className="text-[11px] font-sans-clean font-bold uppercase tracking-[0.2em] text-[#1C1B18] block mb-2">
                  KEY LOCATIONS:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {mapData.keyLocations.map((loc, idx) => {
                    const isSelected = activeMarkerName === loc;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleLocationClick(loc)}
                        className={`text-xs sm:text-[12.5px] font-sans-clean transition-colors px-1.5 py-0.5 rounded-[2px] cursor-pointer ${
                          isSelected
                            ? "bg-[#8C4A32] text-white font-medium shadow-xs"
                            : "text-[#3D3A34] hover:text-[#8C4A32] hover:bg-[#FAF6F0] underline decoration-[#C4A47C]/40 underline-offset-2"
                        }`}
                      >
                        {loc}{idx < mapData.keyLocations.length - 1 ? "," : "."}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 03. KEY EXPERIENCES */}
            <div className="bg-white border border-[#C4A47C]/45 hover:border-[#C4A47C] transition-colors rounded-[3px] overflow-hidden flex items-stretch shadow-xs flex-1 min-h-[125px]">
              {/* Left Icon Compartment */}
              <div className="w-14 sm:w-16 flex-shrink-0 flex items-center justify-center border-r border-[#C4A47C]/25 bg-[#FAF8F5]">
                <svg className="w-4 h-4 text-[#8C4A32]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                </svg>
              </div>
              {/* Right Content Compartment */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-center">
                <span className="text-[11px] font-sans-clean font-bold uppercase tracking-[0.2em] text-[#1C1B18] block mb-1.5">
                  KEY EXPERIENCES:
                </span>
                <p className="text-xs sm:text-[13px] text-[#4A453F] font-sans-clean leading-relaxed font-light">
                  {mapData.keyExperiences}
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Real Interactive Cartographic Map */}
          <div className="lg:col-span-6 bg-white border border-black/10 rounded-[3px] overflow-hidden shadow-xs relative isolate z-10 min-h-[440px] flex flex-col">
            
            {/* Map Container */}
            <div
              ref={mapContainerRef}
              className="w-full h-full min-h-[440px] flex-1 z-10"
              style={{ background: "#F6F4EE" }}
            />

            {/* Floating Recenter / Reset Button in bottom-left of map */}
            <div className="absolute bottom-4 left-4 z-20">
              <button
                onClick={handleResetView}
                className="bg-white/95 hover:bg-white text-[#1C1B18] text-[10px] font-sans-clean uppercase tracking-[0.16em] font-semibold px-3 py-1.5 rounded-[2px] shadow-sm border border-black/10 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span>⟲</span>
                <span>Reset Map View</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
