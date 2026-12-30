export interface PorscheModel {
  id: string;
  name: string;
  shortName: string;
  displayWord: string;
  subtitle: string;
  powerKw: number;
  powerLabel: string;
  zeroToHundred: number;
  zeroToHundredLabel: string;
  topSpeed: number;
  topSpeedLabel: string;
  price: string;
  priceNumeric: number;
  engine: string;
  weight: string;
  downforce: string;
  transmission: string;
  thumb: string;
  /** Default swatch index or tint preset */
  defaultColorId: string;
  /** Subtle tint filter for the main preview when selecting this model directly */
  baseFilter?: string;
}

export interface PaintSwatch {
  id: string;
  name: string;
  hex: string;
  ring?: string;
  /** CSS filter applied to neutralize/re-tint the studio car naturally */
  filter: string;
  glow: string;
}

export interface WheelOption {
  id: string;
  name: string;
  size: string;
  variant: 'mesh' | 'split' | 'aero' | 'ceramic';
  priceDelta: string;
  priceNumeric: number;
}

export interface FinishOption {
  id: string;
  name: string;
  hex: string;
  accentHex?: string;
}

export interface StockVehicle {
  id: string;
  title: string;
  trim: string;
  color: string;
  colorHex: string;
  year: number;
  mileage: string;
  power: string;
  price: string;
  location: string;
  status: 'Available' | 'Reserved';
  image: string;
}

export const PORSCHE_MODELS: PorscheModel[] = [
  {
    id: 'gt3-rs',
    name: 'Porsche 911',
    shortName: '911 GT3 RS',
    displayWord: 'MODEL GTS',
    subtitle: 'Blush Metallic Edition',
    powerKw: 478,
    powerLabel: '478 kW',
    zeroToHundred: 2.7,
    zeroToHundredLabel: '2.7 sec',
    topSpeed: 230,
    topSpeedLabel: '230 km/h',
    price: '$241,300',
    priceNumeric: 241300,
    engine: '4.0L Naturally Aspirated Flat-6',
    weight: '1,450 kg',
    downforce: '860 kg @ 285 km/h',
    transmission: '7-Speed PDK Dual-Clutch',
    thumb: '/assets/thumb-silver.jpg',
    defaultColorId: 'blush-pink',
  },
  {
    id: 'weissach',
    name: 'Porsche 911',
    shortName: 'GT3 RS Weissach',
    displayWord: 'WEISSACH',
    subtitle: 'Track Carbon Package',
    powerKw: 510,
    powerLabel: '510 kW',
    zeroToHundred: 2.5,
    zeroToHundredLabel: '2.5 sec',
    topSpeed: 296,
    topSpeedLabel: '296 km/h',
    price: '$274,800',
    priceNumeric: 274800,
    engine: '4.0L High-Rev Motorsport Flat-6',
    weight: '1,422 kg',
    downforce: '910 kg @ 285 km/h',
    transmission: '7-Speed PDK Motorsport Spec',
    thumb: '/assets/thumb-weissach.jpg',
    defaultColorId: 'pearl-white',
  },
  {
    id: 'shark-blue',
    name: 'Porsche 911',
    shortName: 'GT3 RS Touring',
    displayWord: 'MODEL 911',
    subtitle: 'Shark Blue Bespoke',
    powerKw: 492,
    powerLabel: '492 kW',
    zeroToHundred: 2.6,
    zeroToHundredLabel: '2.6 sec',
    topSpeed: 288,
    topSpeedLabel: '288 km/h',
    price: '$256,500',
    priceNumeric: 256500,
    engine: '4.0L Naturally Aspirated Flat-6',
    weight: '1,440 kg',
    downforce: '845 kg @ 280 km/h',
    transmission: '7-Speed PDK / Launch Control',
    thumb: '/assets/thumb-blue.jpg',
    defaultColorId: 'midnight-blue',
  },
];

export const PAINT_SWATCHES: PaintSwatch[] = [
  {
    id: 'blush-pink',
    name: 'Sakura Blush Metallic',
    hex: '#F29CC2',
    filter: 'none',
    glow: 'rgba(239, 125, 168, 0.34)',
  },
  {
    id: 'dusty-mauve',
    name: 'Velvet Rose Berry',
    hex: '#A85C7A',
    filter: 'saturate(1.22) brightness(0.84) contrast(1.06)',
    glow: 'rgba(182, 74, 120, 0.36)',
  },
  {
    id: 'midnight-blue',
    name: 'Shark Slate Blue',
    hex: '#313F6E',
    filter: 'hue-rotate(242deg) saturate(1.18) brightness(0.92) contrast(1.06)',
    glow: 'rgba(66, 114, 214, 0.32)',
  },
  {
    id: 'pearl-white',
    name: 'Chalk Pearl White',
    hex: '#F5F3F4',
    filter: 'saturate(0.08) brightness(1.16) contrast(1.04)',
    glow: 'rgba(240, 232, 236, 0.22)',
  },
  {
    id: 'charcoal-black',
    name: 'Obsidian Jet Black',
    hex: '#282628',
    filter: 'saturate(0.14) brightness(0.56) contrast(1.22)',
    glow: 'rgba(140, 120, 130, 0.18)',
  },
  {
    id: 'rose-gold',
    name: 'Champagne Rose',
    hex: '#C49A9F',
    filter: 'hue-rotate(12deg) saturate(0.76) brightness(0.98) contrast(1.02)',
    glow: 'rgba(202, 146, 148, 0.28)',
  },
];

