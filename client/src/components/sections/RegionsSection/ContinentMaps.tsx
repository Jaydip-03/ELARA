// @ts-nocheck
import React, { useMemo } from "react";
import { feature } from "topojson-client";
import { geoMercator, geoPath } from "d3-geo";
import worldData from "world-atlas/countries-110m.json";

// Pre-process all country features once at module level
const ALL_COUNTRIES = feature(worldData, worldData.objects.countries).features;

// ── ISO numeric IDs by continent / basin ─────────────────────────
const AFRICA_IDS = new Set([
  12, 24, 72, 108, 120, 132, 140, 148, 174, 175, 178, 180, 204, 226, 231, 232,
  262, 266, 270, 288, 324, 384, 404, 426, 430, 434, 450, 454, 466, 478, 480,
  504, 508, 516, 562, 566, 624, 646, 678, 686, 690, 694, 706, 710, 716, 728,
  729, 732, 748, 768, 788, 800, 818, 834, 854, 894,
]);

const ASIA_IDS = new Set([
  4, 31, 48, 50, 51, 64, 96, 104, 116, 144, 156, 196, 268, 275, 356, 360, 364,
  368, 376, 392, 398, 400, 408, 410, 414, 417, 418, 422, 458, 462, 496, 512,
  524, 586, 608, 626, 634, 682, 702, 704, 760, 762, 764, 784, 792, 795, 860, 887,
]);

const EUROPE_IDS = new Set([
  8, 20, 40, 56, 70, 100, 112, 191, 203, 208, 233, 246, 250, 276, 300, 336,
  348, 352, 372, 380, 383, 428, 438, 440, 442, 470, 492, 498, 499, 528, 578,
  616, 620, 642, 643, 674, 688, 703, 705, 724, 752, 756, 804, 807, 826,
]);

const AMERICAS_IDS = new Set([
  28, 32, 44, 52, 60, 68, 76, 84, 124, 136, 152, 170, 188, 192, 214, 218, 222,
  238, 254, 304, 308, 312, 320, 328, 332, 340, 388, 474, 484, 558, 591, 598,
  600, 604, 630, 636, 659, 662, 740, 780, 796, 840, 850, 858, 862,
]);

const MIDDLE_EAST_IDS = new Set([
  12, 48, 262, 275, 364, 368, 376, 400, 414, 422, 434, 504, 512, 634, 682,
  729, 732, 760, 784, 788, 818, 887,
]);

const INDIAN_OCEAN_IDS = new Set([
  // Island territories and island nations in the Indian Ocean basin.
  // Zanzibar remains a selectable pin, but Natural Earth maps it as part of Tanzania.
  86, 144, 174, 450, 462, 480, 638, 690,
]);

// ── Thumbnail Continent Map (used in RegionsSection continent cards) ──────────
interface MapProps {
  filterIds: Set<number>;
  center: [number, number];
  scale: number;
  width: number;
  height: number;
  highlightIds?: Set<number>;
}

