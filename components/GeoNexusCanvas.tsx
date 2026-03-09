
'use client';

import React, { memo, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ComposableMap, Geographies, Geography, ZoomableGroup } from 'react-simple-maps';
import { geoEqualEarth } from 'd3-geo';

type Severity = 'low' | 'med' | 'high';
type RegionFilter = 'ALL' | 'AMERICAS' | 'EUROPE' | 'EAST_ASIA' | 'SOUTH_ASIA' | 'ASEAN' | 'MIDDLE_EAST' | 'AFRICA' | 'OCEANIA';
type CountryLabelMode = 'NONE' | 'IMPACTED' | 'ALL';

interface CountrySignal {
  code: string;
  phase: number;
  bias: number;
  amplitude: number;
  region: RegionFilter;
}

interface AlertNode {
  id: string;
  lat: number;
  lng: number;
  severity: Severity;
  title: string;
  sector: string;
  impact: number;
  insight: string;
}

interface CityLabel {
  id: string;
  label: string;
  coords: [number, number];
  keyEvents: string[];
  impactScore: number;
  outcomes: {
    countries: string[];
    sectors: string[];
    markets: string[];
  };
}

interface SectorArc {
  id: string;
  source: [number, number];
  destination: [number, number];
  sector: string;
  impactLabel: string;
}

const GEO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';
const MAP_WIDTH = 1100;
const MAP_HEIGHT = 560;
const BASE_CENTER: [number, number] = [0, 15];
const COLOR_SCALE = ['#0B0E14', '#0D2233', '#0A4A6E', '#007FA8', '#00F2FF'];
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

const REGION_PILLS: { id: RegionFilter; label: string }[] = [
  { id: 'ALL', label: 'GLOBAL' },
  { id: 'AMERICAS', label: 'AMERICAS' },
  { id: 'EUROPE', label: 'EUROPE' },
  { id: 'EAST_ASIA', label: 'EAST ASIA' },
  { id: 'SOUTH_ASIA', label: 'SOUTH ASIA' },
  { id: 'ASEAN', label: 'ASEAN' },
  { id: 'MIDDLE_EAST', label: 'MIDDLE EAST' },
  { id: 'AFRICA', label: 'AFRICA' },
  { id: 'OCEANIA', label: 'OCEANIA' },
];

const COUNTRY_LABEL_MODE_PILLS: { id: CountryLabelMode; label: string }[] = [
  { id: 'NONE', label: 'NO LABELS' },
  { id: 'IMPACTED', label: 'IMPACTED' },
  { id: 'ALL', label: 'ALL LABELS' },
];

const REGION_VIEW_PRESETS: Record<RegionFilter, { center: [number, number]; zoom: number }> = {
  ALL: { center: [0, 15], zoom: 1 },
  AMERICAS: { center: [-85, 15], zoom: 2.1 },
  EUROPE: { center: [15, 52], zoom: 3.1 },
  EAST_ASIA: { center: [118, 32], zoom: 2.8 },
  SOUTH_ASIA: { center: [78, 22], zoom: 3.0 },
  ASEAN: { center: [106, 6], zoom: 3.2 },
  MIDDLE_EAST: { center: [45, 28], zoom: 3.1 },
  AFRICA: { center: [20, 3], zoom: 2.3 },
  OCEANIA: { center: [136, -23], zoom: 2.4 },
};

const REGION_LABELS = [
  { id: 'N_AMERICA', label: 'NORTH AMERICA', coords: [-106, 48], codes: ['USA', 'CAN', 'MEX'] },
  { id: 'LATAM', label: 'LATAM', coords: [-64, -16], codes: ['BRA', 'ARG', 'CHL', 'COL', 'PER'] },
  { id: 'EUROPE', label: 'EUROPE', coords: [14, 52], codes: ['GBR', 'FRA', 'DEU', 'ESP', 'ITA', 'NLD'] },
  { id: 'MENA', label: 'MIDDLE EAST', coords: [45, 29], codes: ['SAU', 'ARE', 'ISR', 'QAT'] },
  { id: 'AFRICA', label: 'AFRICA', coords: [20, 1], codes: ['ZAF', 'NGA', 'EGY', 'KEN', 'ETH'] },
  { id: 'S_ASIA', label: 'SOUTH ASIA', coords: [78, 20], codes: ['IND', 'PAK', 'BGD', 'LKA'] },
  { id: 'E_ASIA', label: 'EAST ASIA', coords: [119, 35], codes: ['CHN', 'JPN', 'KOR', 'TWN'] },
  { id: 'ASEAN', label: 'ASEAN + OCEANIA', coords: [116, -8], codes: ['SGP', 'IDN', 'THA', 'VNM', 'MYS', 'AUS', 'NZL'] },
] as const;

const COUNTRY_LABELS = [
  { id: 'USA', label: 'UNITED STATES', coords: [-98, 38] },
  { id: 'CAN', label: 'CANADA', coords: [-106, 58] },
  { id: 'BRA', label: 'BRAZIL', coords: [-53, -10] },
  { id: 'GBR', label: 'UNITED KINGDOM', coords: [-2, 54] },
  { id: 'FRA', label: 'FRANCE', coords: [2, 46] },
  { id: 'DEU', label: 'GERMANY', coords: [10, 51] },
  { id: 'SAU', label: 'SAUDI ARABIA', coords: [45, 24] },
  { id: 'EGY', label: 'EGYPT', coords: [30, 26] },
  { id: 'ZAF', label: 'SOUTH AFRICA', coords: [24, -29] },
  { id: 'NGA', label: 'NIGERIA', coords: [8, 9] },
  { id: 'CHN', label: 'CHINA', coords: [103, 36] },
  { id: 'IND', label: 'INDIA', coords: [79, 22] },
  { id: 'JPN', label: 'JAPAN', coords: [138, 37] },
  { id: 'AUS', label: 'AUSTRALIA', coords: [134, -25] },
] as const;

