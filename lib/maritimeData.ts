// lib/maritimeData.ts

export const seaRoutes = [
  {
    id: 'mumbai-dubai',
    name: 'Mumbai – Dubai',
    geojson: {
      type: 'LineString',
      coordinates: [
        [72.8777, 19.076], // Mumbai
        [65.0, 22.0], // Arabian Sea waypoint
        [60.0, 24.0], // Arabian Sea waypoint
        [55.2708, 25.2048], // Dubai
      ],
    },
    goods: ['Textiles', 'Petroleum', 'Machinery'],
    tradeVolume: '120M tonnes/year',
  },
  {
    id: 'chennai-singapore',
    name: 'Chennai – Singapore',
    geojson: {
      type: 'LineString',
      coordinates: [
        [80.2785, 13.0878], // Chennai
        [85.0, 10.0], // Bay of Bengal waypoint
        [95.0, 7.0], // Andaman Sea waypoint
        [103.8198, 1.3521], // Singapore
      ],
    },
    goods: ['Electronics', 'Chemicals', 'Automobiles'],
    tradeVolume: '95M tonnes/year',
  },
  {
    id: 'mumbai-rotterdam',
    name: 'Mumbai – Rotterdam',
    geojson: {
      type: 'LineString',
      coordinates: [
        [72.8777, 19.076], // Mumbai
        [60.0, 24.0], // Arabian Sea
        [40.0, 30.0], // Suez Canal
        [10.0, 51.9], // North Sea
        [4.47917, 51.9225], // Rotterdam
      ],
    },
    goods: ['Petroleum', 'Chemicals', 'Machinery'],
    tradeVolume: '80M tonnes/year',
  },
  {
    id: 'chennai-shanghai',
    name: 'Chennai – Shanghai',
    geojson: {
      type: 'LineString',
      coordinates: [
        [80.2785, 13.0878], // Chennai
        [90.0, 15.0], // Bay of Bengal
        [110.0, 20.0], // South China Sea
        [121.4737, 31.2304], // Shanghai
      ],
    },
    goods: ['Electronics', 'Textiles', 'Steel'],
    tradeVolume: '70M tonnes/year',
  },
  {
    id: 'mumbai-cape-town',
    name: 'Mumbai – Cape Town',
    geojson: {
      type: 'LineString',
      coordinates: [
        [72.8777, 19.076], // Mumbai
        [50.0, 10.0], // Indian Ocean
        [20.0, -20.0], // Indian Ocean
        [18.4241, -33.9249], // Cape Town
      ],
    },
    goods: ['Machinery', 'Textiles', 'Agri Products'],
    tradeVolume: '60M tonnes/year',
  },
];

export const ports = [
  {
    id: 'mumbai',
    name: 'Mumbai',
    coordinates: [72.8777, 19.076],
    exportVolume: '80M tonnes',
    topCommodities: ['Petroleum', 'Textiles', 'Machinery'],
    chartData: [
      { name: 'Petroleum', value: 40 },
      { name: 'Textiles', value: 25 },
      { name: 'Machinery', value: 15 },
      { name: 'Other', value: 20 },
    ],
  },
  {
    id: 'chennai',
    name: 'Chennai',
    coordinates: [80.2785, 13.0878],
    exportVolume: '60M tonnes',
    topCommodities: ['Automobiles', 'Chemicals', 'Electronics'],
    chartData: [
      { name: 'Automobiles', value: 35 },
      { name: 'Chemicals', value: 30 },
      { name: 'Electronics', value: 20 },
      { name: 'Other', value: 15 },
    ],
  },
  {
    id: 'visakhapatnam',
    name: 'Visakhapatnam',
    coordinates: [83.2185, 17.6868],
    exportVolume: '55M tonnes',
    topCommodities: ['Iron Ore', 'Coal', 'Fertilizers'],
    chartData: [
      { name: 'Iron Ore', value: 45 },
      { name: 'Coal', value: 30 },
      { name: 'Fertilizers', value: 15 },
      { name: 'Other', value: 10 },
    ],
  },
  {
    id: 'kolkata',
    name: 'Kolkata',
    coordinates: [88.3639, 22.5726],
    exportVolume: '50M tonnes',
    topCommodities: ['Jute', 'Tea', 'Steel'],
    chartData: [
      { name: 'Jute', value: 30 },
      { name: 'Tea', value: 25 },
      { name: 'Steel', value: 20 },
      { name: 'Other', value: 25 },
    ],
  },
  {
    id: 'mundra',
    name: 'Mundra',
    coordinates: [69.7214, 22.8396],
    exportVolume: '70M tonnes',
    topCommodities: ['Coal', 'Containers', 'Agri Products'],
    chartData: [
      { name: 'Coal', value: 40 },
      { name: 'Containers', value: 35 },
      { name: 'Agri Products', value: 15 },
      { name: 'Other', value: 10 },
    ],
  },
  {
    id: 'kandla',
    name: 'Kandla',
    coordinates: [70.2219, 23.0333],
    exportVolume: '65M tonnes',
    topCommodities: ['Salt', 'Petroleum', 'Grains'],
    chartData: [
      { name: 'Salt', value: 30 },
      { name: 'Petroleum', value: 30 },
      { name: 'Grains', value: 25 },
      { name: 'Other', value: 15 },
    ],
  },
  {
    id: 'cochin',
    name: 'Cochin',
    coordinates: [76.2673, 9.9312],
    exportVolume: '45M tonnes',
    topCommodities: ['Spices', 'Seafood', 'Rubber'],
    chartData: [
      { name: 'Spices', value: 40 },
      { name: 'Seafood', value: 30 },
      { name: 'Rubber', value: 20 },
      { name: 'Other', value: 10 },
    ],
  },
];

export const biodiversityHotspots = [
  {
    id: 'gulf-of-mannar',
    name: 'Gulf of Mannar',
    coordinates: [79.0, 8.9],
    speciesCount: 3600,
    depth: '6–30m',
    biodiversityIndex: 0.92,
  },
  {
    id: 'lakshadweep',
    name: 'Lakshadweep',
    coordinates: [72.7833, 10.5667],
    speciesCount: 1100,
    depth: '5–20m',
    biodiversityIndex: 0.88,
  },
  {
    id: 'andaman',
    name: 'Andaman',
    coordinates: [92.9376, 11.7401],
    speciesCount: 1400,
    depth: '10–50m',
    biodiversityIndex: 0.90,
  },
  {
    id: 'maldives',
    name: 'Maldives Coral Atolls',
    coordinates: [73.2207, 3.2028],
    speciesCount: 2000,
    depth: '2–30m',
    biodiversityIndex: 0.93,
  },
  {
    id: 'great-barrier-reef',
    name: 'Great Barrier Reef',
    coordinates: [147.7, -18.2871],
    speciesCount: 4000,
    depth: '1–35m',
    biodiversityIndex: 0.97,
  },
  {
    id: 'coral-triangle',
    name: 'Coral Triangle',
    coordinates: [128.0, -1.0],
    speciesCount: 3000,
    depth: '5–40m',
    biodiversityIndex: 0.95,
  },
];