export const WHEEL_OPTIONS: WheelOption[] = [
  { id: 'rs-mesh', name: '20"/21" GT3 RS Forged Mesh', size: '20" / 21"', variant: 'mesh', priceDelta: 'Standard', priceNumeric: 0 },
  { id: 'split-spoke', name: '20"/21" GT3 Magnesium Split', size: '20" / 21"', variant: 'split', priceDelta: '+$4,800', priceNumeric: 4800 },
  { id: 'aero-blade', name: '20"/21" Weissach Aero Dish', size: '20" / 21"', variant: 'aero', priceDelta: '+$8,200', priceNumeric: 8200 },
  { id: 'ceramic-track', name: '20"/21" Center-Lock Track', size: '20" / 21"', variant: 'ceramic', priceDelta: '+$12,400', priceNumeric: 12400 },
];

export const WHEEL_COLORS: FinishOption[] = [
  { id: 'satin-black', name: 'Satin Black', hex: '#201F22' },
  { id: 'aurum-gold', name: 'Aurum Gold', hex: '#B48D4A' },
  { id: 'neodyme', name: 'Neodyme Bronze', hex: '#8F7A61' },
  { id: 'silver-gt', name: 'GT Silver Metallic', hex: '#C8CBD0' },
  { id: 'pyro-red', name: 'Pyro Red Accent', hex: '#C73832' },
];

export const INTERIOR_COLORS: FinishOption[] = [
  { id: 'race-tex-black', name: 'Black Race-Tex / Leather', hex: '#1B1A1C', accentHex: '#69666A' },
  { id: 'sakura-stitch', name: 'Black / Sakura Pink Stitch', hex: '#1F1B1D', accentHex: '#EF7DA8' },
  { id: 'bordeaux', name: 'Bordeaux Red Club Leather', hex: '#63212E', accentHex: '#A03F52' },
  { id: 'chalk-beige', name: 'Chalk / Slate Grey Two-Tone', hex: '#CFCBC8', accentHex: '#4F5055' },
];

export const STOCK_VEHICLES: StockVehicle[] = [
  {
    id: 'stk-1',
    title: '911 GT3 RS',
    trim: 'Sakura Blush Edition',
    color: 'Blush Metallic',
    colorHex: '#F29CC2',
    year: 2026,
    mileage: '18 km',
    power: '478 kW',
    price: '$268,900',
    location: 'TorqueAutos Flagship',
    status: 'Available',
    image: '/assets/hero-car.jpg',
  },
  {
    id: 'stk-2',
    title: '911 GT3 RS Weissach',
    trim: 'Track Carbon Spec',
    color: 'Ice Grey / Pyro Red',
    colorHex: '#E5E7EB',
    year: 2026,
    mileage: '42 km',
    power: '510 kW',
    price: '$298,400',
    location: 'TorqueAutos Private Vault',
    status: 'Available',
    image: '/assets/thumb-weissach.jpg',
  },
  {
    id: 'stk-3',
    title: '911 GT3 RS',
    trim: 'Shark Blue Bespoke',
    color: 'Shark Blue',
    colorHex: '#2570BA',
    year: 2025,
    mileage: '610 km',
    power: '492 kW',
    price: '$259,000',
    location: 'TorqueAutos Showroom',
    status: 'Reserved',
    image: '/assets/thumb-blue.jpg',
  },
];

export interface ShowroomAllocation {
  id: string;
  city: string;
  country: string;
  region: string;
  x: number; // % coordinate on SVG map (0..1000 viewBox scaled)
  y: number;
  status: 'Available' | 'In Transit' | 'Reserved';
  modelId: string;
  modelName: string;
  color: string;
  colorHex: string;
  price: string;
  vin: string;
  eta: string;
  image: string;
}