const CITY_LABELS: CityLabel[] = [
  { id: 'NYC', label: 'NEW YORK', coords: [-74.0, 40.71], keyEvents: ['Credit spread widening', 'Treasury issuance pressure'], impactScore: 78, outcomes: { countries: ['USA', 'CAN'], sectors: ['FINANCE', 'REAL ESTATE'], markets: ['US EQUITIES', 'USD CREDIT'] } },
  { id: 'LON', label: 'LONDON', coords: [-0.13, 51.51], keyEvents: ['Services resilience', 'Sterling volatility'], impactScore: 71, outcomes: { countries: ['UK', 'IRELAND'], sectors: ['FINANCIALS', 'SERVICES'], markets: ['GBP FX', 'GILT CURVE'] } },
  { id: 'PAR', label: 'PARIS', coords: [2.35, 48.86], keyEvents: ['Core inflation persistence', 'Industrial energy costs'], impactScore: 76, outcomes: { countries: ['FRANCE', 'BELGIUM'], sectors: ['INDUSTRIALS', 'CONSUMER'], markets: ['EU EQUITIES', 'EUR RATES'] } },
  { id: 'BER', label: 'BERLIN', coords: [13.4, 52.52], keyEvents: ['Manufacturing softness', 'Power price repricing'], impactScore: 74, outcomes: { countries: ['GERMANY', 'POLAND'], sectors: ['AUTOS', 'CHEMICALS'], markets: ['DAX FUTURES', 'EU CREDIT'] } },
  { id: 'DXB', label: 'DUBAI', coords: [55.27, 25.2], keyEvents: ['Liquidity repricing', 'Trade corridor expansion'], impactScore: 73, outcomes: { countries: ['UAE', 'SAUDI ARABIA'], sectors: ['ENERGY', 'LOGISTICS'], markets: ['EM DEBT', 'OIL COMPLEX'] } },
  { id: 'CAI', label: 'CAIRO', coords: [31.24, 30.04], keyEvents: ['Import financing strain', 'FX pass-through risk'], impactScore: 68, outcomes: { countries: ['EGYPT', 'JORDAN'], sectors: ['FOOD', 'UTILITIES'], markets: ['EGP FX', 'SOVEREIGN SPREADS'] } },
  { id: 'LAG', label: 'LAGOS', coords: [3.37, 6.52], keyEvents: ['Port bottlenecks', 'Fuel subsidy pressure'], impactScore: 70, outcomes: { countries: ['NIGERIA', 'GHANA'], sectors: ['LOGISTICS', 'CONSUMER'], markets: ['NGN FX', 'LOCAL BONDS'] } },
  { id: 'JHB', label: 'JOHANNESBURG', coords: [28.05, -26.2], keyEvents: ['Power reliability risks', 'Commodity export swings'], impactScore: 67, outcomes: { countries: ['SOUTH AFRICA', 'BOTSWANA'], sectors: ['MINING', 'UTILITIES'], markets: ['ZAR FX', 'METALS'] } },
  { id: 'DEL', label: 'DELHI', coords: [77.21, 28.61], keyEvents: ['Rural demand recovery', 'Capex acceleration'], impactScore: 75, outcomes: { countries: ['INDIA', 'BANGLADESH'], sectors: ['CONSUMER', 'INFRA'], markets: ['NIFTY', 'INR FX'] } },
  { id: 'BKK', label: 'BANGKOK', coords: [100.5, 13.75], keyEvents: ['Tourism normalization', 'FX vulnerability'], impactScore: 64, outcomes: { countries: ['THAILAND', 'CAMBODIA'], sectors: ['TRAVEL', 'EXPORTS'], markets: ['THB FX', 'ASEAN EQUITIES'] } },
  { id: 'SIN', label: 'SINGAPORE', coords: [103.82, 1.35], keyEvents: ['Regional funding stress', 'Re-export cycle uptick'], impactScore: 72, outcomes: { countries: ['SINGAPORE', 'MALAYSIA'], sectors: ['BANKS', 'TRADE'], markets: ['SGD FX', 'ASIA CREDIT'] } },
  { id: 'SHA', label: 'SHANGHAI', coords: [121.47, 31.23], keyEvents: ['Export normalization', 'Tech capex cycle'], impactScore: 80, outcomes: { countries: ['CHINA', 'VIETNAM'], sectors: ['TECH', 'MANUFACTURING'], markets: ['CN EQUITIES', 'CNY FX'] } },
  { id: 'TOK', label: 'TOKYO', coords: [139.76, 35.68], keyEvents: ['Yield curve shift', 'Import cost moderation'], impactScore: 69, outcomes: { countries: ['JAPAN', 'SOUTH KOREA'], sectors: ['AUTOS', 'ELECTRONICS'], markets: ['JPY FX', 'NIKKEI'] } },
  { id: 'SYD', label: 'SYDNEY', coords: [151.2, -33.87], keyEvents: ['Mining capex pulse', 'Housing financing pressure'], impactScore: 66, outcomes: { countries: ['AUSTRALIA', 'NEW ZEALAND'], sectors: ['MATERIALS', 'BANKS'], markets: ['AUD FX', 'ASX 200'] } },
];

