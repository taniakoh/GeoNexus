'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ComposableMap, Geographies, Geography, Line, Marker, ZoomableGroup } from 'react-simple-maps';

type RegionFilter = 'ALL' | 'AMERICAS' | 'EUROPE' | 'ASIA' | 'MIDDLE_EAST' | 'AFRICA' | 'OCEANIA';
type StoryTab = 'STORIES' | 'COUNTRY_IMPACT' | 'SECTOR_MARKET';
type SectorFilter = 'SEMICONDUCTORS' | 'ENERGY' | 'MACRO' | 'FINANCE' | 'IT';
type CountryLabelMode = 'ALL' | 'IMPACTED' | 'NONE';
type ImpactLevel = 'High' | 'Medium' | 'Low';
type IconName = 'chip' | 'lightning' | 'globe' | 'chart' | 'code';

type CountryInfo = { code: string; name: string; region: RegionFilter; center: [number, number]; flag: string };
type Story = { id: string; code: string; region: RegionFilter; headline: string; source: string; domain: string; url: string; weight: number; ts: number; mediaType: 'image' | 'video'; mediaUrl: string; relatedTopics: string[]; impactedSectors: { name: string; score: number }[]; impactedRegions: { name: string; score: number }[] };
type AlertNode = { id: string; title: string; description: string; outcome: string; sourceUrl: string; coordinates: [number, number]; critical: boolean };
type RegionLabel = { id: string; label: string; region: Exclude<RegionFilter, 'ALL'>; coordinates: [number, number] };
type CityLabel = { id: string; label: string; code: string; coordinates: [number, number] };

const GEO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const TICKER_H = 48;
const TIMELINE_H = 80;
const COLLAPSED_H = TICKER_H + TIMELINE_H + 18;
const REGION_LABEL_MAX_ZOOM = 1.05;
const COUNTRY_LABEL_MAX_ZOOM = 2.1;
const IMPACT_LEVELS: ImpactLevel[] = ['High', 'Medium', 'Low'];

const SECTOR_FILTERS: { id: SectorFilter; label: string; icon: IconName }[] = [
  { id: 'SEMICONDUCTORS', label: 'Semiconductors', icon: 'chip' },
  { id: 'ENERGY', label: 'Energy', icon: 'lightning' },
  { id: 'MACRO', label: 'Macro', icon: 'globe' },
  { id: 'FINANCE', label: 'Finance', icon: 'chart' },
  { id: 'IT', label: 'IT', icon: 'code' },
];

const COUNTRIES: CountryInfo[] = [
  { code: 'USA', name: 'United States', region: 'AMERICAS', center: [-98, 38], flag: 'US' },
  { code: 'BRA', name: 'Brazil', region: 'AMERICAS', center: [-53, -10], flag: 'BR' },
  { code: 'GBR', name: 'United Kingdom', region: 'EUROPE', center: [-2, 54], flag: 'GB' },
  { code: 'DEU', name: 'Germany', region: 'EUROPE', center: [10, 51], flag: 'DE' },
  { code: 'CHN', name: 'China', region: 'ASIA', center: [103, 36], flag: 'CN' },
  { code: 'JPN', name: 'Japan', region: 'ASIA', center: [138, 37], flag: 'JP' },
  { code: 'IND', name: 'India', region: 'ASIA', center: [79, 22], flag: 'IN' },
  { code: 'SAU', name: 'Saudi Arabia', region: 'MIDDLE_EAST', center: [45, 24], flag: 'SA' },
  { code: 'ZAF', name: 'South Africa', region: 'AFRICA', center: [24, -29], flag: 'ZA' },
  { code: 'AUS', name: 'Australia', region: 'OCEANIA', center: [134, -25], flag: 'AU' },
  { code: 'CAN', name: 'Canada', region: 'AMERICAS', center: [-106, 58], flag: 'CA' },
  { code: 'FRA', name: 'France', region: 'EUROPE', center: [2, 46], flag: 'FR' },
  { code: 'KOR', name: 'South Korea', region: 'ASIA', center: [127.5, 36], flag: 'KR' },
  { code: 'IDN', name: 'Indonesia', region: 'ASIA', center: [118, -2], flag: 'ID' },
];

const COUNTRY_SECTORS: Record<string, SectorFilter[]> = {
  USA: ['FINANCE', 'IT', 'SEMICONDUCTORS'],
  BRA: ['MACRO', 'ENERGY'],
  GBR: ['FINANCE', 'MACRO'],
  DEU: ['ENERGY', 'IT'],
  CHN: ['SEMICONDUCTORS', 'IT'],
  JPN: ['SEMICONDUCTORS', 'IT'],
  IND: ['IT', 'MACRO'],
  SAU: ['ENERGY', 'FINANCE'],
  ZAF: ['ENERGY', 'MACRO'],
  AUS: ['ENERGY', 'MACRO'],
  CAN: ['ENERGY', 'FINANCE'],
  FRA: ['MACRO', 'FINANCE'],
  KOR: ['SEMICONDUCTORS', 'IT'],
  IDN: ['MACRO', 'ENERGY'],
};

const NAME_TO_ISO: Record<string, string> = {
  'United States of America': 'USA',
  Canada: 'CAN',
  Brazil: 'BRA',
  'United Kingdom': 'GBR',
  Germany: 'DEU',
  France: 'FRA',
  China: 'CHN',
  Japan: 'JPN',
  India: 'IND',
  'South Korea': 'KOR',
  'Saudi Arabia': 'SAU',
  'South Africa': 'ZAF',
  Australia: 'AUS',
  Indonesia: 'IDN',
};