const ContinentMap: React.FC<MapProps> = ({
  filterIds,
  center,
  scale,
  width,
  height,
  highlightIds,
}) => {
  const paths = useMemo(() => {
    const projection = geoMercator()
      .center(center)
      .scale(scale)
      .translate([width / 2, height / 2]);

    const pathGen = geoPath().projection(projection);

    return ALL_COUNTRIES.filter((f) => filterIds.has(Number(f.id))).map((f) => ({
      id: Number(f.id),
      d: pathGen(f) || "",
      highlighted: highlightIds ? highlightIds.has(Number(f.id)) : false,
    }));
  }, [filterIds, center, scale, width, height, highlightIds]);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-[150px] h-[150px] sm:w-[175px] sm:h-[175px]"
      fill="none"
      aria-hidden="true"
    >
      {paths.map((p) => (
        <path
          key={p.id}
          d={p.d}
          fill={p.highlighted ? "rgba(196,164,124,0.32)" : "rgba(255,255,255,0.16)"}
          stroke={p.highlighted ? "rgba(244,215,165,0.85)" : "rgba(255,255,255,0.52)"}
          strokeWidth={p.highlighted ? 1.1 : 0.75}
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
};

export const AfricaContinent: React.FC = () => (
  <ContinentMap
    filterIds={AFRICA_IDS}
    center={[20, 2]}
    scale={125}
    width={175}
    height={195}
  />
);

export const AsiaContinent: React.FC = () => (
  <ContinentMap
    filterIds={ASIA_IDS}
    center={[96, 30]}
    scale={135}
    width={210}
    height={170}
    highlightIds={new Set([356])}
  />
);

export const EuropeContinent: React.FC = () => (
  <ContinentMap
    filterIds={EUROPE_IDS}
    center={[14, 52]}
    scale={250}
    width={195}
    height={180}
  />
);

export const AmericasContinent: React.FC = () => (
  <ContinentMap
    filterIds={AMERICAS_IDS}
    center={[-78, 8]}
    scale={85}
    width={165}
    height={225}
  />
);

export const MiddleEastContinent: React.FC = () => (
  <ContinentMap
    filterIds={MIDDLE_EAST_IDS}
    center={[28, 27]}
    scale={175}
    width={200}
    height={165}
  />
);

export const IndianOceanContinent: React.FC = () => (
  <ContinentMap
    filterIds={INDIAN_OCEAN_IDS}
    center={[74, -8]}
    scale={135}
    width={205}
    height={175}
    highlightIds={new Set([144, 174, 450, 462, 480, 638, 690])}
  />
);

// ── Interactive Continent Atlas Map (used on /continent/:continentId) ─────────
export interface AtlasCountryPin {
  id: string;
  name: string;
  isoId: number;
  coords: [number, number]; // [lng, lat]
  isComplete?: boolean;
  labelPos?: "right" | "left" | "top" | "bottom";
}

interface ContinentAtlasConfig {
  filterIds: Set<number>;
  center: [number, number];
  scale: number;
  width: number;
  height: number;
  pins: AtlasCountryPin[];
}

const ATLAS_CONFIGS: Record<string, ContinentAtlasConfig> = {
  africa: {
    filterIds: AFRICA_IDS,
    center: [21, 1],
    scale: 310,
    width: 640,
    height: 520,
    pins: [
      { id: "kenya", name: "Kenya", isoId: 404, coords: [37.9, 0.5], labelPos: "right" },
      { id: "tanzania", name: "Tanzania", isoId: 834, coords: [34.8, -6.3], labelPos: "bottom" },
      { id: "uganda", name: "Uganda", isoId: 800, coords: [32.3, 1.3], labelPos: "left" },
      { id: "botswana", name: "Botswana", isoId: 72, coords: [24.6, -22.3], labelPos: "bottom" },
      { id: "namibia", name: "Namibia", isoId: 516, coords: [17.1, -22.5], labelPos: "left" },
      { id: "zimbabwe", name: "Zimbabwe", isoId: 716, coords: [29.1, -19.0], labelPos: "right" },
    ],
  },
  asia: {
    filterIds: ASIA_IDS,
    center: [97, 26],
    scale: 360,
    width: 680,
    height: 480,
    pins: [
      { id: "india", name: "India", isoId: 356, coords: [78.9, 22.0], isComplete: true, labelPos: "left" },
      { id: "nepal", name: "Nepal", isoId: 524, coords: [84.1, 28.4], labelPos: "left" },
      { id: "bhutan", name: "Bhutan", isoId: 64, coords: [90.4, 27.5], labelPos: "right" },
      { id: "cambodia", name: "Cambodia", isoId: 116, coords: [104.9, 12.6], labelPos: "left" },
      { id: "vietnam", name: "Vietnam", isoId: 704, coords: [108.2, 14.0], labelPos: "right" },
      { id: "japan", name: "Japan", isoId: 392, coords: [138.2, 36.2], labelPos: "right" },
    ],
  },
  europe: {
    filterIds: EUROPE_IDS,
    center: [10, 46],
    scale: 660,
    width: 640,
    height: 460,
    pins: [
      { id: "france", name: "France", isoId: 250, coords: [2.2, 46.2], labelPos: "top" },
      { id: "spain", name: "Spain", isoId: 724, coords: [-3.7, 40.4], labelPos: "left" },
      { id: "italy", name: "Italy", isoId: 380, coords: [12.5, 42.8], labelPos: "bottom" },
      { id: "greece", name: "Greece", isoId: 300, coords: [21.8, 39.1], labelPos: "right" },
    ],
  },
  americas: {
    filterIds: AMERICAS_IDS,
    center: [-76, -5],
    scale: 220,
    width: 580,
    height: 540,
    pins: [
      { id: "mexico", name: "Mexico", isoId: 484, coords: [-102.5, 23.6], labelPos: "left" },
      { id: "guatemala", name: "Guatemala", isoId: 320, coords: [-90.2, 15.7], labelPos: "bottom" },
      { id: "peru", name: "Peru", isoId: 604, coords: [-75.0, -9.2], labelPos: "left" },
      { id: "chile", name: "Chile & Patagonia", isoId: 152, coords: [-71.5, -36.5], labelPos: "right" },
    ],
  },
  middleeast: {
    filterIds: MIDDLE_EAST_IDS,
    center: [28, 26],
    scale: 430,
    width: 660,
    height: 440,
    pins: [
      { id: "morocco", name: "Morocco", isoId: 504, coords: [-7.1, 31.8], labelPos: "left" },
      { id: "egypt", name: "Egypt", isoId: 818, coords: [30.8, 26.8], labelPos: "bottom" },
      { id: "jordan", name: "Jordan", isoId: 400, coords: [36.2, 31.0], labelPos: "right" },
      { id: "oman", name: "Oman", isoId: 512, coords: [55.9, 21.5], labelPos: "right" },
    ],
  },
  indianocean: {
    filterIds: INDIAN_OCEAN_IDS,
    center: [68, -6],
    scale: 350,
    width: 660,
    height: 460,
    pins: [
      { id: "zanzibar", name: "Zanzibar", isoId: 834, coords: [39.3, -6.1], labelPos: "left" },
      { id: "mauritius", name: "Mauritius", isoId: 480, coords: [57.5, -20.3], labelPos: "right" },
      { id: "maldives", name: "Maldives", isoId: 462, coords: [73.2, 3.2], labelPos: "left" },
      { id: "srilanka", name: "Sri Lanka", isoId: 144, coords: [80.7, 7.8], labelPos: "right" },
    ],
  },
};

export interface ContinentAtlasMapProps {
  continentId: string;
  activeCountryId: string | null;
  onSelectCountry: (countryId: string) => void;
}

export const ContinentAtlasMap: React.FC<ContinentAtlasMapProps> = ({
  continentId,
  activeCountryId,
  onSelectCountry,
}) => {
  const config = ATLAS_CONFIGS[continentId.toLowerCase()] || ATLAS_CONFIGS.asia;
  const featuredIsoSet = useMemo(
    () => new Set(config.pins.map((pin) => pin.isoId)),
    [config]
  );

  const { paths, projectedPins } = useMemo(() => {
    const projection = geoMercator()
      .center(config.center)
      .scale(config.scale)
      .translate([config.width / 2, config.height / 2]);

    const pathGen = geoPath().projection(projection);

    const countryPaths = ALL_COUNTRIES.filter((f) =>
      config.filterIds.has(Number(f.id))
    ).map((f) => {
      const isoId = Number(f.id);
      const matchingPin = config.pins.find((p) => p.isoId === isoId);
      return {
        id: isoId,
        d: pathGen(f) || "",
        isFeatured: featuredIsoSet.has(isoId),
        countryId: matchingPin?.id || null,
        isComplete: Boolean(matchingPin?.isComplete),
      };
    });

    const pinsWithXY = config.pins
      .map((pin) => {
        const xy = projection(pin.coords);
        if (!xy) return null;
        return {
          ...pin,
          x: xy[0],
          y: xy[1],
        };
      })
      .filter(Boolean);

    return { paths: countryPaths, projectedPins: pinsWithXY };
  }, [config, featuredIsoSet]);

  return (
    <div className="relative w-full">
      <svg
        viewBox={`0 0 ${config.width} ${config.height}`}
        className="w-full h-auto max-h-[460px] select-none"
        role="group"
        aria-label={`Geographic map of ${continentId}`}
      >
        {/* Subtle cartographic grid lines */}
        <g stroke="rgba(28, 27, 24, 0.06)" strokeWidth="1" strokeDasharray="3 4">
          <line x1="0" y1={config.height * 0.25} x2={config.width} y2={config.height * 0.25} />
          <line x1="0" y1={config.height * 0.5} x2={config.width} y2={config.height * 0.5} />
          <line x1="0" y1={config.height * 0.75} x2={config.width} y2={config.height * 0.75} />
          <line x1={config.width * 0.25} y1="0" x2={config.width * 0.25} y2={config.height} />
          <line x1={config.width * 0.5} y1="0" x2={config.width * 0.5} y2={config.height} />
          <line x1={config.width * 0.75} y1="0" x2={config.width * 0.75} y2={config.height} />
        </g>

        {/* Country polygons */}
        <g>
          {paths.map((p) => {
            const isActive = p.countryId && p.countryId === activeCountryId;
            let fill = "#EAE3D5";
            let stroke = "#D5CBB8";

            if (isActive) {
              fill = "#8C4A32";
              stroke = "#5D2E1D";
            } else if (p.isComplete) {
              fill = "#C4A47C";
              stroke = "#8C4A32";
            } else if (p.isFeatured) {
              fill = "#D9CCB6";
              stroke = "#A68A64";
            }

            return (
              <path
                key={p.id}
                d={p.d}
                fill={fill}
                stroke={stroke}
                strokeWidth={isActive ? 1.4 : p.isFeatured ? 1.0 : 0.6}
                strokeLinejoin="round"
                onClick={() => {
                  if (p.countryId) onSelectCountry(p.countryId);
                }}
                onKeyDown={(event) => {
                  if (p.countryId && (event.key === "Enter" || event.key === " ")) {
                    event.preventDefault();
                    onSelectCountry(p.countryId);
                  }
                }}
                role={p.countryId ? "button" : undefined}
                tabIndex={p.countryId ? 0 : undefined}
                aria-label={p.countryId ? `Select ${config.pins.find((pin) => pin.id === p.countryId)?.name}` : undefined}
                className={
                  p.countryId
                    ? "cursor-pointer transition-colors duration-300 hover:opacity-90 focus:outline-none focus:stroke-[#132229]"
                    : "transition-colors duration-300"
                }
              />
            );
          })}
        </g>

        {/* Interactive country pins & labels */}
        <g>
          {projectedPins.map((pin) => {
            const isActive = pin.id === activeCountryId;
            return (
              <g
                key={pin.id}
                transform={`translate(${pin.x}, ${pin.y})`}
                onClick={() => onSelectCountry(pin.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectCountry(pin.id);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Select ${pin.name}${pin.isComplete ? " (First complete collection)" : " (Curated preview)"}`}
                className="cursor-pointer group focus:outline-none"
              >
                {/* Pulse / active halo */}
                {(isActive || pin.isComplete) && (
                  <circle
                    r={isActive ? 11 : 9}
                    fill="none"
                    stroke={isActive ? "#8C4A32" : "#C4A47C"}
                    strokeWidth={1.2}
                    strokeOpacity={isActive ? 0.7 : 0.5}
                  />
                )}
                {/* Pin dot */}
                <circle
                  r={isActive ? 5.5 : 4}
                  fill={isActive ? "#8C4A32" : pin.isComplete ? "#132229" : "#FAF8F5"}
                  stroke={isActive ? "#FAF8F5" : "#132229"}
                  strokeWidth={1.6}
                />
                {/* Label */}
                <text
                  x={
                    pin.labelPos === "left"
                      ? -10
                      : pin.labelPos === "top" || pin.labelPos === "bottom"
                      ? 0
                      : 10
                  }
                  y={
                    pin.labelPos === "top"
                      ? -12
                      : pin.labelPos === "bottom"
                      ? 17
                      : 4
                  }
                  textAnchor={
                    pin.labelPos === "left"
                      ? "end"
                      : pin.labelPos === "top" || pin.labelPos === "bottom"
                      ? "middle"
                      : "start"
                  }
                  fontSize="11"
                  fontFamily="sans-serif"
                  fontWeight={isActive || pin.isComplete ? "600" : "500"}
                  letterSpacing="0.06em"
                  fill={isActive ? "#8C4A32" : "#1C1B18"}
                  stroke="#FAF8F5"
                  strokeWidth={3}
                  paintOrder="stroke"
                >
                  {pin.name.toUpperCase()}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
};