const COUNTRY_SIGNALS: CountrySignal[] = [
  { code: 'USA', phase: 0.15, bias: 0.58, amplitude: 0.27, region: 'AMERICAS' },
  { code: 'CAN', phase: 0.55, bias: 0.51, amplitude: 0.22, region: 'AMERICAS' },
  { code: 'MEX', phase: 1.1, bias: 0.49, amplitude: 0.26, region: 'AMERICAS' },
  { code: 'BRA', phase: 1.85, bias: 0.52, amplitude: 0.24, region: 'AMERICAS' },
  { code: 'ARG', phase: 2.35, bias: 0.46, amplitude: 0.28, region: 'AMERICAS' },
  { code: 'CHL', phase: 2.95, bias: 0.44, amplitude: 0.2, region: 'AMERICAS' },
  { code: 'COL', phase: 0.82, bias: 0.48, amplitude: 0.21, region: 'AMERICAS' },
  { code: 'PER', phase: 1.49, bias: 0.43, amplitude: 0.25, region: 'AMERICAS' },
  { code: 'GBR', phase: 0.4, bias: 0.62, amplitude: 0.22, region: 'EUROPE' },
  { code: 'FRA', phase: 0.76, bias: 0.6, amplitude: 0.2, region: 'EUROPE' },
  { code: 'DEU', phase: 1.02, bias: 0.65, amplitude: 0.21, region: 'EUROPE' },
  { code: 'ESP', phase: 1.31, bias: 0.53, amplitude: 0.25, region: 'EUROPE' },
  { code: 'ITA', phase: 1.62, bias: 0.55, amplitude: 0.22, region: 'EUROPE' },
  { code: 'NLD', phase: 2.08, bias: 0.57, amplitude: 0.19, region: 'EUROPE' },
  { code: 'BEL', phase: 2.37, bias: 0.54, amplitude: 0.18, region: 'EUROPE' },
  { code: 'CHE', phase: 2.84, bias: 0.59, amplitude: 0.16, region: 'EUROPE' },
  { code: 'SWE', phase: 0.23, bias: 0.56, amplitude: 0.2, region: 'EUROPE' },
  { code: 'NOR', phase: 0.63, bias: 0.52, amplitude: 0.2, region: 'EUROPE' },
  { code: 'POL', phase: 1.76, bias: 0.5, amplitude: 0.21, region: 'EUROPE' },
  { code: 'TUR', phase: 2.41, bias: 0.47, amplitude: 0.24, region: 'MIDDLE_EAST' },
  { code: 'SAU', phase: 0.4, bias: 0.58, amplitude: 0.25, region: 'MIDDLE_EAST' },
  { code: 'ARE', phase: 0.96, bias: 0.61, amplitude: 0.19, region: 'MIDDLE_EAST' },
  { code: 'QAT', phase: 1.42, bias: 0.57, amplitude: 0.17, region: 'MIDDLE_EAST' },
  { code: 'ISR', phase: 1.96, bias: 0.54, amplitude: 0.18, region: 'MIDDLE_EAST' },
  { code: 'EGY', phase: 2.51, bias: 0.43, amplitude: 0.26, region: 'AFRICA' },
  { code: 'ZAF', phase: 0.72, bias: 0.5, amplitude: 0.23, region: 'AFRICA' },
  { code: 'NGA', phase: 1.35, bias: 0.47, amplitude: 0.27, region: 'AFRICA' },
  { code: 'KEN', phase: 2.13, bias: 0.45, amplitude: 0.2, region: 'AFRICA' },
  { code: 'ETH', phase: 2.9, bias: 0.42, amplitude: 0.21, region: 'AFRICA' },
  { code: 'CHN', phase: 0.22, bias: 0.68, amplitude: 0.24, region: 'EAST_ASIA' },
  { code: 'JPN', phase: 0.82, bias: 0.61, amplitude: 0.2, region: 'EAST_ASIA' },
  { code: 'KOR', phase: 1.25, bias: 0.6, amplitude: 0.19, region: 'EAST_ASIA' },
  { code: 'TWN', phase: 1.83, bias: 0.59, amplitude: 0.18, region: 'EAST_ASIA' },
  { code: 'IND', phase: 0.45, bias: 0.66, amplitude: 0.26, region: 'SOUTH_ASIA' },
  { code: 'PAK', phase: 1.18, bias: 0.43, amplitude: 0.24, region: 'SOUTH_ASIA' },
  { code: 'BGD', phase: 1.74, bias: 0.52, amplitude: 0.2, region: 'SOUTH_ASIA' },
  { code: 'LKA', phase: 2.32, bias: 0.44, amplitude: 0.18, region: 'SOUTH_ASIA' },
  { code: 'SGP', phase: 0.63, bias: 0.62, amplitude: 0.2, region: 'ASEAN' },
  { code: 'IDN', phase: 1.12, bias: 0.59, amplitude: 0.24, region: 'ASEAN' },
  { code: 'THA', phase: 1.68, bias: 0.56, amplitude: 0.21, region: 'ASEAN' },
  { code: 'VNM', phase: 2.16, bias: 0.57, amplitude: 0.2, region: 'ASEAN' },
  { code: 'MYS', phase: 2.76, bias: 0.55, amplitude: 0.2, region: 'ASEAN' },
  { code: 'PHL', phase: 0.28, bias: 0.51, amplitude: 0.21, region: 'ASEAN' },
  { code: 'AUS', phase: 0.93, bias: 0.54, amplitude: 0.2, region: 'OCEANIA' },
  { code: 'NZL', phase: 1.54, bias: 0.47, amplitude: 0.16, region: 'OCEANIA' },
];

const COUNTRY_NAME_TO_ISO: Record<string, string> = {
  'United States of America': 'USA', Canada: 'CAN', Mexico: 'MEX', Brazil: 'BRA', Argentina: 'ARG', Chile: 'CHL', Colombia: 'COL', Peru: 'PER',
  'United Kingdom': 'GBR', France: 'FRA', Germany: 'DEU', Spain: 'ESP', Italy: 'ITA', Netherlands: 'NLD', Belgium: 'BEL', Switzerland: 'CHE',
  Sweden: 'SWE', Norway: 'NOR', Poland: 'POL', Turkey: 'TUR', 'Saudi Arabia': 'SAU', 'United Arab Emirates': 'ARE', Qatar: 'QAT', Israel: 'ISR',
  Egypt: 'EGY', 'South Africa': 'ZAF', Nigeria: 'NGA', Kenya: 'KEN', Ethiopia: 'ETH', China: 'CHN', Japan: 'JPN', 'South Korea': 'KOR',
  Taiwan: 'TWN', India: 'IND', Pakistan: 'PAK', Bangladesh: 'BGD', 'Sri Lanka': 'LKA', Singapore: 'SGP', Indonesia: 'IDN', Thailand: 'THA',
  Vietnam: 'VNM', Malaysia: 'MYS', Philippines: 'PHL', Australia: 'AUS', 'New Zealand': 'NZL',
};