const REGION_LABELS: RegionLabel[] = [
  { id: 'AMERICAS', label: 'AMERICAS', region: 'AMERICAS', coordinates: [-85, 18] },
  { id: 'EUROPE', label: 'EUROPE', region: 'EUROPE', coordinates: [15, 53] },
  { id: 'ASIA', label: 'ASIA', region: 'ASIA', coordinates: [108, 25] },
  { id: 'MIDDLE_EAST', label: 'MIDDLE EAST', region: 'MIDDLE_EAST', coordinates: [45, 27] },
  { id: 'AFRICA', label: 'AFRICA', region: 'AFRICA', coordinates: [20, 3] },
  { id: 'OCEANIA', label: 'OCEANIA', region: 'OCEANIA', coordinates: [136, -23] },
];

const CITY_LABELS: CityLabel[] = [
  { id: 'NEW_YORK', label: 'New York', code: 'USA', coordinates: [-74.006, 40.7128] },
  { id: 'SAO_PAULO', label: 'Sao Paulo', code: 'BRA', coordinates: [-46.6333, -23.5505] },
  { id: 'LONDON', label: 'London', code: 'GBR', coordinates: [-0.1276, 51.5072] },
  { id: 'BERLIN', label: 'Berlin', code: 'DEU', coordinates: [13.405, 52.52] },
  { id: 'BEIJING', label: 'Beijing', code: 'CHN', coordinates: [116.4074, 39.9042] },
  { id: 'TOKYO', label: 'Tokyo', code: 'JPN', coordinates: [139.6917, 35.6895] },
  { id: 'MUMBAI', label: 'Mumbai', code: 'IND', coordinates: [72.8777, 19.076] },
  { id: 'RIYADH', label: 'Riyadh', code: 'SAU', coordinates: [46.6753, 24.7136] },
  { id: 'JOHANNESBURG', label: 'Johannesburg', code: 'ZAF', coordinates: [28.0473, -26.2041] },
  { id: 'SYDNEY', label: 'Sydney', code: 'AUS', coordinates: [151.2093, -33.8688] },
  { id: 'TORONTO', label: 'Toronto', code: 'CAN', coordinates: [-79.3832, 43.6532] },
  { id: 'PARIS', label: 'Paris', code: 'FRA', coordinates: [2.3522, 48.8566] },
  { id: 'SEOUL', label: 'Seoul', code: 'KOR', coordinates: [126.978, 37.5665] },
  { id: 'JAKARTA', label: 'Jakarta', code: 'IDN', coordinates: [106.8456, -6.2088] },
];
const ALERT_NODES: AlertNode[] = [
  {
    id: 'alert-us-treasury-auction',
    title: 'US Treasury Auction Shock',
    description: 'Bid-to-cover weakness and rising long-end yields increase global duration stress.',
    outcome: 'Primary predicted outcome: USD funding tightens and EM credit spreads widen.',
    sourceUrl: 'https://www.reuters.com/markets/us/',
    coordinates: [-77.0369, 38.9072],
    critical: true,
  },
  {
    id: 'alert-red-sea-routing',
    title: 'Red Sea Routing Disruption',
    description: 'Maritime insurance and freight rerouting costs rise across Europe-Asia corridors.',
    outcome: 'Primary predicted outcome: Headline inflation pressure returns through logistics channels.',
    sourceUrl: 'https://www.bloomberg.com/markets',
    coordinates: [39.2083, 21.4858],
    critical: true,
  },
  {
    id: 'alert-korea-memory-pricing',
    title: 'Korea Memory Pricing Pivot',
    description: 'Spot and contract memory prices diverge as inventory normalization accelerates.',
    outcome: 'Primary predicted outcome: Semiconductor margins recover ahead of export volume rebound.',
    sourceUrl: 'https://www.ft.com/world',
    coordinates: [127, 37.56],
    critical: false,
  },
  {
    id: 'alert-brazil-soy-exports',
    title: 'Brazil Soy Export Surge',
    description: 'Port throughput expands and crop shipment pace outperforms seasonal expectations.',
    outcome: 'Primary predicted outcome: Agri-commodity disinflation offsets part of food-import pressure.',
    sourceUrl: 'https://www.cnbc.com/world/',
    coordinates: [-46.6333, -23.5505],
    critical: false,
  },
];
const REGION_FLAG: Record<RegionFilter, string> = { ALL: 'GL', AMERICAS: 'AM', EUROPE: 'EU', ASIA: 'AS', MIDDLE_EAST: 'ME', AFRICA: 'AF', OCEANIA: 'OC' };
const REGION_PRESET: Record<RegionFilter, { center: [number, number]; zoom: number }> = {
  ALL: { center: [0, 15], zoom: 1 },
  AMERICAS: { center: [-85, 15], zoom: 2 },
  EUROPE: { center: [15, 52], zoom: 3 },
  ASIA: { center: [108, 25], zoom: 2.7 },
  MIDDLE_EAST: { center: [45, 28], zoom: 3 },
  AFRICA: { center: [20, 3], zoom: 2.3 },
  OCEANIA: { center: [136, -23], zoom: 2.4 },
};