export const GLOBAL_SHOWROOMS: ShowroomAllocation[] = [
  {
    id: 'la',
    city: 'Los Angeles',
    country: 'United States',
    region: 'North America',
    x: 162,
    y: 196,
    status: 'Available',
    modelId: 'gt3-rs',
    modelName: '911 GT3 RS Sakura Edition',
    color: 'Sakura Blush Metallic',
    colorHex: '#F29CC2',
    price: '$268,900',
    vin: 'WP0AF2A99RS271042',
    eta: 'Ready for Handover',
    image: '/assets/hero-car.jpg',
  },
  {
    id: 'mia',
    city: 'Miami',
    country: 'United States',
    region: 'North America',
    x: 268,
    y: 230,
    status: 'In Transit',
    modelId: 'weissach',
    modelName: '911 GT3 RS Weissach',
    color: 'Chalk Pearl White',
    colorHex: '#F5F3F4',
    price: '$298,400',
    vin: 'WP0AF2A91RS271118',
    eta: 'Arrives in 6 Days',
    image: '/assets/thumb-weissach.jpg',
  },
  {
    id: 'lon',
    city: 'London',
    country: 'United Kingdom',
    region: 'Europe',
    x: 472,
    y: 132,
    status: 'Available',
    modelId: 'shark-blue',
    modelName: '911 GT3 RS Touring',
    color: 'Shark Slate Blue',
    colorHex: '#2570BA',
    price: '$259,000',
    vin: 'WP0ZZZ99ZRS271204',
    eta: 'Ready for Handover',
    image: '/assets/thumb-blue.jpg',
  },
  {
    id: 'zrh',
    city: 'Zürich',
    country: 'Switzerland',
    region: 'Europe',
    x: 504,
    y: 152,
    status: 'Reserved',
    modelId: 'gt3-rs',
    modelName: '911 GT3 RS Gold Spec',
    color: 'Sakura Blush / Aurum',
    colorHex: '#C49A9F',
    price: '$281,200',
    vin: 'WP0ZZZ99ZRS271315',
    eta: 'Client Delivery Scheduled',
    image: '/assets/showcase-gold.jpg',
  },
  {
    id: 'dxb',
    city: 'Dubai',
    country: 'UAE',
    region: 'Middle East',
    x: 626,
    y: 224,
    status: 'Available',
    modelId: 'weissach',
    modelName: '911 GT3 RS Velvet Rose',
    color: 'Velvet Rose Berry',
    colorHex: '#A85C7A',
    price: '$292,600',
    vin: 'WP0ZZZ99ZRS271412',
    eta: 'Ready for Private Viewing',
    image: '/assets/config-rear.jpg',
  },
  {
    id: 'sgp',
    city: 'Singapore',
    country: 'Singapore',
    region: 'Asia-Pacific',
    x: 758,
    y: 294,
    status: 'In Transit',
    modelId: 'gt3-rs',
    modelName: '911 GT3 RS Track Spec',
    color: 'Obsidian Jet Black',
    colorHex: '#282628',
    price: '$274,000',
    vin: 'WP0ZZZ99ZRS271509',
    eta: 'Arrives in 11 Days',
    image: '/assets/rear-right-hq.jpg',
  },
  {
    id: 'tyo',
    city: 'Tokyo',
    country: 'Japan',
    region: 'Asia-Pacific',
    x: 842,
    y: 184,
    status: 'Available',
    modelId: 'gt3-rs',
    modelName: '911 GT3 RS Sakura Atelier',
    color: 'Sakura Blush Metallic',
    colorHex: '#F29CC2',
    price: '$276,500',
    vin: 'WP0ZZZ99ZRS271601',
    eta: 'Aoyama Flagship Vault',
    image: '/assets/rear-left-hq.jpg',
  },
];

export const FULL_SPECS = [
  { group: 'Powertrain', items: [
    { label: 'Engine', value: '4.0L Naturally Aspirated Boxer-6' },
    { label: 'Max Power', value: '478 kW (650 PS) @ 8,500 rpm' },
    { label: 'Max Torque', value: '465 Nm @ 6,300 rpm' },
    { label: 'Redline', value: '9,000 rpm' },
    { label: 'Transmission', value: '7-Speed PDK Dual-Clutch' },
  ]},
  { group: 'Performance', items: [
    { label: '0–100 km/h', value: '2.7 sec' },
    { label: '0–200 km/h', value: '9.8 sec' },
    { label: 'Top Track Speed', value: '230 km/h (urban-tuned) / 296 km/h (track)' },
    { label: 'Total Downforce', value: '860 kg @ 285 km/h (DRS Active)' },
  ]},
  { group: 'Chassis & Aero', items: [
    { label: 'Front Wheels', value: '9.5 J × 20" Forged Alloy' },
    { label: 'Rear Wheels', value: '12.5 J × 21" Forged Alloy' },
    { label: 'Brakes', value: 'PCCB Ceramic Composite 410mm / 390mm' },
    { label: 'Curb Weight', value: '1,450 kg (DIN)' },
  ]},
];