const NODES_BY_QUARTER: Record<number, AlertNode[]> = {
  0: [
    { id: 'q1-us-credit', lat: 40.7, lng: -74, severity: 'med', title: 'US Credit Spread Widening', sector: 'FINANCE', impact: 68, insight: 'Forward curves imply tighter refinancing conditions by late quarter.' },
    { id: 'q1-eu-energy', lat: 52.5, lng: 13.4, severity: 'high', title: 'EU Energy Cost Spike', sector: 'ENERGY', impact: 82, insight: 'Power-intensive manufacturing margins are projected to compress further.' },
    { id: 'q1-china-exports', lat: 31.2, lng: 121.4, severity: 'low', title: 'China Export Normalization', sector: 'TRADE', impact: 57, insight: 'Shipping lead times suggest a gradual rebound in regional throughput.' },
    { id: 'q1-brazil-soy', lat: -23.5, lng: -46.6, severity: 'med', title: 'Brazil Commodity Volatility', sector: 'AGRI', impact: 63, insight: 'Weather-adjusted yield models point to uneven export volumes.' },
  ],
  1: [
    { id: 'q2-india-demand', lat: 19.07, lng: 72.88, severity: 'low', title: 'India Domestic Demand Rise', sector: 'CONSUMER', impact: 55, insight: 'Urban retail activity indicates above-trend discretionary spending.' },
    { id: 'q2-gulf-liquidity', lat: 25.2, lng: 55.27, severity: 'med', title: 'Gulf Liquidity Repricing', sector: 'CREDIT', impact: 71, insight: 'Policy-sensitive funding costs are likely to stay elevated through Q2.' },
    { id: 'q2-japan-yield', lat: 35.68, lng: 139.76, severity: 'med', title: 'Japan Yield Shift', sector: 'RATES', impact: 66, insight: 'Duration-sensitive sectors may face a faster valuation reset.' },
    { id: 'q2-aus-mining', lat: -33.87, lng: 151.2, severity: 'low', title: 'Australia Mining Capex', sector: 'MATERIALS', impact: 51, insight: 'Capital expenditure indicators imply a moderate growth pulse.' },
  ],
  2: [
    { id: 'q3-eu-core-inflation', lat: 48.86, lng: 2.35, severity: 'high', title: 'Eurozone Core Inflation Persistence', sector: 'INFLATION', impact: 86, insight: 'Services inflation momentum suggests delayed policy easing.' },
    { id: 'q3-asean-fx', lat: 1.35, lng: 103.82, severity: 'med', title: 'ASEAN FX Pressure', sector: 'FX', impact: 73, insight: 'External balance trends point to selective currency vulnerability.' },
    { id: 'q3-us-labor', lat: 41.88, lng: -87.63, severity: 'low', title: 'US Labor Cooling', sector: 'LABOR', impact: 58, insight: 'Hiring breadth softening implies lower wage pass-through next period.' },
    { id: 'q3-africa-logistics', lat: 6.52, lng: 3.37, severity: 'med', title: 'West Africa Port Bottlenecks', sector: 'LOGISTICS', impact: 69, insight: 'Container dwell-time signals a likely increase in import frictions.' },
  ],
  3: [
    { id: 'q4-china-tech-cycle', lat: 22.54, lng: 114.05, severity: 'high', title: 'China Tech Capex Cycle', sector: 'TECH', impact: 84, insight: 'Semiconductor equipment flows imply a concentrated growth burst.' },
    { id: 'q4-eu-gas', lat: 59.91, lng: 10.75, severity: 'med', title: 'Northern Europe Gas Storage Risk', sector: 'ENERGY', impact: 74, insight: 'Storage refill trajectories project tighter winter supply buffers.' },
    { id: 'q4-india-rural', lat: 28.61, lng: 77.21, severity: 'low', title: 'India Rural Recovery', sector: 'AGRI', impact: 53, insight: 'Monsoon-linked output trends suggest improving rural consumption.' },
    { id: 'q4-latam-rates', lat: -34.6, lng: -58.38, severity: 'med', title: 'LATAM Rate Volatility', sector: 'RATES', impact: 72, insight: 'Inflation dispersion indicates asymmetric policy paths across markets.' },
  ],
};

const ARCS_BY_QUARTER: Record<number, SectorArc[]> = {
  0: [
    { id: 'q1-us-eu', source: [-74, 40.7], destination: [4.9, 52.37], sector: 'INDUSTRIALS', impactLabel: 'MODERATE' },
    { id: 'q1-china-asean', source: [121.47, 31.23], destination: [103.82, 1.35], sector: 'ELECTRONICS', impactLabel: 'ELEVATED' },
    { id: 'q1-eu-me', source: [2.35, 48.86], destination: [55.27, 25.2], sector: 'ENERGY', impactLabel: 'HIGH' },
    { id: 'q1-india-aus', source: [72.88, 19.07], destination: [151.2, -33.87], sector: 'BULK GOODS', impactLabel: 'STEADY' },
  ],
  1: [
    { id: 'q2-us-eu', source: [-77.04, 38.9], destination: [-0.13, 51.51], sector: 'SERVICES', impactLabel: 'MODERATE' },
    { id: 'q2-china-asean', source: [114.05, 22.54], destination: [100.5, 13.75], sector: 'MACHINERY', impactLabel: 'HIGH' },
    { id: 'q2-eu-me', source: [13.4, 52.5], destination: [46.71, 24.71], sector: 'CHEMICALS', impactLabel: 'ELEVATED' },
    { id: 'q2-india-aus', source: [77.21, 28.61], destination: [144.96, -37.81], sector: 'ENERGY INPUTS', impactLabel: 'MODERATE' },
  ],
  2: [
    { id: 'q3-us-eu', source: [-73.99, 40.73], destination: [2.17, 41.38], sector: 'CAPITAL', impactLabel: 'HIGH' },
    { id: 'q3-china-asean', source: [113.26, 23.13], destination: [106.85, -6.21], sector: 'AUTO PARTS', impactLabel: 'MODERATE' },
    { id: 'q3-eu-me', source: [12.5, 41.9], destination: [51.39, 35.69], sector: 'FERTILIZER', impactLabel: 'ELEVATED' },
    { id: 'q3-india-aus', source: [88.36, 22.57], destination: [115.86, -31.95], sector: 'METALS', impactLabel: 'HIGH' },
  ],
  3: [
    { id: 'q4-us-eu', source: [-122.33, 47.61], destination: [8.68, 50.11], sector: 'TECH GOODS', impactLabel: 'ELEVATED' },
    { id: 'q4-china-asean', source: [121.47, 31.23], destination: [106.63, 10.82], sector: 'CONSUMER', impactLabel: 'HIGH' },
    { id: 'q4-eu-me', source: [4.9, 52.37], destination: [54.37, 24.47], sector: 'LNG', impactLabel: 'CRITICAL' },
    { id: 'q4-india-aus', source: [80.27, 13.08], destination: [153.03, -27.47], sector: 'FOOD CHAIN', impactLabel: 'MODERATE' },
  ],
};
const glassPanel: React.CSSProperties = {
  background: 'rgba(255,255,255,0.04)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(0,242,255,0.12)',
  borderRadius: 12,
};