const panelStyle: React.CSSProperties = { background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(20px)', border: '1px solid rgba(0,242,255,0.12)', borderRadius: 12 };
const clamp = (v: number, mn: number, mx: number) => Math.min(mx, Math.max(mn, v));
const rel = (ts: number, now: Date) => {
  const m = Math.max(1, Math.floor((now.getTime() - ts) / 60000));
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
};

function renderSectorIcon(icon: IconName) {
  const base = { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  if (icon === 'chip') return <svg {...base}><rect x="7" y="7" width="10" height="10" rx="1.5" /><path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4" /></svg>;
  if (icon === 'lightning') return <svg {...base}><path d="M13 2L6 13h5l-1 9 8-12h-5l0-8z" /></svg>;
  if (icon === 'globe') return <svg {...base}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>;
  if (icon === 'chart') return <svg {...base}><path d="M3 3v18h18" /><path d="M7 14l4-4 3 2 5-6" /></svg>;
  return <svg {...base}><path d="M8 9l-4 3 4 3M16 9l4 3-4 3M14 6l-4 12" /></svg>;
}

function buildStories(now: Date): Story[] {
  const sources = [
    { n: 'Reuters', d: 'reuters.com', u: 'https://www.reuters.com/world/' },
    { n: 'Bloomberg', d: 'bloomberg.com', u: 'https://www.bloomberg.com/markets' },
    { n: 'FT', d: 'ft.com', u: 'https://www.ft.com/world' },
    { n: 'CNBC', d: 'cnbc.com', u: 'https://www.cnbc.com/world/' },
  ];
  const topicPool = ['Inflation', 'Rates', 'Trade Flows', 'Energy Supply', 'Credit Spreads', 'FX Volatility', 'Semiconductor Cycle', 'Consumer Demand'];
  const sectorPool: SectorFilter[] = ['SEMICONDUCTORS', 'ENERGY', 'MACRO', 'FINANCE', 'IT'];
  const regionPool: RegionFilter[] = ['AMERICAS', 'EUROPE', 'ASIA', 'MIDDLE_EAST', 'AFRICA', 'OCEANIA'];

  return COUNTRIES.flatMap((country, i) =>
    Array.from({ length: 4 }, (_, j) => {
      const src = sources[(i + j) % sources.length];
      const mediaType: 'image' | 'video' = (i + j) % 4 === 0 ? 'video' : 'image';
      const mediaUrl = mediaType === 'video'
        ? 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=900&q=80'
        : `https://picsum.photos/seed/${country.code}-${j}/900/520`;

      const sectorA = sectorPool[(i + j) % sectorPool.length];
      const sectorB = sectorPool[(i + j + 2) % sectorPool.length];
      const regionA = regionPool[(i + j) % regionPool.length];
      const regionB = regionPool[(i + j + 3) % regionPool.length];

      return {
        id: `${country.code}-${j}`,
        code: country.code,
        region: country.region,
        headline: `${country.name} macro pulse shifts cross-asset risk transmission and policy expectations`,
        source: src.n,
        domain: src.d,
        url: `${src.u}?q=${encodeURIComponent(country.name.toLowerCase())}`,
        weight: Number((0.3 + ((i * 7 + j * 13) % 70) / 100).toFixed(2)),
        ts: now.getTime() - ((i * 37 + j * 61 + 17) % 900) * 60000,
        mediaType,
        mediaUrl,
        relatedTopics: [topicPool[(i + j) % topicPool.length], topicPool[(i + j + 4) % topicPool.length], topicPool[(i + j + 6) % topicPool.length]],
        impactedSectors: [
          { name: sectorA, score: 55 + ((i * 11 + j * 9) % 40) },
          { name: sectorB, score: 50 + ((i * 9 + j * 7) % 36) },
        ],
        impactedRegions: [
          { name: regionA, score: 52 + ((i * 13 + j * 5) % 42) },
          { name: regionB, score: 48 + ((i * 7 + j * 11) % 38) },
        ],
      };
    }),
  );
}

export default function GeoNexusCanvas() {
  const [month, setMonth] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [center, setCenter] = useState<[number, number]>([0, 15]);
  const [now, setNow] = useState(new Date());
  const [region, setRegion] = useState<RegionFilter>('ALL');
  const [activeSectorFilters, setActiveSectorFilters] = useState<SectorFilter[]>([]);
  const [countryLabelMode, setCountryLabelMode] = useState<CountryLabelMode>('ALL');
  const [activeImpactLevels, setActiveImpactLevels] = useState<ImpactLevel[]>(['High', 'Medium', 'Low']);
  const [tab, setTab] = useState<StoryTab>('STORIES');
  const [selected, setSelected] = useState('USA');
  const [expanded, setExpanded] = useState(false);
  const [panelVh, setPanelVh] = useState(40);
  const [resizing, setResizing] = useState(false);
  const [tickerPaused, setTickerPaused] = useState(false);
  const [viewportH, setViewportH] = useState(900);
  const [hoveredAlert, setHoveredAlert] = useState<AlertNode | null>(null);
  const [alertHoverPos, setAlertHoverPos] = useState({ x: 0, y: 0 });

  useEffect(() => { const t = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(t); }, []);
  useEffect(() => { const r = () => setViewportH(window.innerHeight); r(); window.addEventListener('resize', r); return () => window.removeEventListener('resize', r); }, []);
  useEffect(() => {
    if (!resizing) return;
    const move = (e: MouseEvent) => setPanelVh(clamp(((window.innerHeight - e.clientY) / window.innerHeight) * 100, 25, 60));
    const stop = () => setResizing(false);
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', stop);
    return () => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseup', stop); };
  }, [resizing]);

  const stories = useMemo(() => buildStories(now), [now]);
  const ticker = useMemo(() => [...stories].sort((a, b) => b.ts - a.ts).slice(0, 14), [stories]);
  const storyCards = useMemo(() => stories.filter((s) => s.code === selected).sort((a, b) => b.weight - a.weight).slice(0, 20), [stories, selected]);
  const selectedCountry = COUNTRIES.find((c) => c.code === selected) ?? COUNTRIES[0];

  const impacts = useMemo(() => COUNTRIES.filter((c) => c.code !== selected).slice(0, 8).map((c, i) => ({ ...c, type: (['Direct', 'Indirect', 'Correlated'] as const)[i % 3], mag: (i < 3 ? 'High' : i < 6 ? 'Medium' : 'Low') as 'High' | 'Medium' | 'Low', pol: (i % 3 === 0 ? 'negative' : 'positive') as 'negative' | 'positive', why: `AI links ${c.name} via trade sensitivity, liquidity channels, and policy correlation.` })), [selected]);

  const impactArcs = useMemo(() => impacts.map((impact) => ({
    id: `${selected}-${impact.code}`,
    from: selectedCountry.center,
    to: impact.center,
    sectors: Array.from(new Set([...(COUNTRY_SECTORS[selected] ?? []), ...(COUNTRY_SECTORS[impact.code] ?? [])])),
  })), [impacts, selected, selectedCountry.center]);

  const visibleImpactArcs = useMemo(() => {
    if (activeSectorFilters.length === 0) return impactArcs;
    return impactArcs.filter((arc) => arc.sectors.some((sector) => activeSectorFilters.includes(sector)));
  }, [activeSectorFilters, impactArcs]);

  const visibleRegionLabels = useMemo(() => {
    if (region === 'ALL') return REGION_LABELS;
    return REGION_LABELS.filter((entry) => entry.region === region);
  }, [region]);

  const impactedCountryCodes = useMemo(() => {
    const matchedLevels = new Set(activeImpactLevels);
    return new Set(impacts.filter((entry) => matchedLevels.has(entry.mag)).map((entry) => entry.code));
  }, [activeImpactLevels, impacts]);

  const visibleCountryCodes = useMemo(() => {
    const regionScopedCountries = COUNTRIES.filter((country) => region === 'ALL' || country.region === region).map((country) => country.code);
    if (countryLabelMode === 'NONE') return new Set<string>();
    if (countryLabelMode === 'ALL') return new Set(regionScopedCountries);
    return new Set(regionScopedCountries.filter((code) => impactedCountryCodes.has(code)));
  }, [countryLabelMode, impactedCountryCodes, region]);

  const visibleCountryLabels = useMemo(
    () => COUNTRIES.filter((country) => visibleCountryCodes.has(country.code)),
    [visibleCountryCodes],
  );

  const visibleCityLabels = useMemo(
    () => CITY_LABELS.filter((city) => visibleCountryCodes.has(city.code)),
    [visibleCountryCodes],
  );

  const showRegionLabels = countryLabelMode !== 'NONE' && zoom < REGION_LABEL_MAX_ZOOM;
  const showCountryLabels = countryLabelMode !== 'NONE' && zoom >= REGION_LABEL_MAX_ZOOM;
  const showCityLabels = countryLabelMode !== 'NONE' && zoom >= COUNTRY_LABEL_MAX_ZOOM;
  const activeLabelLayer = countryLabelMode === 'NONE' ? 'NONE' : showRegionLabels ? 'REGION LABELS' : showCityLabels ? 'CITY + COUNTRY LABELS' : 'COUNTRY LABELS';
  const toggleSectorFilter = (sector: SectorFilter) => {
    setActiveSectorFilters((prev) => prev.includes(sector) ? prev.filter((v) => v !== sector) : [...prev, sector]);
  };

  const toggleImpactLevel = (level: ImpactLevel) => {
    setActiveImpactLevels((prev) => {
      if (prev.includes(level)) {
        const next = prev.filter((entry) => entry !== level);
        return next.length > 0 ? next : prev;
      }
      return [...prev, level];
    });
  };
  const score = Number((3 + ((selected.charCodeAt(0) * 7) % 70) / 10).toFixed(1));
  const delta = Number((((selected.charCodeAt(1) % 5) - 2) * 0.6).toFixed(1));
  const dockPx = expanded ? Math.round((viewportH * panelVh) / 100) : COLLAPSED_H;
  const tickerWidth = Math.max(2400, ticker.length * 320);
  const tickerDuration = tickerWidth / 40;

  return (
    <div style={{ width: '100%', height: '100%', background: '#0B0E14', overflow: 'hidden', position: 'relative' }}>
      <div style={{ ...panelStyle, position: 'fixed', top: 0, left: 0, right: 0, height: 48, zIndex: 30, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <strong style={{ letterSpacing: '0.08em' }}>GEONEXUS</strong>
        <span style={{ position: 'absolute', right: 14, fontSize: 12 }}>{now.toLocaleTimeString('en-GB', { hour12: false, timeZone: 'UTC' })} UTC</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', paddingTop: 48 }}>
        <div style={{ flex: 1, minHeight: 0 }} onClick={() => setExpanded(false)}>
          <ComposableMap projection="geoEqualEarth" projectionConfig={{ scale: 185 }} style={{ width: '100%', height: '100%' }}>
            <ZoomableGroup center={center} zoom={zoom} onMoveEnd={({ coordinates, zoom: z }: { coordinates: [number, number]; zoom: number }) => { setCenter(coordinates); setZoom(clamp(z, 0.5, 8)); }}>
              <Geographies geography={GEO_URL}>
                {({ geographies }: { geographies: any[] }) => geographies.map((geo) => {
                  const name = String(geo.properties?.NAME ?? geo.properties?.name ?? '');
                  const code = NAME_TO_ISO[name] ?? '';
                  const active = code && code === selected;
                  const countrySectors = COUNTRY_SECTORS[code] ?? [];
                  const matchedBySector = activeSectorFilters.length === 0 || countrySectors.some((sector) => activeSectorFilters.includes(sector));
                  const dimmedBySector = Boolean(code && activeSectorFilters.length > 0 && !matchedBySector);
                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (code) {
                          setSelected(code);
                          setCenter((COUNTRIES.find((c) => c.code === code)?.center ?? [0, 15]) as [number, number]);
                          setZoom(Math.max(2.2, zoom));
                          setExpanded(true);
                          setTab('STORIES');
                        }
                      }}
                      style={{
                        default: { fill: active ? '#00F2FF' : dimmedBySector ? '#081724' : '#0D2233', stroke: '#00F2FF', strokeWidth: 0.7, strokeOpacity: dimmedBySector ? 0.08 : 0.18, outline: 'none', cursor: code ? 'pointer' : 'default' },
                        hover: { fill: active ? '#00F2FF' : dimmedBySector ? '#0A1C2C' : '#0A4A6E', stroke: '#00F2FF', strokeWidth: 0.8, strokeOpacity: dimmedBySector ? 0.12 : 0.22, outline: 'none' },
                        pressed: { fill: '#0A4A6E', stroke: '#00F2FF', strokeWidth: 0.8, strokeOpacity: 0.22, outline: 'none' },
                      }}
                    />
                  );
                })}
                            </Geographies>

              {showRegionLabels && visibleRegionLabels.map((entry) => (
                <Marker key={entry.id} coordinates={entry.coordinates}>
                  <text
                    textAnchor="middle"
                    style={{
                      fill: 'rgba(232, 252, 255, 0.78)',
                      fontSize: 11,
                      letterSpacing: '0.14em',
                      fontWeight: 700,
                      pointerEvents: 'none',
                    }}
                  >
                    {entry.label}
                  </text>
                </Marker>
              ))}

              {showCountryLabels && visibleCountryLabels.map((country) => (
                <Marker key={'country-label-' + country.code} coordinates={country.center}>
                  <text
                    textAnchor="middle"
                    style={{
                      fill: '#E8FCFF',
                      fontSize: 10,
                      letterSpacing: '0.08em',
                      fontWeight: 700,
                      pointerEvents: 'none',
                      stroke: 'rgba(8, 20, 28, 0.92)',
                      strokeWidth: 1.4,
                      paintOrder: 'stroke',
                    }}
                  >
                    {country.name.toUpperCase()}
                  </text>
                </Marker>
              ))}

              {showCityLabels && visibleCityLabels.map((city) => (
                <Marker key={'city-label-' + city.id} coordinates={city.coordinates}>
                  <g style={{ pointerEvents: 'none' }}>
                    <circle r={2.2} fill="#00F2FF" opacity={0.95} />
                    <text
                      x={5}
                      y={2}
                      style={{
                        fill: '#D8F7FF',
                        fontSize: 9,
                        letterSpacing: '0.05em',
                        fontWeight: 700,
                        stroke: 'rgba(7, 18, 24, 0.9)',
                        strokeWidth: 1.1,
                        paintOrder: 'stroke',
                      }}
                    >
                      {city.label}
                    </text>
                  </g>
                </Marker>
              ))}

              {visibleImpactArcs.map((arc) => (
                <Line key={arc.id} from={arc.from} to={arc.to} stroke="#00F2FF" strokeWidth={1.5} strokeOpacity={0.55} strokeDasharray="6 4" />
              ))}

              {ALERT_NODES.map((node) => (
                <Marker key={node.id} coordinates={node.coordinates}>
                  <g
                    onMouseEnter={(event) => {
                      setHoveredAlert(node);
                      setAlertHoverPos({ x: event.clientX, y: event.clientY });
                    }}
                    onMouseMove={(event) => setAlertHoverPos({ x: event.clientX, y: event.clientY })}
                    onMouseLeave={() => setHoveredAlert((prev) => (prev?.id === node.id ? null : prev))}
                    style={{ cursor: 'pointer' }}
                  >
                    {node.critical && (
                      <>
                        <circle r={6} fill="none" stroke="#00F2FF" strokeWidth={1} opacity={1} />
                        <motion.circle
                          r={12}
                          fill="none"
                          stroke="#00F2FF"
                          strokeWidth={1}
                          initial={{ opacity: 0.3 }}
                          animate={{ opacity: [0.3, 0] }}
                          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                        />
                        <motion.circle
                          r={20}
                          fill="none"
                          stroke="#00F2FF"
                          strokeWidth={1}
                          initial={{ opacity: 0.1 }}
                          animate={{ opacity: [0.1, 0] }}
                          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut', delay: 0.55 }}
                        />
                      </>
                    )}
                    <circle r={6} fill="#00F2FF" stroke="#FFFFFF" strokeWidth={1} />
                  </g>
                </Marker>
              ))}
            </ZoomableGroup>
          </ComposableMap>

          {hoveredAlert && (
            <div
              style={{
                position: 'fixed',
                left: alertHoverPos.x + 16,
                top: alertHoverPos.y - 28,
                width: 320,
                zIndex: 17,
                background: 'rgba(18,18,18,0.7)',
                backdropFilter: 'blur(20px)',
                borderRadius: 4,
                border: '1px solid #00F2FF10',
                padding: 12,
              }}
            >
              <div style={{ color: '#00F2FF', fontWeight: 700 }}>{hoveredAlert.title}</div>
              <div style={{ marginTop: 6, fontSize: 12, color: '#CDEAF1' }}>{hoveredAlert.description}</div>
              <div style={{ marginTop: 8, fontSize: 12, color: '#E7F9FF' }}>{hoveredAlert.outcome}</div>
              <a
                href={hoveredAlert.sourceUrl}
                target="_blank"
                rel="noreferrer"
                style={{
                  marginTop: 10,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  borderRadius: 4,
                  border: '1px solid rgba(0,242,255,0.25)',
                  background: 'rgba(0,242,255,0.08)',
                  color: '#A9F5FF',
                  fontSize: 12,
                  fontWeight: 600,
                  padding: '6px 10px',
                  textDecoration: 'none',
                }}
              >
                View Source {'->'}
              </a>
            </div>
          )}
          <div style={{ ...panelStyle, position: 'fixed', right: 14, top: 58, zIndex: 18, padding: '8px 10px', minWidth: 170 }}>
            <div style={{ fontSize: 10, letterSpacing: '0.1em', color: '#9FD4DD' }}>LABEL LAYER</div>
            <div style={{ marginTop: 4, fontSize: 12, fontWeight: 700, color: '#E8FCFF' }}>{activeLabelLayer}</div>
            <div style={{ marginTop: 2, fontSize: 10, color: '#89C6CF' }}>zoom {zoom.toFixed(2)}x</div>
          </div>

          <div style={{ ...panelStyle, position: 'fixed', left: 10, top: 58, width: 240, bottom: dockPx + 12, padding: 12, zIndex: 18, overflow: 'auto' }}>
            <div style={{ fontSize: 10, letterSpacing: '0.1em' }}>REGION FILTER</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>{(['ALL', 'AMERICAS', 'EUROPE', 'ASIA', 'MIDDLE_EAST', 'AFRICA', 'OCEANIA'] as RegionFilter[]).map((r) => <button key={r} onClick={() => { setRegion(r); setCenter(REGION_PRESET[r].center); setZoom(REGION_PRESET[r].zoom); }} style={{ borderRadius: 999, border: region === r ? '1px solid rgba(0,242,255,0.75)' : '1px solid rgba(0,242,255,0.2)', background: 'rgba(255,255,255,0.02)', color: '#b9e7ef', fontSize: 9, padding: '6px 8px', cursor: 'pointer' }}>{r}</button>)}</div>
            <div style={{ marginTop: 10, fontSize: 10, letterSpacing: '0.1em' }}>COUNTRY LABELS</div>
            <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
              {(['ALL', 'IMPACTED', 'NONE'] as CountryLabelMode[]).map((mode) => {
                const active = countryLabelMode === mode;
                return (
                  <button
                    key={mode}
                    onClick={() => setCountryLabelMode(mode)}
                    style={{
                      borderRadius: 999,
                      border: active ? '1px solid rgba(0,242,255,0.75)' : '1px solid rgba(0,242,255,0.2)',
                      background: active ? 'rgba(0,242,255,0.14)' : 'rgba(255,255,255,0.02)',
                      color: active ? '#E8FCFF' : '#b9e7ef',
                      fontSize: 9,
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                      padding: '6px 9px',
                      cursor: 'pointer',
                    }}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>
            {countryLabelMode === 'IMPACTED' && (
              <>
                <div style={{ marginTop: 10, fontSize: 10, letterSpacing: '0.1em' }}>IMPACT LEVELS</div>
                <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
                  {IMPACT_LEVELS.map((level) => {
                    const active = activeImpactLevels.includes(level);
                    return (
                      <button
                        key={level}
                        onClick={() => toggleImpactLevel(level)}
                        style={{
                          borderRadius: 999,
                          border: active ? '1px solid rgba(0,242,255,0.75)' : '1px solid rgba(0,242,255,0.2)',
                          background: active ? 'rgba(0,242,255,0.14)' : 'rgba(255,255,255,0.02)',
                          color: active ? '#E8FCFF' : '#b9e7ef',
                          fontSize: 9,
                          padding: '6px 9px',
                          cursor: 'pointer',
                        }}
                      >
                        {level}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
            <div style={{ marginTop: 8, fontSize: 10, color: '#88C7D0' }}>
              {countryLabelMode === 'NONE' ? 'Labels hidden.' : countryLabelMode === 'ALL' ? 'Shows all labels by zoom level.' : 'Showing ' + activeImpactLevels.join('/') + ' impacted countries.'}
            </div>
            <div style={{ marginTop: 10, fontSize: 10, letterSpacing: '0.1em' }}>VISIBLE COUNTRY LABELS</div>
            <div style={{ marginTop: 6, maxHeight: 84, overflow: 'auto', fontSize: 10, color: '#CFEFF5', lineHeight: 1.5 }}>
              {visibleCountryLabels.length === 0 ? 'No countries match the active label filters.' : visibleCountryLabels.map((country) => country.name).join(', ')}
            </div>
            <div style={{ marginTop: 10, fontSize: 10, letterSpacing: '0.1em' }}>SECTOR FILTER</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
              {SECTOR_FILTERS.map((sector) => {
                const active = activeSectorFilters.includes(sector.id);
                return (
                  <button
                    key={sector.id}
                    onClick={() => toggleSectorFilter(sector.id)}
                    title={sector.label}
                    aria-label={sector.label}
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 10,
                      border: active ? '1px solid rgba(0,242,255,0.75)' : '1px solid rgba(0,242,255,0.2)',
                      background: active ? 'rgba(0,242,255,0.14)' : 'rgba(255,255,255,0.02)',
                      color: '#b9e7ef',
                      opacity: active ? 1 : 0.4,
                      boxShadow: active ? '0 0 10px rgba(0,242,255,0.5)' : 'none',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {renderSectorIcon(sector.icon)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <motion.section animate={{ height: expanded ? `${panelVh}vh` : `${COLLAPSED_H}px` }} transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }} style={{ position: 'relative', borderTop: '1px solid rgba(0,242,255,0.16)' }}>
          {!expanded && <>
            <div style={{ ...panelStyle, position: 'absolute', left: 10, right: 10, top: 8, height: TICKER_H, overflow: 'hidden' }} onMouseEnter={() => setTickerPaused(true)} onMouseLeave={() => setTickerPaused(false)}>
              <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 40, background: 'linear-gradient(90deg, #0B0E14 0%, transparent 100%)', zIndex: 3 }} />
              <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 40, background: 'linear-gradient(270deg, #0B0E14 0%, transparent 100%)', zIndex: 3 }} />
              {tickerPaused && <div style={{ position: 'absolute', right: 14, top: 14, zIndex: 4, border: '1px solid rgba(0,242,255,0.4)', borderRadius: 999, padding: '2px 10px', fontSize: 10 }}>PAUSED</div>}
              <motion.div animate={{ x: tickerPaused ? undefined : [0, -tickerWidth] }} transition={{ duration: tickerDuration, ease: 'linear', repeat: Infinity }} style={{ display: 'flex', position: 'absolute', left: 0, top: 0, bottom: 0, alignItems: 'center' }}>
                {[...ticker, ...ticker].map((item, i) => <button key={`${item.id}-${i}`} onClick={() => { setSelected(item.code); setExpanded(true); setTab('STORIES'); }} style={{ height: 34, minWidth: 300, margin: '0 8px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(18,24,32,0.75)', color: '#EAFBFF', display: 'flex', alignItems: 'center', gap: 8, padding: '0 10px', cursor: 'pointer' }}><span>{REGION_FLAG[item.region]}</span><span style={{ border: '1px solid #00F2FF', borderRadius: 999, padding: '2px 7px', fontSize: 10 }}>{item.code}</span><span style={{ fontSize: 11, whiteSpace: 'nowrap' }}>{item.headline.slice(0, 80)}{item.headline.length > 80 ? '...' : ''}</span><span style={{ marginLeft: 'auto', fontSize: 10, color: '#9CD9E2' }}>{rel(item.ts, now)}</span></button>)}
              </motion.div>
            </div>
            <div style={{ ...panelStyle, position: 'absolute', left: 10, right: 10, bottom: 8, height: TIMELINE_H, padding: '8px 16px' }}>
              <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                <div style={{ position: 'absolute', left: 0, right: 0, bottom: 8, display: 'flex', justifyContent: 'space-between' }}>{MONTHS.map((m) => <span key={m} style={{ fontSize: 9 }}>{m}</span>)}</div>
                <div style={{ position: 'absolute', top: 4, left: `calc(${(month / 11) * 100}% - 48px)`, width: 96, textAlign: 'center', fontSize: 12 }}>{`${MONTHS[month]} ${now.getUTCFullYear()}`}</div>
                <div style={{ position: 'absolute', left: `calc(${(month / 11) * 100}% - 5px)`, top: 24, width: 10, height: 10, borderRadius: '50%', background: '#00F2FF', boxShadow: '0 0 12px rgba(0,242,255,0.8)' }} />
                <div style={{ position: 'absolute', left: 0, right: 0, top: 18 }}><input type="range" min={0} max={11} step={1} value={month} onChange={(e) => setMonth(Number(e.target.value))} aria-label="Timeline" /></div>
              </div>
            </div>
          </>}

          {expanded && <div style={{ ...panelStyle, position: 'absolute', inset: 8, paddingTop: 16, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'rgba(11,14,20,0.92)' }}>
            <button style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 16, border: 0, background: 'transparent', cursor: 'ns-resize' }} onMouseDown={(e) => { e.preventDefault(); setResizing(true); }}><span style={{ display: 'inline-block', width: 52, height: 4, background: 'rgba(183,225,233,0.45)', borderRadius: 999 }} /></button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px 10px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <span style={{ fontSize: 20 }}>{REGION_FLAG[selectedCountry.region]}</span>
              <div style={{ fontWeight: 700, color: '#00F2FF', fontSize: 16 }}>{selectedCountry.region}</div>
              <span style={{ borderRadius: 999, padding: '4px 10px', background: score <= 3 ? '#1A5E2F' : score <= 6 ? '#7A5600' : '#7A1C1C', fontSize: 11 }}>INTENSITY {score.toFixed(1)}</span>
              <span style={{ borderRadius: 999, padding: '4px 10px', border: '1px solid rgba(255,255,255,0.14)', color: delta >= 0 ? '#73F0A2' : '#FF8A8A', fontSize: 11 }}>{delta >= 0 ? '+' : '-'} {Math.abs(delta).toFixed(1)} vs yesterday</span>
              <button onClick={() => setExpanded(false)} style={{ marginLeft: 'auto', width: 24, height: 24, borderRadius: 12, border: '1px solid rgba(0,242,255,0.22)', background: 'rgba(255,255,255,0.02)', color: '#D7F7FD', cursor: 'pointer' }}>x</button>
            </div>
            <div style={{ display: 'flex', gap: 8, padding: '10px 14px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>{(['STORIES', 'COUNTRY_IMPACT', 'SECTOR_MARKET'] as StoryTab[]).map((t) => <button key={t} onClick={() => setTab(t)} style={{ borderRadius: 8, border: tab === t ? '1px solid rgba(0,242,255,0.75)' : '1px solid rgba(255,255,255,0.12)', background: tab === t ? 'rgba(0,242,255,0.14)' : 'rgba(255,255,255,0.02)', color: '#BDE8EF', fontSize: 12, padding: '7px 10px', cursor: 'pointer' }}>{t.replace('_', ' ')}</button>)}</div>
            <div style={{ flex: 1, overflow: 'auto', padding: 14 }}>
                            {tab === 'STORIES' && <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
                {storyCards.map((item) => (
                  <article key={item.id} style={{ background: '#121820', borderRadius: 8, border: '1px solid #FFFFFF12', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ position: 'relative', height: 140, background: '#0E121A' }}>
                      <img src={item.mediaUrl} alt={item.headline} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                      {item.mediaType === 'video' && (
                        <>
                          <div style={{ position: 'absolute', top: 8, left: 8, borderRadius: 999, background: 'rgba(0,0,0,0.64)', color: '#EAFBFF', border: '1px solid rgba(255,255,255,0.24)', fontSize: 10, padding: '3px 8px' }}>VIDEO</div>
                          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'rgba(0,0,0,0.56)', border: '1px solid rgba(255,255,255,0.28)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>></div>
                          </div>
                        </>
                      )}
                    </div>
                    <div style={{ padding: 12 }}>
                      <div style={{ fontWeight: 700, fontSize: 15, lineHeight: 1.3, color: '#F4FCFF' }}>{item.headline}</div>
                      <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8, color: '#BFDDE5', fontSize: 12 }}>
                        <img src={`https://www.google.com/s2/favicons?domain=${item.domain}&sz=32`} alt={`${item.source} icon`} width={14} height={14} />
                        <span>{item.source}</span>
                        <span style={{ opacity: 0.6 }}>|</span>
                        <span>{rel(item.ts, now)}</span>
                      </div>
                      <a href={item.url} target="_blank" rel="noreferrer" style={{ marginTop: 8, display: 'inline-block', color: '#8FE5F1', textDecoration: 'none', fontSize: 12, fontWeight: 600 }}>Read Full -></a>

                      <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {item.relatedTopics.map((topic) => (
                          <span key={`${item.id}-topic-${topic}`} style={{ fontSize: 10, border: '1px solid rgba(255,255,255,0.16)', borderRadius: 999, padding: '3px 8px', color: '#CAE7EE', background: 'rgba(255,255,255,0.03)' }}>
                            Topic: {topic}
                          </span>
                        ))}
                      </div>

                      <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {item.impactedSectors.map((sector) => (
                          <span key={`${item.id}-sector-${sector.name}`} style={{ fontSize: 10, border: '1px solid rgba(16,185,129,0.38)', borderRadius: 999, padding: '3px 8px', color: '#A6F4D0', background: 'rgba(16,185,129,0.08)' }}>
                            Sector: {sector.name} ({sector.score})
                          </span>
                        ))}
                      </div>

                      <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {item.impactedRegions.map((impactRegion) => (
                          <span key={`${item.id}-region-${impactRegion.name}`} style={{ fontSize: 10, border: '1px solid rgba(0,242,255,0.35)', borderRadius: 999, padding: '3px 8px', color: '#9DE8F2', background: 'rgba(0,242,255,0.08)' }}>
                            Region: {impactRegion.name} ({impactRegion.score})
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>}
              {tab === 'COUNTRY_IMPACT' && <div style={{ display: 'grid', gap: 8 }}>{impacts.map((r) => <button key={r.code} onClick={() => { setSelected(r.code); setCenter(r.center); setZoom(Math.max(2.2, zoom)); setTab('STORIES'); }} style={{ borderRadius: 8, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(18,24,32,0.9)', color: '#F1FAFF', padding: 10, textAlign: 'left', cursor: 'pointer' }}><div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}><span>{r.flag}</span><span style={{ fontWeight: 600 }}>{r.name}</span><span style={{ borderRadius: 999, border: '1px solid rgba(0,242,255,0.25)', padding: '3px 8px', fontSize: 10 }}>{r.type}</span></div><div style={{ fontSize: 12, color: '#C6E4EB' }}>{r.why}</div></button>)}</div>}
              {tab === 'SECTOR_MARKET' && <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>{SECTOR_FILTERS.map((sector) => { const active = activeSectorFilters.includes(sector.id); return <article key={sector.id} style={{ borderRadius: 8, padding: 10, border: active ? '1px solid #F59E0B' : '1px solid rgba(255,255,255,0.1)', background: '#1A1A2A' }}><div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><span>{renderSectorIcon(sector.icon)}</span><strong>{sector.label}</strong></div></article>; })}</div>}
            </div>
          </div>}
        </motion.section>
      </div>
    </div>
  );
}

