const controlButtonStyle: React.CSSProperties = {
  borderRadius: 8,
  border: '1px solid rgba(0,242,255,0.25)',
  background: 'rgba(255,255,255,0.03)',
  color: '#dff9ff',
  fontSize: 12,
  fontWeight: 600,
  height: 28,
  cursor: 'pointer',
};

const ZoomableGroupAny = ZoomableGroup as unknown as React.ComponentType<any>;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function intensityStep(intensity: number) {
  return clamp(Math.floor(intensity * COLOR_SCALE.length), 0, COLOR_SCALE.length - 1);
}

function severityColor(severity: Severity) {
  if (severity === 'high') return '#FF4444';
  if (severity === 'med') return '#F59E0B';
  return '#00F2FF';
}

function buildArcPath(source: [number, number], destination: [number, number], project: (coords: [number, number]) => [number, number]) {
  const [x1, y1] = project(source);
  const [x2, y2] = project(destination);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dist = Math.hypot(x2 - x1, y2 - y1);
  const lift = Math.min(86, dist * 0.28);
  const cx = mx;
  const cy = my - lift;
  return {
    d: `M ${x1.toFixed(2)} ${y1.toFixed(2)} Q ${cx.toFixed(2)} ${cy.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)}`,
    badgeX: 0.25 * x1 + 0.5 * cx + 0.25 * x2,
    badgeY: 0.25 * y1 + 0.5 * cy + 0.25 * y2,
  };
}

function formatUtcClock(date: Date) {
  return date.toLocaleTimeString('en-GB', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone: 'UTC',
  });
}

interface MapLayerProps {
  activeMonth: number;
  zoomLevel: number;
  center: [number, number];
  activeRegionFilter: RegionFilter;
  countryLabelMode: CountryLabelMode;
  hoveredCountry: string | null;
  onHoverCountry: (value: string | null) => void;
  onMoveEnd: (coordinates: [number, number], zoom: number) => void;
  onNodeHover: (node: AlertNode | null, x: number, y: number) => void;
  onNodeSelect: (node: AlertNode) => void;
  onCityHover: (city: CityLabel | null, x: number, y: number) => void;
}

const MapLayer = memo(function MapLayer({
  activeMonth,
  zoomLevel,
  center,
  activeRegionFilter,
  countryLabelMode,
  hoveredCountry,
  onHoverCountry,
  onMoveEnd,
  onNodeHover,
  onNodeSelect,
  onCityHover,
}: MapLayerProps) {
  const projection = useMemo(() => geoEqualEarth().translate([MAP_WIDTH / 2, MAP_HEIGHT / 2]).scale(185), []);
  const codeRegionMap = useMemo(
    () => Object.fromEntries(COUNTRY_SIGNALS.map((entry) => [entry.code, entry.region])) as Record<string, RegionFilter>,
    [],
  );

  const intensityMap = useMemo(() => {
    const monthPhase = (activeMonth / 12) * Math.PI * 2;
    return Object.fromEntries(
      COUNTRY_SIGNALS.map((entry) => {
        const wave = Math.sin(monthPhase + entry.phase);
        let value = clamp(entry.bias + entry.amplitude * wave, 0, 1);
        if (activeRegionFilter !== 'ALL' && entry.region !== activeRegionFilter) value *= 0.32;
        return [entry.code, value] as const;
      }),
    ) as Record<string, number>;
  }, [activeMonth, activeRegionFilter]);

  const getIntensity = (countryCode: string) => intensityMap[countryCode] ?? 0.05;
  const impactedCountryCodes = useMemo(() => new Set(Object.entries(intensityMap).filter(([, value]) => value >= 0.58).map(([code]) => code)), [intensityMap]);
  const visibleCountryLabels = useMemo<Array<(typeof COUNTRY_LABELS)[number]>>(() => {
    if (countryLabelMode === 'NONE') return [];
    if (countryLabelMode === 'ALL') return [...COUNTRY_LABELS];
    return COUNTRY_LABELS.filter((country) => impactedCountryCodes.has(country.id));
  }, [countryLabelMode, impactedCountryCodes]);
  const quarter = Math.floor(activeMonth / 3);
  const activeNodes = NODES_BY_QUARTER[quarter] ?? [];
  const activeArcs = ARCS_BY_QUARTER[quarter] ?? [];

  return (
    <ComposableMap width={MAP_WIDTH} height={MAP_HEIGHT} projection="geoEqualEarth" projectionConfig={{ scale: 185 }} style={{ width: '100%', height: '100%' }}>
      <ZoomableGroupAny
        center={center}
        zoom={zoomLevel}
        scaleExtent={[0.5, 8]}
        transition={{ duration: 300, ease: 'easeInOut' }}
        onMoveEnd={({ coordinates, zoom }: { coordinates: [number, number]; zoom: number }) => onMoveEnd(coordinates, clamp(zoom, 0.5, 8))}
      >
        <Geographies geography={GEO_URL}>
          {({ geographies }: { geographies: any[] }) =>
            geographies.map((geo) => {
              const countryName = String(geo.properties?.NAME ?? geo.properties?.name ?? '');
              const isoCode = COUNTRY_NAME_TO_ISO[countryName] ?? '';
              const intensity = getIntensity(isoCode);
              const dimmed =
                activeRegionFilter !== 'ALL' &&
                isoCode &&
                codeRegionMap[isoCode] &&
                codeRegionMap[isoCode] !== activeRegionFilter;
              const step = intensityStep(dimmed ? intensity * 0.45 : intensity);
              const hoverStep = clamp(step + 1, 0, COLOR_SCALE.length - 1);
              const isHovered = hoveredCountry === (isoCode || countryName);
              const fill = COLOR_SCALE[isHovered ? hoverStep : step];
              const borderStroke = '#00F2FF';
              const borderOpacity = zoomLevel < 0.8 ? 0.08 : 0.18;
              const borderWidth = zoomLevel < 0.8 ? 0.55 : 0.75;

              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  onMouseEnter={() => onHoverCountry(isoCode || countryName || null)}
                  onMouseLeave={() => onHoverCountry(null)}
                  style={{
                    default: {
                      fill,
                      stroke: borderStroke,
                      strokeWidth: borderWidth,
                      strokeOpacity: borderOpacity,
                      transition: 'fill 150ms ease, stroke-opacity 150ms ease',
                      outline: 'none',
                    },
                    hover: {
                      fill,
                      stroke: borderStroke,
                      strokeWidth: borderWidth + 0.1,
                      strokeOpacity: borderOpacity,
                      outline: 'none',
                    },
                    pressed: {
                      fill,
                      stroke: borderStroke,
                      strokeWidth: borderWidth + 0.1,
                      strokeOpacity: borderOpacity,
                      outline: 'none',
                    },
                  }}
                />
              );
            })
          }
        </Geographies>

                {zoomLevel < 1 &&
          REGION_LABELS.map((region) => {
            const p = projection(region.coords as [number, number]);
            if (!p) return null;
            return (
              <g key={region.id} transform={`translate(${p[0]}, ${p[1]})`} style={{ pointerEvents: 'none' }}>
                <text textAnchor="middle" y={-2} fill="rgba(223, 248, 255, 0.82)" style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em' }}>
                  {region.label}
                </text>
              </g>
            );
          })}

        {zoomLevel >= 1 && zoomLevel < 1.3 &&
          visibleCountryLabels.map((country) => {
            const p = projection(country.coords as [number, number]);
            if (!p) return null;
            return (
              <g key={country.id} transform={`translate(${p[0]}, ${p[1]})`} style={{ pointerEvents: 'none' }}>
                <text textAnchor="middle" y={-2} fill="rgba(223, 248, 255, 0.8)" style={{ fontSize: 8.5, fontWeight: 600, letterSpacing: '0.08em' }}>
                  {country.label}
                </text>
              </g>
            );
          })}

        {zoomLevel >= 1.3 &&
          CITY_LABELS.map((city) => {
            const p = projection(city.coords as [number, number]);
            if (!p) return null;
            return (
              <g
                key={city.id}
                transform={`translate(${p[0]}, ${p[1]})`}
                style={{ cursor: 'pointer' }}
                onMouseEnter={(event) => onCityHover(city, event.clientX, event.clientY)}
                onMouseMove={(event) => onCityHover(city, event.clientX, event.clientY)}
                onMouseLeave={() => onCityHover(null, 0, 0)}
              >
                <text textAnchor="middle" y={-2} fill="rgba(223, 248, 255, 0.74)" style={{ fontSize: 7.5, fontWeight: 400, letterSpacing: '0.07em', pointerEvents: 'none' }}>
                  {city.label}
                </text>
              </g>
            );
          })}

        {activeArcs.map((arc) => {
          const path = buildArcPath(arc.source, arc.destination, (coords) => {
            const p = projection(coords);
            return [p?.[0] ?? 0, p?.[1] ?? 0];
          });
          return (
            <g key={arc.id}>
              <path d={path.d} fill="none" stroke="#00F2FF" strokeOpacity={0.6} strokeWidth={1.5} strokeDasharray="6 4" className="mp-arc-animated" />
              <g transform={`translate(${path.badgeX}, ${path.badgeY})`}>
                <rect x={-52} y={-11} width={104} height={22} rx={11} fill="rgba(255,255,255,0.04)" stroke="rgba(0,242,255,0.12)" />
                <text textAnchor="middle" y={3} fill="#dffbff" style={{ fontSize: 9, fontWeight: 300, letterSpacing: '0.1em' }}>
                  {`${arc.sector} | ${arc.impactLabel}`}
                </text>
              </g>
            </g>
          );
        })}

        {activeNodes.map((node) => {
          const point = projection([node.lng, node.lat]);
          if (!point) return null;
          const color = severityColor(node.severity);
          return (
            <g
              key={node.id}
              transform={`translate(${point[0]}, ${point[1]})`}
              onMouseEnter={(event) => onNodeHover(node, event.clientX, event.clientY)}
              onMouseMove={(event) => onNodeHover(node, event.clientX, event.clientY)}
              onMouseLeave={() => onNodeHover(null, 0, 0)}
              onClick={() => onNodeSelect(node)}
              style={{ cursor: 'pointer' }}
            >
              <motion.circle r={8} fill="none" stroke={color} strokeWidth={1.2} animate={{ r: [8, 24], opacity: [1, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }} />
              <circle r={8} fill="none" stroke={color} strokeOpacity={0.32} strokeWidth={1} />
              <circle r={4} fill={color} />
            </g>
          );
        })}
      </ZoomableGroupAny>
    </ComposableMap>
  );
});

export default function GeoNexusCanvas() {
  const [activeMonth, setActiveMonth] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const [hoveredNode, setHoveredNode] = useState<AlertNode | null>(null);
  const [hoveredCity, setHoveredCity] = useState<CityLabel | null>(null);
  const [selectedNode, setSelectedNode] = useState<AlertNode | null>(null);
  const [activeRegionFilter, setActiveRegionFilter] = useState<RegionFilter>('ALL');
  const [countryLabelMode, setCountryLabelMode] = useState<CountryLabelMode>('ALL');
  const [center, setCenter] = useState<[number, number]>(BASE_CENTER);
  const [utcNow, setUtcNow] = useState(new Date());
  const [hoverPos, setHoverPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = setInterval(() => setUtcNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timelinePercent = (activeMonth / 11) * 100;

  const handleNodeHover = (node: AlertNode | null, x: number, y: number) => {
    setHoveredNode(node);
    if (node) {
      setHoverPos((prev) => {
        if (Math.abs(prev.x - x) < 8 && Math.abs(prev.y - y) < 8) return prev;
        return { x, y };
      });
    }
  };

  const handleCityHover = (city: CityLabel | null, x: number, y: number) => {
    setHoveredCity(city);
    if (city) {
      setHoverPos((prev) => {
        if (Math.abs(prev.x - x) < 8 && Math.abs(prev.y - y) < 8) return prev;
        return { x, y };
      });
    }
  };

  const handleRegionSelect = (region: RegionFilter) => {
    setActiveRegionFilter(region);
    const preset = REGION_VIEW_PRESETS[region] ?? REGION_VIEW_PRESETS.ALL;
    setCenter(preset.center);
    setZoomLevel(clamp(preset.zoom, 0.5, 8));
  };

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', background: '#0B0E14' }}>
      <div style={{ position: 'fixed', top: 48, left: 0, right: 0, bottom: 80, zIndex: 1 }}>
        <MapLayer
          activeMonth={activeMonth}
          zoomLevel={zoomLevel}
          center={center}
          activeRegionFilter={activeRegionFilter}
          countryLabelMode={countryLabelMode}
          hoveredCountry={hoveredCountry}
          onHoverCountry={setHoveredCountry}
          onMoveEnd={(coordinates, zoom) => {
            setCenter(coordinates);
            setZoomLevel(zoom);
          }}
          onNodeHover={handleNodeHover}
          onNodeSelect={setSelectedNode}
          onCityHover={handleCityHover}
        />
      </div>

      <div style={{ ...glassPanel, position: 'fixed', top: 0, left: 0, right: 0, height: 48, zIndex: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontWeight: 700, fontSize: 15, letterSpacing: '0.08em', color: '#effdff' }}>GEONEXUS</div>
        <div style={{ position: 'absolute', right: 14, display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, fontWeight: 300, color: '#d4f7ff' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 10, letterSpacing: '0.1em' }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#00F2FF', animation: 'mp-live-blink 1.1s infinite' }} />
            LIVE
          </span>
          <span>{`${formatUtcClock(utcNow)} UTC`}</span>
        </div>
      </div>

      <motion.aside animate={{ x: sidebarOpen ? 0 : -198 }} transition={{ type: 'spring', duration: 0.2, bounce: 0.2 }} style={{ ...glassPanel, position: 'fixed', top: 58, left: 10, width: 240, bottom: 90, zIndex: 15, padding: '14px 12px', overflow: 'hidden' }}>
        <button onClick={() => setSidebarOpen((prev) => !prev)} style={{ position: 'absolute', top: 10, right: 10, width: 24, height: 24, borderRadius: 12, border: '1px solid rgba(0,242,255,0.22)', background: 'rgba(255,255,255,0.03)', color: '#aaf7ff', fontWeight: 600, cursor: 'pointer' }} aria-label="Toggle sidebar">i</button>
        <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', opacity: 0.9 }}>HEATMAP LEGEND</div>
        <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
          <div style={{ width: 16, height: 180, borderRadius: 10, background: 'linear-gradient(180deg, #00F2FF 0%, #007FA8 30%, #0A4A6E 55%, #0D2233 78%, #0B0E14 100%)', border: '1px solid rgba(0,242,255,0.2)' }} />
          <div style={{ height: 180, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', color: '#d6f9ff' }}>
            <span>HIGH</span><span>ELEVATED</span><span>MODERATE</span><span>LOW</span><span>LOWEST</span>
          </div>
        </div>        <div style={{ marginTop: 16, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', opacity: 0.9 }}>REGION FILTER</div>
        <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {REGION_PILLS.map((pill) => {
            const active = activeRegionFilter === pill.id;
            return (
              <button key={pill.id} onClick={() => handleRegionSelect(pill.id)} style={{ borderRadius: 999, border: active ? '1px solid rgba(0,242,255,0.75)' : '1px solid rgba(0,242,255,0.2)', background: active ? 'rgba(0,242,255,0.14)' : 'rgba(255,255,255,0.02)', color: active ? '#e8fcff' : '#b9e7ef', fontSize: 9, fontWeight: 600, letterSpacing: '0.1em', padding: '7px 10px', cursor: 'pointer', textTransform: 'uppercase' }}>
                {pill.label}
              </button>
            );
          })}
        </div>
        <div style={{ marginTop: 14, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', opacity: 0.9 }}>COUNTRY LABELS</div>
        <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {COUNTRY_LABEL_MODE_PILLS.map((pill) => {
            const active = countryLabelMode === pill.id;
            return (
              <button key={pill.id} onClick={() => setCountryLabelMode(pill.id)} style={{ borderRadius: 999, border: active ? '1px solid rgba(0,242,255,0.75)' : '1px solid rgba(0,242,255,0.2)', background: active ? 'rgba(0,242,255,0.14)' : 'rgba(255,255,255,0.02)', color: active ? '#e8fcff' : '#b9e7ef', fontSize: 9, fontWeight: 600, letterSpacing: '0.1em', padding: '7px 10px', cursor: 'pointer', textTransform: 'uppercase' }}>
                {pill.label}
              </button>
            );
          })}
        </div>
      </motion.aside>

      <div style={{ ...glassPanel, position: 'fixed', right: 14, top: 100, zIndex: 15, padding: 10, width: 74, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'stretch' }}>
        <button onClick={() => setZoomLevel((prev) => clamp(prev * 1.25, 0.5, 8))} style={controlButtonStyle}>+</button>
        <button onClick={() => setZoomLevel((prev) => clamp(prev / 1.25, 0.5, 8))} style={controlButtonStyle}>-</button>
        <button onClick={() => { setZoomLevel(1); setCenter(BASE_CENTER); }} style={controlButtonStyle}>R</button>
        <div style={{ marginTop: 2, textAlign: 'center', fontWeight: 600, fontSize: 13, color: '#e6fbff' }}>[{zoomLevel.toFixed(1)}x]</div>
      </div>

      <div style={{ ...glassPanel, position: 'fixed', left: 10, right: 10, bottom: 8, height: 80, zIndex: 15, padding: '8px 16px' }}>
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 8, display: 'flex', justifyContent: 'space-between' }}>
            {MONTHS.map((month) => <span key={month} style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.1em', color: '#9fdce6' }}>{month}</span>)}
          </div>
          <div style={{ position: 'absolute', top: 4, left: `calc(${timelinePercent}% - 48px)`, width: 96, textAlign: 'center', fontWeight: 600, fontSize: 12, color: '#e5fcff' }}>
            {`${MONTHS[activeMonth]} ${utcNow.getUTCFullYear()}`}
          </div>
          <div style={{ position: 'absolute', left: `calc(${timelinePercent}% - 5px)`, top: 24, width: 10, height: 10, borderRadius: '50%', background: '#00F2FF', boxShadow: '0 0 12px rgba(0,242,255,0.8)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: 18 }}>
            <input type="range" min={0} max={11} step={1} value={activeMonth} onChange={(event) => setActiveMonth(Number(event.target.value))} aria-label="Timeline" />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {hoveredNode && !selectedNode && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} style={{ ...glassPanel, position: 'fixed', zIndex: 30, width: 260, left: hoverPos.x + 16, top: hoverPos.y - 24, padding: 12, pointerEvents: 'none' }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#ebfdff' }}>{hoveredNode.title}</div>
            <div style={{ marginTop: 6, display: 'inline-block', padding: '3px 9px', borderRadius: 999, border: '1px solid rgba(0,242,255,0.3)', fontSize: 9, fontWeight: 600, letterSpacing: '0.1em' }}>{hoveredNode.sector}</div>
            <div style={{ marginTop: 7, fontSize: 11, fontWeight: 400, color: '#c8eef6' }}>Impact Score: {hoveredNode.impact}</div>
            <div style={{ marginTop: 6, fontSize: 11, fontWeight: 300, color: '#cdeef7' }}>{hoveredNode.insight}</div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {hoveredCity && !selectedNode && !hoveredNode && (
          <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 4 }} transition={{ duration: 0.15 }} style={{ ...glassPanel, position: 'fixed', zIndex: 30, width: 320, left: hoverPos.x - 160, top: hoverPos.y - 176, padding: 12, pointerEvents: 'none' }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#ebfdff' }}>{hoveredCity.label}</div>
            <div style={{ marginTop: 7, fontSize: 11, fontWeight: 500, color: '#d7f4fa' }}>Key Events: {hoveredCity.keyEvents.join(' | ')}</div>
            <div style={{ marginTop: 6, fontSize: 11, fontWeight: 400, color: '#c8eef6' }}>Impact Score: {hoveredCity.impactScore}/100</div>
            <div style={{ marginTop: 8, fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', color: '#a4e5ef' }}>PREDICTED OUTCOMES</div>
            <div style={{ marginTop: 5, fontSize: 10, fontWeight: 400, color: '#cdeef7' }}>Countries: {hoveredCity.outcomes.countries.join(', ')}</div>
            <div style={{ marginTop: 4, fontSize: 10, fontWeight: 400, color: '#cdeef7' }}>Sectors: {hoveredCity.outcomes.sectors.join(', ')}</div>
            <div style={{ marginTop: 4, fontSize: 10, fontWeight: 400, color: '#cdeef7' }}>Markets: {hoveredCity.outcomes.markets.join(', ')}</div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedNode && (
          <motion.section initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }} transition={{ duration: 0.3, ease: 'easeOut' }} style={{ ...glassPanel, position: 'fixed', right: 14, bottom: 96, width: 330, zIndex: 30, padding: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#effdff' }}>{selectedNode.title}</div>
                <div style={{ marginTop: 4, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', color: '#9adce8' }}>{selectedNode.sector} | {selectedNode.severity.toUpperCase()}</div>
              </div>
              <button onClick={() => setSelectedNode(null)} style={{ width: 22, height: 22, borderRadius: 11, border: '1px solid rgba(0,242,255,0.25)', background: 'rgba(255,255,255,0.02)', color: '#d7f7fd', cursor: 'pointer' }} aria-label="Close details">×</button>
            </div>
            <div style={{ marginTop: 10, fontSize: 12, fontWeight: 400, color: '#d4f2fa' }}>Impact Score: {selectedNode.impact}/100</div>
            <div style={{ marginTop: 8, fontSize: 12, fontWeight: 300, color: '#c8eaf2', lineHeight: 1.45 }}>{selectedNode.insight}</div>
            <div style={{ marginTop: 10, fontSize: 10, fontWeight: 300, color: '#97cdd7' }}>Coordinates: {selectedNode.lat.toFixed(2)}, {selectedNode.lng.toFixed(2)}</div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
















