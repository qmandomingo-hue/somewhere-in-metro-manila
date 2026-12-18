const APP_ASSETS = {
  logo: "assets/logo.png",
  bg: "assets/bg.png"
};

const CATEGORIES = {
  eco: { label: "Eco Park", color: "#0B7C59" },
  waterfront: { label: "Waterfront", color: "#0079A4" },
  historical: { label: "Historical", color: "#C46D0D" },
  mall: { label: "Mall", color: "#234AB8" }
};

const DESTINATIONS = [
  {
    id: "wetland",
    name: "Las Piñas–Parañaque Wetland Park",
    city: "Las Piñas / Parañaque",
    category: "waterfront",
    lat: 14.4958,
    lng: 120.9815,
    rating: 4.6,
    hours: "6:00 AM – 5:00 PM",
    fee: "Free",
    bestTime: "Early Morning",
    description: "Protected coastal wetland sanctuary along Manila Bay featuring mangrove forests, lagoons, mudflats, and migratory birdwatching trails.",
    tip: "Bring binoculars, water, and insect repellent. Confirm access rules before visiting.",
    tags: ["Birdwatching", "Mangroves", "Boardwalk", "Photography"],
    nearby: [
      { name: "CAVITEX Coastal Road", dist: "0.4 km" },
      { name: "Aseana City", dist: "3.1 km" },
      { name: "Entertainment City", dist: "3.6 km" }
    ],
    mainPhoto: "assets/wetland-main.jpg",
    gallery: [
      "assets/wetland-1.jpeg",
      "assets/wetland-2.jpg",
      "assets/wetland-3.jpg"
    ]
  },
  {
    id: "lamesa",
    name: "La Mesa Ecopark",
    city: "Quezon City",
    category: "eco",
    lat: 14.7128,
    lng: 121.0747,
    rating: 4.5,
    hours: "7:00 AM – 4:00 PM",
    fee: "₱20 – ₱50",
    bestTime: "Morning",
    description: "Shaded forest reserve around the La Mesa Watershed with picnic grounds, suspension bridges, zip lines, fishing lagoon, and biking loops.",
    tip: "Arrive before 9 AM on weekends to beat queues and enjoy cooler air beneath the canopy.",
    tags: ["Forest Trails", "Picnic Areas", "Bike Loops", "Lagoon"],
    nearby: [
      { name: "La Mesa Dam Viewdeck", dist: "0.6 km" },
      { name: "Fairview Terraces", dist: "2.9 km" },
      { name: "SM City Fairview", dist: "3.2 km" }
    ],
    mainPhoto: "assets/lamesa-main.png",
    gallery: [
      "assets/lamesa-1.png",
      "assets/lamesa-2.png",
      "assets/lamesa-3.png"
    ]
  },
  {
    id: "baywalk",
    name: "Manila Baywalk",
    city: "Manila City",
    category: "waterfront",
    lat: 14.5745,
    lng: 120.9793,
    rating: 4.4,
    hours: "Open 24 hrs",
    fee: "Free",
    bestTime: "Sunset",
    description: "Iconic seaside promenade stretching along Roxas Boulevard, known for sweeping Manila Bay sunsets, jogging lanes, and coastal breezes.",
    tip: "Head out around 5:00 PM for golden hour skies over the bay and evening lights along the boulevard.",
    tags: ["Sunset View", "Promenade", "Jogging", "Night Breeze"],
    nearby: [
      { name: "Rajah Sulayman Park", dist: "0.3 km" },
      { name: "Cultural Center of the Philippines", dist: "1.6 km" },
      { name: "Rizal Park", dist: "1.1 km" }
    ],
    mainPhoto: "assets/baywalk-main.jpg",
    gallery: [
      "assets/baywalk-1.jpg",
      "assets/baywalk-2.jpeg",
      "assets/baywalk-3.jpg"
    ]
  },
  {
    id: "intramuros",
    name: "Intramuros",
    city: "Manila City",
    category: "historical",
    lat: 14.5896,
    lng: 120.9747,
    rating: 4.8,
    hours: "8:00 AM – 6:00 PM",
    fee: "Free (museums ₱50–₱75)",
    bestTime: "Late Afternoon",
    description: "Historic walled city built during the Spanish colonial era, home to Fort Santiago, cobblestone streets, San Agustin Church, and Manila Cathedral.",
    tip: "Wear comfortable walking shoes or join a bamboo bike tour to cover the walls before dusk.",
    tags: ["Fort Santiago", "Cathedral", "Museums", "Cobblestones"],
    nearby: [
      { name: "Manila Cathedral", dist: "0.2 km" },
      { name: "San Agustin Church", dist: "0.4 km" },
      { name: "Fort Santiago", dist: "0.6 km" }
    ],
    mainPhoto: "assets/intramuros-main.jpg",
    gallery: [
      "assets/intramuros-1.jpg",
      "assets/intramuros-2.jpg",
      "assets/intramuros-3.jpg"
    ]
  },
  {
    id: "maybunga",
    name: "Maybunga Rainforest Park",
    city: "Pasig City",
    category: "eco",
    lat: 14.5761,
    lng: 121.0970,
    rating: 4.6,
    hours: "6:00 AM – 9:00 PM",
    fee: "Free entry",
    bestTime: "Morning / Late Afternoon",
    description: "Family-friendly urban park in Pasig offering botanical gardens, lagoon boating, mini zoo, skate park, amphitheater, and swimming pools.",
    tip: "Ideal for group outings; bring light snacks and check pool or ride ticket booths on arrival.",
    tags: ["Boating Lagoon", "Botanical Garden", "Family Park", "Playground"],
    nearby: [
      { name: "F. Legaspi Avenue", dist: "0.2 km" },
      { name: "Pasig City Hall", dist: "2.3 km" },
      { name: "C5 – Ortigas Junction", dist: "2.8 km" }
    ],
    mainPhoto: "assets/maybunga-main.jpg",
    gallery: [
      "assets/maybunga-1.jpeg",
      "assets/maybunga-2.jpg",
      "assets/maybunga-3.jpg"
    ]
  },
  {
    id: "moa",
    name: "SM Mall of Asia",
    city: "Pasay City",
    category: "mall",
    lat: 14.5352,
    lng: 120.9822,
    rating: 4.7,
    hours: "10:00 AM – 10:00 PM",
    fee: "Free entry",
    bestTime: "Afternoon to Night",
    description: "Massive bayside shopping and entertainment complex featuring retail wings, dining hubs, the Mall of Asia Arena, and Seaside Boulevard.",
    tip: "Visit Seaside Boulevard and the MOA Eye around sunset, then dine inside for indoor air conditioning.",
    tags: ["Shopping", "Seaside Dining", "MOA Eye", "Entertainment"],
    nearby: [
      { name: "SM by the Bay", dist: "0.3 km" },
      { name: "MOA Arena", dist: "0.4 km" },
      { name: "IKEA Pasay City", dist: "0.6 km" }
    ],
    mainPhoto: "assets/moa-main.jpg",
    gallery: [
      "assets/moa-1.jpg",
      "assets/moa-2.jpeg",
      "assets/moa-3.jpg"
    ]
  }
];

const CARTO_API_KEY = "cb1_5s21_1_31d075fd800811775f255316";

const TILE_LAYERS = {
  voyager: {
    url: `https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${CARTO_API_KEY}`,
    options: {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: "abcd",
      maxZoom: 20
    }
  },
  light: {
    url: `https://{s}.basemaps.cartocdn.com/rastertiles/light_all/{z}/{x}/{y}{r}.png?key=${CARTO_API_KEY}`,
    options: {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: "abcd",
      maxZoom: 20
    }
  },
  osm: {
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    options: { attribution: "&copy; OpenStreetMap contributors", maxZoom: 19 }
  },
  satellite: {
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    options: { attribution: "Tiles &copy; Esri", maxZoom: 18 }
  },
  terrain: {
    url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
    options: { attribution: "&copy; OpenTopoMap", maxZoom: 17 }
  }
};

const DEFAULT_ORIGIN = {
  label: "Pasig City Center",
  lat: 14.5764,
  lng: 121.0851
};

const PHILIPPINES_BOUNDS = [
  [4.2, 115.5], 
  [21.5, 127.5]
];

const MIN_MAP_ZOOM = 6;

const state = {
  map: null,
  activeTileLayer: null,
  markers: {},
  originMarker: null,
  routeLayer: null,
  tripLayer: null,
  tripDots: [],
  navMarker: null,
  measureLayer: null,
  measureDots: [],
  measurePoints: [],
  measuring: false,
  pickingOrigin: false,
  activeCategory: "all",
  sortBy: "distance",
  searchQuery: "",
  searchHits: [],
  searchIndex: -1,
  selectedDestId: null,
  origin: { ...DEFAULT_ORIGIN },
  routeMode: "drive",
  activeRoute: null,
  tripStops: loadTripStops(),
  savedIds: loadSavedIds(),
  lightbox: { destId: null, index: 0 },
  nav: {
    active: false,
    mode: "live",
    paused: false,
    follow: true,
    voice: true,
    speed: 1,
    progressKm: 0,
    lastTs: 0,
    rafId: null,
    watchId: null,
    accuracyCircle: null,
    hasFirstFix: false,
    lastLivePos: null,
    lastHeading: 0,
    lastRerouteTs: 0,
    rerouting: false,
    lastAccuracyWarnTs: 0,
    lastSpokenStep: -1,
    arrived: false,
    cumDist: []
  }
};

function isMobile() {
  return window.matchMedia("(max-width: 900px)").matches;
}

function encodeSvg(svg) {
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function makeLogoFallback() {
  return encodeSvg(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 110">
      <g transform="translate(278,10)">
        <path d="M0 4H54L68 18L54 32H0Z" fill="#1C7C3C" stroke="#FFFFFF" stroke-width="2.5" stroke-linejoin="round"/>
        <text x="29" y="24" text-anchor="middle" fill="#FFFFFF" font-family="Arial Black,sans-serif" font-size="18" font-weight="900">IN</text>
      </g>
      <text x="24" y="84" fill="#0038A8" font-family="Georgia,serif" font-style="italic" font-weight="900" font-size="56" letter-spacing="-1">METRO</text>
      <text x="228" y="84" fill="#CE1126" font-family="Georgia,serif" font-style="italic" font-weight="900" font-size="56" letter-spacing="-1">MANILA</text>
    </svg>`
  );
}

function makeBgFallback() {
  return encodeSvg(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 320" preserveAspectRatio="none">
      <path d="M0,320 L0,180 L18,180 L18,140 L48,136 L78,140 L78,200 L96,200 L96,178 L112,178 L112,155 L118,155 L118,130 L124,155 L130,178 L145,178 L145,195 L168,195 L168,108 L188,102 L188,68 L196,68 L196,102 L222,102 L222,188 L244,188 L244,150 L270,136 L270,96 L310,96 L342,108 L342,165 L358,165 L358,132 L396,132 L396,192 L416,192 L416,120 L446,72 L486,108 L486,175 L518,175 L518,138 L586,138 L586,184 L608,184 L608,140 L638,136 L668,140 L668,198 L692,198 L692,170 L708,170 L708,128 L716,128 L722,170 L748,170 L748,190 L768,190 L768,106 L788,102 L788,66 L796,66 L796,102 L826,102 L826,188 L852,188 L852,135 L874,98 L930,98 L948,112 L948,166 L964,166 L964,132 L1002,132 L1002,192 L1024,192 L1024,120 L1054,72 L1096,108 L1096,172 L1132,172 L1132,140 L1200,140 L1200,320 Z" fill="#FCD116"/>
    </svg>`
  );
}

function makePhotoPlaceholder(path, title, accent) {
  return encodeSvg(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0038A8"/>
          <stop offset="55%" stop-color="${accent}"/>
          <stop offset="100%" stop-color="#CE1126"/>
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#g)"/>
      <circle cx="530" cy="86" r="34" fill="#FCD116" opacity="0.9"/>
      <rect x="34" y="250" width="572" height="112" rx="14" fill="rgba(255,255,255,0.92)"/>
      <text x="58" y="294" fill="#0038A8" font-family="Segoe UI,sans-serif" font-size="24" font-weight="800">${escapeXml(title)}</text>
      <text x="58" y="330" fill="#CE1126" font-family="monospace" font-size="18" font-weight="700">${escapeXml(path)}</text>
    </svg>`
  );
}

function escapeXml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function bindImage(img, src, fallback) {
  img.dataset.fellBack = "";
  img.onerror = () => {
    if (img.dataset.fellBack === "1") return;
    img.dataset.fellBack = "1";
    img.src = fallback;
  };
  img.src = src;
}

function createPinSvg(category, width = 42, height = 52) {
  const fill = CATEGORIES[category].color;
  let glyph = "";
  if (category === "historical") {
    glyph = `
      <path d="M12.5 18.2L21 12.6L29.5 18.2Z" fill="#FFFFFF"/>
      <line x1="14.7" y1="20.4" x2="14.7" y2="25.6" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
      <line x1="18.9" y1="20.4" x2="18.9" y2="25.6" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
      <line x1="23.1" y1="20.4" x2="23.1" y2="25.6" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
      <line x1="27.3" y1="20.4" x2="27.3" y2="25.6" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
      <line x1="12.5" y1="27.8" x2="29.5" y2="27.8" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
    `;
  } else if (category === "waterfront") {
    glyph = `
      <path d="M12.2 16.2Q14.4 13.8 16.6 16.2T21 16.2T25.4 16.2T29.8 16.2" fill="none" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round"/>
      <path d="M12.2 20.8Q14.4 18.4 16.6 20.8T21 20.8T25.4 20.8T29.8 20.8" fill="none" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round"/>
      <path d="M12.2 25.4Q14.4 23 16.6 25.4T21 25.4T25.4 25.4T29.8 25.4" fill="none" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round"/>
    `;
  } else if (category === "mall") {
    glyph = `
      <rect x="13.5" y="17.8" width="6.4" height="10.2" rx="1" fill="#FFFFFF"/>
      <rect x="21.3" y="12.6" width="7" height="15.4" rx="1" fill="#FFFFFF"/>
      <rect x="14.9" y="19.6" width="1.5" height="1.6" fill="${fill}"/>
      <rect x="17.1" y="19.6" width="1.5" height="1.6" fill="${fill}"/>
      <rect x="14.9" y="22.3" width="1.5" height="1.6" fill="${fill}"/>
      <rect x="17.1" y="22.3" width="1.5" height="1.6" fill="${fill}"/>
      <rect x="14.9" y="25" width="1.5" height="1.6" fill="${fill}"/>
      <rect x="17.1" y="25" width="1.5" height="1.6" fill="${fill}"/>
      <rect x="22.8" y="14.4" width="1.6" height="1.6" fill="${fill}"/>
      <rect x="25.2" y="14.4" width="1.6" height="1.6" fill="${fill}"/>
      <rect x="22.8" y="17.1" width="1.6" height="1.6" fill="${fill}"/>
      <rect x="25.2" y="17.1" width="1.6" height="1.6" fill="${fill}"/>
      <rect x="22.8" y="19.8" width="1.6" height="1.6" fill="${fill}"/>
      <rect x="25.2" y="19.8" width="1.6" height="1.6" fill="${fill}"/>
      <rect x="22.8" y="22.5" width="1.6" height="1.6" fill="${fill}"/>
      <rect x="25.2" y="22.5" width="1.6" height="1.6" fill="${fill}"/>
      <rect x="22.8" y="25.2" width="1.6" height="1.6" fill="${fill}"/>
      <rect x="25.2" y="25.2" width="1.6" height="1.6" fill="${fill}"/>
      <line x1="12.2" y1="28.1" x2="29.8" y2="28.1" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>
    `;
  } else {
    glyph = `
      <path d="M15.4 26.5C14.6 20.9 18.2 15.5 26.6 14.3C25.8 22.5 20.9 26.2 15.4 26.5Z" fill="none" stroke="#FFFFFF" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M14 28C16.7 24.6 19.9 21.5 23.6 18.9" fill="none" stroke="#FFFFFF" stroke-width="1.9" stroke-linecap="round"/>
    `;
  }
  return `
    <svg width="${width}" height="${height}" viewBox="0 0 42 52" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 2.5C11.06 2.5 3 10.56 3 20.5C3 31.6 15.2 43.2 19.3 46.8C20.28 47.66 21.72 47.66 22.7 46.8C26.8 43.2 39 31.6 39 20.5C39 10.56 30.94 2.5 21 2.5Z" fill="${fill}" stroke="#FFFFFF" stroke-width="2.8" stroke-linejoin="round"/>
      ${glyph}
    </svg>
  `;
}

function getDestById(id) {
  return DESTINATIONS.find(d => d.id === id);
}

function loadSavedIds() {
  try {
    const raw = localStorage.getItem("imm_saved");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter(id => DESTINATIONS.some(d => d.id === id)) : [];
  } catch {
    return [];
  }
}

function saveIds() {
  try {
    localStorage.setItem("imm_saved", JSON.stringify(state.savedIds));
  } catch {}
}

function loadTripStops() {
  try {
    const raw = localStorage.getItem("imm_trip");
    if (!raw) return ["intramuros", "baywalk", "moa"];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(id => DESTINATIONS.some(d => d.id === id)) : ["intramuros", "baywalk", "moa"];
  } catch {
    return ["intramuros", "baywalk", "moa"];
  }
}

function saveTripStops() {
  try {
    localStorage.setItem("imm_trip", JSON.stringify(state.tripStops));
  } catch {}
}

function updateBadges() {
  const tripBadge = document.getElementById("trip-badge");
  const savedBadge = document.getElementById("saved-badge");
  tripBadge.textContent = state.tripStops.length || "";
  tripBadge.classList.toggle("visible", state.tripStops.length > 0);
  savedBadge.textContent = state.savedIds.length || "";
  savedBadge.classList.toggle("visible", state.savedIds.length > 0);
}

function showToast(msg) {
  const wrap = document.getElementById("toast-container");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatDist(km) {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1)} km`;
}

function formatDur(mins) {
  if (mins < 1) return "< 1 min";
  const rounded = Math.round(mins);
  if (rounded < 60) return `${rounded} min`;
  const h = Math.floor(rounded / 60);
  const m = rounded % 60;
  return m ? `${h} hr ${m} min` : `${h} hr`;
}

function estimateFare(km, mode) {
  if (mode === "walk" || mode === "bike") return "Free";
  if (mode === "commute") {
    const fare = Math.max(15, Math.round(13 + km * 2.2));
    return `₱${fare}–₱${fare + 18}`;
  }
  if (mode === "moto") {
    const fare = Math.max(50, Math.round(45 + km * 11));
    return `₱${fare}`;
  }
  const fuel = Math.max(25, Math.round(km * 7.5));
  return `₱${fuel} fuel`;
}

function speedForMode(mode) {
  const map = { drive: 26, moto: 34, commute: 18, bike: 14, walk: 4.8 };
  return map[mode] || 26;
}

function openMobileSidebar() {
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebar-backdrop");
  const btn = document.getElementById("btn-mobile-sidebar");
  sidebar.classList.add("open");
  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
  btn.setAttribute("aria-expanded", "true");
}

function closeMobileSidebar() {
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebar-backdrop");
  const btn = document.getElementById("btn-mobile-sidebar");
  sidebar.classList.remove("open");
  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
  btn.setAttribute("aria-expanded", "false");
}

function toggleMobileSidebar() {
  if (document.getElementById("sidebar").classList.contains("open")) {
    closeMobileSidebar();
  } else {
    openMobileSidebar();
  }
}

function toggleDesktopSidebar() {
  const ws = document.getElementById("workspace");
  const collapsed = ws.classList.toggle("sidebar-collapsed");
  const btn = document.getElementById("btn-desktop-sidebar");
  btn.setAttribute("aria-expanded", String(!collapsed));
  setTimeout(() => {
    if (state.map) state.map.invalidateSize();
  }, 270);
}

function invalidateMapSoon() {
  if (!state.map) return;
  requestAnimationFrame(() => state.map.invalidateSize());
}

function initSplash() {
  const splash = document.getElementById("splash-screen");
  const logoFallback = makeLogoFallback();
  bindImage(document.getElementById("splash-bg"), APP_ASSETS.bg, makeBgFallback());
  bindImage(document.getElementById("splash-logo"), APP_ASSETS.logo, logoFallback);
  bindImage(document.getElementById("nav-logo"), APP_ASSETS.logo, logoFallback);

  const dismiss = () => splash.classList.add("hidden");
  splash.addEventListener("click", dismiss, { once: true });
  setTimeout(dismiss, 1200);
}

function initMap() {
  state.map = L.map("map", {
    zoomControl: false,
    center: [14.575, 121.028],
    zoom: 11,
    minZoom: MIN_MAP_ZOOM,
    maxZoom: 20,
    maxBounds: PHILIPPINES_BOUNDS,
    maxBoundsViscosity: 1.0,
    worldCopyJump: false
  });

  setTileLayer("voyager");

  DESTINATIONS.forEach(dest => {
    const icon = L.divIcon({
      className: "pin-icon-wrap",
      html: `<div class="pin-marker" data-pin-id="${dest.id}">${createPinSvg(dest.category)}</div>`,
      iconSize: [42, 52],
      iconAnchor: [21, 49]
    });
    const marker = L.marker([dest.lat, dest.lng], { icon })
      .addTo(state.map)
      .bindTooltip(dest.name, {
        direction: "top",
        offset: [0, -48],
        className: "pin-tooltip"
      });
    marker.on("click", () => {
      if (state.measuring || state.pickingOrigin) return;
      selectDestination(dest.id, true);
    });
    state.markers[dest.id] = marker;
  });

  updateOriginMarker();

  state.map.on("click", e => {
    if (state.measuring) {
      addMeasurePoint(e.latlng);
      return;
    }
    if (state.pickingOrigin) {
      state.origin = {
        label: `Pinned (${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)})`,
        lat: e.latlng.lat,
        lng: e.latlng.lng
      };
      setPickMode(false);
      populateSelects();
      updateOriginMarker();
      renderDestinations();
      showToast("Start point updated");
      if (isMobile()) openMobileSidebar();
    }
  });

  state.map.on("dragstart", () => {
    if (state.nav.active && state.nav.follow) {
      state.nav.follow = false;
      document.getElementById("nav-recenter-btn").classList.remove("active");
    }
  });

  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(() => invalidateMapSoon());
    ro.observe(document.getElementById("map"));
  }
  window.addEventListener("resize", () => {
    invalidateMapSoon();
    if (!isMobile()) {
      const backdrop = document.getElementById("sidebar-backdrop");
      backdrop.classList.remove("open");
      backdrop.setAttribute("aria-hidden", "true");
    }
  });
}

function setTileLayer(key) {
  const cfg = TILE_LAYERS[key];
  if (!cfg) return;
  if (state.activeTileLayer) state.map.removeLayer(state.activeTileLayer);
  state.activeTileLayer = L.tileLayer(cfg.url, {
    ...cfg.options,
    noWrap: true
  }).addTo(state.map);

  const layerMaxZoom = cfg.options.maxZoom || 20;
  state.map.setMaxZoom(layerMaxZoom);
  if (state.map.getZoom() > layerMaxZoom) {
    state.map.setZoom(layerMaxZoom);
  }

  document.querySelectorAll(".layer-opt").forEach(btn => {
    const active = btn.dataset.layer === key;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-checked", String(active));
  });
}

function getSelectedOrigin() {
  const originSel = document.getElementById("origin-select");
  if (originSel && originSel.value && originSel.value !== "custom") {
    const d = getDestById(originSel.value);
    if (d) return { label: d.name, lat: d.lat, lng: d.lng };
  }
  return state.origin;
}

function updateOriginMarker() {
  if (state.originMarker) state.map.removeLayer(state.originMarker);
  const pt = getSelectedOrigin();
  const icon = L.divIcon({
    className: "pin-icon-wrap",
    html: `<div class="origin-dot"></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9]
  });
  state.originMarker = L.marker([pt.lat, pt.lng], { icon })
    .addTo(state.map)
    .bindTooltip(pt.label, {
      direction: "top",
      offset: [0, -12],
      className: "pin-tooltip"
    });
}

function renderCategoryFilters() {
  const row = document.getElementById("category-filters");
  row.innerHTML = "";
  const all = document.createElement("button");
  all.type = "button";
  all.className = "cat-chip" + (state.activeCategory === "all" ? " active" : "");
  all.textContent = "All";
  all.addEventListener("click", () => setCategoryFilter("all"));
  row.appendChild(all);

  Object.entries(CATEGORIES).forEach(([key, cat]) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cat-chip" + (state.activeCategory === key ? " active" : "");
    btn.textContent = cat.label;
    btn.addEventListener("click", () => setCategoryFilter(key));
    row.appendChild(btn);
  });
}

function renderLegend() {
  const box = document.getElementById("map-legend");
  box.innerHTML = "";
  Object.entries(CATEGORIES).forEach(([key, cat]) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "legend-item";
    if (state.activeCategory === key) btn.classList.add("active");
    if (state.activeCategory !== "all" && state.activeCategory !== key) btn.classList.add("muted");
    btn.innerHTML = `<span class="legend-pin">${createPinSvg(key, 20, 24)}</span><span>${cat.label}</span>`;
    btn.addEventListener("click", () => {
      const next = state.activeCategory === key ? "all" : key;
      setCategoryFilter(next);
    });
    box.appendChild(btn);
  });
}

function setCategoryFilter(catKey) {
  state.activeCategory = catKey;
  renderCategoryFilters();
  renderLegend();
  renderDestinations();
  DESTINATIONS.forEach(dest => {
    const marker = state.markers[dest.id];
    const show = catKey === "all" || dest.category === catKey;
    if (show) {
      if (!state.map.hasLayer(marker)) marker.addTo(state.map);
    } else if (state.map.hasLayer(marker)) {
      state.map.removeLayer(marker);
    }
  });
}

function renderDestinations() {
  const list = document.getElementById("dest-list");
  const countEl = document.getElementById("places-count");
  list.innerHTML = "";
  const q = state.searchQuery.trim().toLowerCase();
  const origin = getSelectedOrigin();

  const filtered = DESTINATIONS.filter(d => {
    const catOk = state.activeCategory === "all" || d.category === state.activeCategory;
    const qOk =
      !q ||
      d.name.toLowerCase().includes(q) ||
      d.city.toLowerCase().includes(q) ||
      d.tags.some(t => t.toLowerCase().includes(q));
    return catOk && qOk;
  });

  filtered.sort((a, b) => {
    if (state.sortBy === "rating") return b.rating - a.rating;
    if (state.sortBy === "name") return a.name.localeCompare(b.name);
    const da = haversineKm(origin.lat, origin.lng, a.lat, a.lng);
    const db = haversineKm(origin.lat, origin.lng, b.lat, b.lng);
    return da - db;
  });

  countEl.textContent = `${filtered.length} ${filtered.length === 1 ? "place" : "places"}`;

  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.innerHTML = `<span>No matching places</span>`;
    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "btn-outline btn-sm";
    resetBtn.textContent = "Reset Filters";
    resetBtn.addEventListener("click", () => {
      document.getElementById("search-input").value = "";
      state.searchQuery = "";
      document.getElementById("search-clear").classList.remove("visible");
      setCategoryFilter("all");
    });
    empty.appendChild(resetBtn);
    list.appendChild(empty);
    return;
  }

  filtered.forEach(dest => list.appendChild(buildDestCard(dest)));
}

function renderSaved() {
  const list = document.getElementById("saved-list");
  list.innerHTML = "";
  const saved = DESTINATIONS.filter(d => state.savedIds.includes(d.id));
  if (!saved.length) {
    list.innerHTML = `<div class="empty-state">No saved places yet</div>`;
    return;
  }
  saved.forEach(dest => list.appendChild(buildDestCard(dest)));
}

function buildDestCard(dest) {
  const card = document.createElement("div");
  card.className = "dest-card" + (state.selectedDestId === dest.id ? " active" : "");
  const cat = CATEGORIES[dest.category];
  const origin = getSelectedOrigin();
  const dist = haversineKm(origin.lat, origin.lng, dest.lat, dest.lng);
  const isSaved = state.savedIds.includes(dest.id);

  card.innerHTML = `
    <div class="dest-card-top">
      <img class="dest-thumb" alt="${escapeXml(dest.name)}">
      <div class="dest-info">
        <div class="dest-title">${dest.name}</div>
        <div class="dest-meta">
          <span class="dest-cat-pill" style="background:${cat.color}">${cat.label}</span>
          <span>${dest.city}</span>
        </div>
        <div class="dest-meta">
          <span>&#9733; ${dest.rating.toFixed(1)}</span>
          <span>&bull;</span>
          <span>${formatDist(dist)} away</span>
        </div>
      </div>
    </div>
    <div class="dest-card-actions">
      <button type="button" class="btn-xs primary" data-action="route">Route</button>
      <button type="button" class="btn-xs" data-action="trip">Add to Trip</button>
      <button type="button" class="btn-xs ${isSaved ? "saved" : ""}" data-action="save">${isSaved ? "Saved" : "Save"}</button>
    </div>
  `;

  bindImage(card.querySelector(".dest-thumb"), dest.mainPhoto, makePhotoPlaceholder(dest.mainPhoto, dest.name, cat.color));

  card.addEventListener("click", () => selectDestination(dest.id, true));
  card.querySelector('[data-action="route"]').addEventListener("click", e => {
    e.stopPropagation();
    routeToDestination(dest.id);
  });
  card.querySelector('[data-action="trip"]').addEventListener("click", e => {
    e.stopPropagation();
    addToTrip(dest.id);
  });
  card.querySelector('[data-action="save"]').addEventListener("click", e => {
    e.stopPropagation();
    toggleSave(dest.id);
  });
  return card;
}

function selectDestination(id, openDrawer = false) {
  const dest = getDestById(id);
  if (!dest) return;
  state.selectedDestId = id;
  document.querySelectorAll(".pin-marker").forEach(el => {
    el.classList.toggle("active", el.dataset.pinId === id);
  });
  renderDestinations();
  renderSaved();
  if (!state.map.hasLayer(state.markers[id])) {
    setCategoryFilter("all");
  }
  if (isMobile()) closeMobileSidebar();
  state.map.flyTo([dest.lat, dest.lng], Math.max(state.map.getZoom(), 14), { duration: 0.7 });
  if (openDrawer) openDetailDrawer(id);
}

function openDetailDrawer(id) {
  const dest = getDestById(id);
  if (!dest) return;
  const cat = CATEGORIES[dest.category];
  const heroImg = document.getElementById("detail-main-img");
  bindImage(heroImg, dest.mainPhoto, makePhotoPlaceholder(dest.mainPhoto, dest.name, cat.color));
  heroImg.onclick = () => openLightbox(dest.id, 0);

  const badge = document.getElementById("detail-cat-badge");
  badge.textContent = cat.label;
  badge.style.background = cat.color;

  document.getElementById("detail-title").textContent = dest.name;
  document.getElementById("detail-city").textContent = dest.city;
  document.getElementById("detail-rating").textContent = `★ ${dest.rating.toFixed(1)}`;
  document.getElementById("detail-hours").textContent = dest.hours;
  document.getElementById("detail-fee").textContent = dest.fee;
  document.getElementById("detail-best").textContent = dest.bestTime;
  document.getElementById("detail-desc").textContent = dest.description;
  document.getElementById("detail-tip").textContent = dest.tip;

  const saveBtn = document.getElementById("detail-save-btn");
  saveBtn.classList.toggle("saved", state.savedIds.includes(dest.id));

  const gallery = document.getElementById("detail-gallery");
  gallery.innerHTML = "";
  dest.gallery.forEach((src, i) => {
    const thumb = document.createElement("img");
    thumb.className = "gallery-thumb";
    thumb.alt = `${dest.name} ${i + 1}`;
    bindImage(thumb, src, makePhotoPlaceholder(src, `${dest.name} (${i + 1})`, cat.color));
    thumb.addEventListener("click", () => openLightbox(dest.id, i + 1));
    gallery.appendChild(thumb);
  });

  const tags = document.getElementById("detail-tags");
  tags.innerHTML = dest.tags.map(t => `<span class="tag-pill">${t}</span>`).join("");

  const nearby = document.getElementById("detail-nearby");
  nearby.innerHTML = dest.nearby
    .map(n => `<div class="nearby-item"><span>${n.name}</span><span class="nearby-dist">${n.dist}</span></div>`)
    .join("");

  const drawer = document.getElementById("detail-drawer");
  drawer.style.transform = "";
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  document.getElementById("map-stage").classList.add("drawer-open");
  document.querySelector(".detail-body")?.scrollTo(0, 0);
}

function closeDetailDrawer() {
  const drawer = document.getElementById("detail-drawer");
  drawer.style.transform = "";
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  document.getElementById("map-stage").classList.remove("drawer-open");
}

function openLightbox(destId, startIndex) {
  state.lightbox.destId = destId;
  state.lightbox.index = startIndex;
  updateLightboxView();
  document.getElementById("lightbox").classList.add("open");
}

function updateLightboxView() {
  const dest = getDestById(state.lightbox.destId);
  if (!dest) return;
  const photos = [dest.mainPhoto, ...dest.gallery];
  const idx = ((state.lightbox.index % photos.length) + photos.length) % photos.length;
  state.lightbox.index = idx;
  const src = photos[idx];
  const cat = CATEGORIES[dest.category];
  bindImage(document.getElementById("lb-img"), src, makePhotoPlaceholder(src, dest.name, cat.color));
  document.getElementById("lb-caption").textContent = dest.name;
  document.getElementById("lb-counter").textContent = `${idx + 1} / ${photos.length}`;
}

function navigateLightbox(dir) {
  state.lightbox.index += dir;
  updateLightboxView();
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
}

function toggleSave(id) {
  const idx = state.savedIds.indexOf(id);
  if (idx >= 0) {
    state.savedIds.splice(idx, 1);
    showToast("Removed from saved");
  } else {
    state.savedIds.push(id);
    showToast("Saved place");
  }
  saveIds();
  updateBadges();
  renderDestinations();
  renderSaved();
  if (state.selectedDestId === id) {
    document.getElementById("detail-save-btn").classList.toggle("saved", state.savedIds.includes(id));
  }
}

function switchTab(tabName) {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll(".panel").forEach(panel => {
    panel.classList.toggle("active", panel.id === `panel-${tabName}`);
  });
  if (isMobile()) {
    openMobileSidebar();
  } else {
    const ws = document.getElementById("workspace");
    if (ws.classList.contains("sidebar-collapsed")) {
      toggleDesktopSidebar();
    }
  }
}

function populateSelects() {
  const originSel = document.getElementById("origin-select");
  const destSel = document.getElementById("dest-select");
  const prevOrigin = originSel.value || "custom";
  const prevDest = destSel.value || DESTINATIONS[3].id;

  originSel.innerHTML = "";
  const customOpt = document.createElement("option");
  customOpt.value = "custom";
  customOpt.textContent = state.origin.label;
  originSel.appendChild(customOpt);

  DESTINATIONS.forEach(d => {
    const o = document.createElement("option");
    o.value = d.id;
    o.textContent = d.name;
    originSel.appendChild(o);
  });
  originSel.value = prevOrigin === "custom" || getDestById(prevOrigin) ? prevOrigin : "custom";

  destSel.innerHTML = "";
  DESTINATIONS.forEach(d => {
    const o = document.createElement("option");
    o.value = d.id;
    o.textContent = d.name;
    destSel.appendChild(o);
  });
  destSel.value = prevDest;
}

function routeToDestination(destId) {
  closeDetailDrawer();
  switchTab("directions");
  document.getElementById("dest-select").value = destId;
  calculateRoute();
}

function getBearing(a, b) {
  const lat1 = (a[0] * Math.PI) / 180;
  const lat2 = (b[0] * Math.PI) / 180;
  const dLng = ((b[1] - a[1]) * Math.PI) / 180;
  const y = Math.sin(dLng) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

function cardinalDir(deg) {
  const dirs = ["north", "northeast", "east", "southeast", "south", "southwest", "west", "northwest"];
  return dirs[Math.round(deg / 45) % 8];
}

function turnSymbol(text) {
  const t = text.toLowerCase();
  if (t.includes("arrive") || t.includes("destination")) return "★";
  if (t.includes("u-turn")) return "↶";
  if (t.includes("left")) return "↰";
  if (t.includes("right")) return "↱";
  if (t.includes("roundabout")) return "↻";
  return "↑";
}

function formatOsrmStep(step) {
  const type = step.maneuver.type || "";
  const mod = step.maneuver.modifier || "";
  const street = step.name ? ` onto ${step.name}` : "";
  if (type === "depart") return `Head ${mod || "forward"}${street}`;
  if (type === "arrive") return "Arrive at destination";
  if (type === "roundabout") return `Take roundabout exit${street}`;
  if (type === "turn") return `Turn ${mod || "ahead"}${street}`;
  if (type === "new name" || type === "continue") return `Continue ${mod || "straight"}${street}`;
  return `Proceed ${mod || "ahead"}${street}`;
}

async function fetchRoute(waypoints, mode) {
  const profile = mode === "walk" ? "foot" : mode === "bike" ? "cycling" : "driving";
  const coordStr = waypoints.map(p => `${p.lng.toFixed(5)},${p.lat.toFixed(5)}`).join(";");
  const url = `https://router.project-osrm.org/route/v1/${profile}/${coordStr}?overview=full&geometries=geojson&steps=true`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error("osrm");
    const data = await res.json();
    if (!data.routes || !data.routes.length) throw new Error("empty");
    const route = data.routes[0];
    const coords = route.geometry.coordinates.map(c => [c[1], c[0]]);
    const distKm = route.distance / 1000;
    let durMin = route.duration / 60;
    if (mode === "moto") durMin *= 0.78;
    if (mode === "commute") durMin = Math.max(durMin * 1.45, (distKm / 17) * 60 + 8);
    if (mode === "walk") durMin = (distKm / 4.8) * 60;
    if (mode === "bike") durMin = (distKm / 14) * 60;

    const steps = [];
    route.legs.forEach(leg => {
      leg.steps.forEach(step => {
        steps.push({
          text: formatOsrmStep(step),
          distKm: step.distance / 1000,
          latlng: [step.maneuver.location[1], step.maneuver.location[0]]
        });
      });
    });

    return { coords, distKm, durMin, steps, source: "OSRM Road" };
  } catch {
    clearTimeout(timer);
    return buildFallbackRoute(waypoints, mode);
  }
}

function buildFallbackRoute(waypoints, mode) {
  const coords = [];
  const steps = [];
  let totalKm = 0;

  for (let i = 0; i < waypoints.length - 1; i++) {
    const a = waypoints[i];
    const b = waypoints[i + 1];
    const segKm = haversineKm(a.lat, a.lng, b.lat, b.lng) * 1.24;
    totalKm += segKm;
    const bearing = getBearing([a.lat, a.lng], [b.lat, b.lng]);
    const dir = cardinalDir(bearing);
    steps.push({
      text: i === 0 ? `Head ${dir} toward ${b.label}` : `Continue ${dir} to ${b.label}`,
      distKm: segKm * 0.55,
      latlng: [a.lat, a.lng]
    });

    const parts = 14;
    const midBend = (i % 2 === 0 ? 1 : -1) * Math.min(0.012, segKm * 0.0012);
    for (let s = 0; s <= parts; s++) {
      if (i > 0 && s === 0) continue;
      const t = s / parts;
      const arc = Math.sin(t * Math.PI) * midBend;
      coords.push([a.lat + (b.lat - a.lat) * t + arc, a.lng + (b.lng - a.lng) * t - arc * 0.7]);
    }

    const midIdx = Math.max(1, coords.length - 6);
    steps.push({
      text: `Stay on main corridor toward ${b.label}`,
      distKm: segKm * 0.45,
      latlng: coords[midIdx]
    });
  }

  const end = waypoints[waypoints.length - 1];
  steps.push({ text: `Arrive at ${end.label}`, distKm: 0, latlng: [end.lat, end.lng] });
  const speed = speedForMode(mode);
  const durMin = (totalKm / speed) * 60 + (mode === "commute" ? 6 : 0);
  return { coords, distKm: totalKm, durMin, steps, source: "Estimated" };
}

function clearRouteLayer() {
  if (state.routeLayer) {
    state.map.removeLayer(state.routeLayer);
    state.routeLayer = null;
  }
}

function clearActiveRoute() {
  stopNavigation(false);
  clearRouteLayer();
  state.activeRoute = null;
  document.getElementById("route-summary").classList.add("hidden");
  document.getElementById("steps-list").innerHTML = "";
}

function clearTripLayer() {
  if (state.tripLayer) {
    state.map.removeLayer(state.tripLayer);
    state.tripLayer = null;
  }
  state.tripDots.forEach(m => state.map.removeLayer(m));
  state.tripDots = [];
}

function drawRouteOnMap(coords, mode, shouldFit = true) {
  clearRouteLayer();
  clearTripLayer();
  const group = L.featureGroup();
  const dash = mode === "walk" ? "4 9" : mode === "commute" ? "10 7" : null;
  L.polyline(coords, { color: "#FFFFFF", weight: 10, opacity: 0.95 }).addTo(group);
  L.polyline(coords, { color: "#0038A8", weight: 6, opacity: 0.95, dashArray: dash }).addTo(group);
  group.addTo(state.map);
  state.routeLayer = group;
  if (shouldFit) {
    state.map.fitBounds(group.getBounds(), { padding: [56, 56] });
  }
}

function drawTripDots() {
  state.tripDots.forEach(m => state.map.removeLayer(m));
  state.tripDots = [];
  state.tripStops.forEach((id, i) => {
    const d = getDestById(id);
    if (!d) return;
    const icon = L.divIcon({
      className: "pin-icon-wrap",
      html: `<div class="waypoint-dot">${i + 1}</div>`,
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });
    state.tripDots.push(L.marker([d.lat, d.lng], { icon, zIndexOffset: 600 }).addTo(state.map));
  });
}

function computeCumDist(coords) {
  const arr = [0];
  let sum = 0;
  for (let i = 1; i < coords.length; i++) {
    sum += haversineKm(coords[i - 1][0], coords[i - 1][1], coords[i][0], coords[i][1]);
    arr.push(sum);
  }
  return arr;
}

function interpolateAlongRoute(coords, cumDist, targetKm) {
  const total = cumDist[cumDist.length - 1];
  if (targetKm <= 0) return { pos: coords[0], heading: getBearing(coords[0], coords[1] || coords[0]) };
  if (targetKm >= total) {
    const n = coords.length;
    return { pos: coords[n - 1], heading: getBearing(coords[Math.max(0, n - 2)], coords[n - 1]) };
  }
  for (let i = 1; i < cumDist.length; i++) {
    if (cumDist[i] >= targetKm) {
      const seg = cumDist[i] - cumDist[i - 1] || 0.0001;
      const t = (targetKm - cumDist[i - 1]) / seg;
      const a = coords[i - 1];
      const b = coords[i];
      return {
        pos: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t],
        heading: getBearing(a, b)
      };
    }
  }
  return { pos: coords[0], heading: 0 };
}

function findNearestRouteProgress(lat, lng, coords, cumDist) {
  if (coords.length < 2) {
    return { alongKm: 0, offRouteKm: haversineKm(lat, lng, coords[0][0], coords[0][1]) };
  }
  let bestDistKm = Infinity;
  let bestAlongKm = 0;
  const cosLat = Math.cos((lat * Math.PI) / 180);
  const kx = 111.32 * cosLat;
  const ky = 110.574;

  for (let i = 0; i < coords.length - 1; i++) {
    const a = coords[i];
    const b = coords[i + 1];
    const ax = (a[1] - lng) * kx;
    const ay = (a[0] - lat) * ky;
    const bx = (b[1] - lng) * kx;
    const by = (b[0] - lat) * ky;
    const dx = bx - ax;
    const dy = by - ay;
    const lenSq = dx * dx + dy * dy;
    let t = 0;
    if (lenSq > 0) {
      t = Math.max(0, Math.min(1, -(ax * dx + ay * dy) / lenSq));
    }
    const px = ax + t * dx;
    const py = ay + t * dy;
    const dKm = Math.sqrt(px * px + py * py);
    if (dKm < bestDistKm) {
      bestDistKm = dKm;
      bestAlongKm = cumDist[i] + t * (cumDist[i + 1] - cumDist[i]);
    }
  }
  return { alongKm: bestAlongKm, offRouteKm: bestDistKm };
}

async function calculateRoute() {
  const destId = document.getElementById("dest-select").value;
  const dest = getDestById(destId);
  if (!dest) return;

  const startPt = getSelectedOrigin();

  if (haversineKm(startPt.lat, startPt.lng, dest.lat, dest.lng) < 0.08) {
    showToast("Pick a different start or destination");
    return;
  }

  const calcBtn = document.getElementById("route-calc-btn");
  calcBtn.textContent = "Routing...";
  calcBtn.disabled = true;
  const route = await fetchRoute([startPt, { label: dest.name, lat: dest.lat, lng: dest.lng }], state.routeMode);
  calcBtn.textContent = "Get Route";
  calcBtn.disabled = false;

  state.activeRoute = { ...route, mode: state.routeMode, destName: dest.name, isTrip: false };
  drawRouteOnMap(route.coords, state.routeMode, true);
  renderRouteSummary(state.activeRoute);
  renderSteps(route.steps);
}

function renderRouteSummary(route) {
  document.getElementById("route-summary").classList.remove("hidden");
  document.getElementById("route-eta").textContent = formatDur(route.durMin);
  document.getElementById("route-dist").textContent = formatDist(route.distKm);
  document.getElementById("route-fare").textContent = estimateFare(route.distKm, route.mode);
  document.getElementById("route-source").textContent = route.source;
  const hr = new Date().getHours();
  const traffic = (hr >= 7 && hr <= 9) || (hr >= 17 && hr <= 20) ? "Heavy" : hr >= 11 && hr <= 15 ? "Light" : "Moderate";
  document.getElementById("route-traffic").textContent = traffic;
}

function renderSteps(steps) {
  const list = document.getElementById("steps-list");
  list.innerHTML = "";
  steps.forEach((step, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "step-item";
    btn.dataset.stepIdx = idx;
    btn.innerHTML = `
      <span class="step-icon">${turnSymbol(step.text)}</span>
      <span class="step-body">
        <div class="step-text">${step.text}</div>
        <div class="step-dist">${step.distKm > 0 ? formatDist(step.distKm) : "Destination"}</div>
      </span>
    `;
    btn.addEventListener("click", () => {
      if (isMobile()) closeMobileSidebar();
      state.map.flyTo(step.latlng, 16, { duration: 0.5 });
      document.querySelectorAll(".step-item").forEach(el => el.classList.remove("active"));
      btn.classList.add("active");
    });
    list.appendChild(btn);
  });
}

function speakText(text) {
  if (!state.nav.voice || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1.02;
    window.speechSynthesis.speak(utter);
  } catch {}
}

function buildNavMarkerIcon(heading) {
  return L.divIcon({
    className: "pin-icon-wrap",
    html: `<div class="nav-arrow-marker" style="transform:rotate(${heading}deg)">
      <svg width="34" height="34" viewBox="0 0 36 36">
        <circle cx="18" cy="18" r="16" fill="#0038A8" stroke="#FFFFFF" stroke-width="2.5"/>
        <polygon points="18,7 26,25 18,21 10,25" fill="#FCD116"/>
      </svg>
    </div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17]
  });
}

function updateNavHud(ratio, remKm, remMin, steps) {
  const route = state.activeRoute;
  document.getElementById("nav-rem-dist").textContent = formatDist(remKm);
  document.getElementById("nav-eta").textContent = formatDur(remMin);
  document.getElementById("nav-progress-fill").style.width = `${(ratio * 100).toFixed(1)}%`;

  if (!steps.length) return;
  let accKm = 0;
  let activeIdx = Math.max(0, steps.length - 1);
  let distToTurn = 0;
  for (let i = 0; i < steps.length; i++) {
    accKm += steps[i].distKm;
    if (ratio * route.distKm <= accKm || i === steps.length - 1) {
      activeIdx = i;
      distToTurn = Math.max(0, accKm - ratio * route.distKm);
      break;
    }
  }

  const step = steps[activeIdx];
  if (step) {
    document.getElementById("nav-instr").textContent = step.text;
    document.getElementById("nav-arrow").textContent = turnSymbol(step.text);
    document.getElementById("nav-turn-dist").textContent = distToTurn > 0.02 ? `In ${formatDist(distToTurn)}` : "Now";
    if (activeIdx !== state.nav.lastSpokenStep) {
      state.nav.lastSpokenStep = activeIdx;
      speakText(step.text);
    }
  }
}

function startNavigation(routeOverride = null, modeOverride = "live") {
  const route = routeOverride || state.activeRoute;
  if (!route || !route.coords.length) {
    showToast("Calculate a route first");
    return;
  }
  const keepVoice = state.nav.voice;
  const keepSpeed = state.nav.speed;
  const mode = modeOverride === "demo" ? "demo" : "live";

  stopNavigation(false);
  state.activeRoute = route;
  drawRouteOnMap(route.coords, route.mode || "drive", true);
  if (route.isTrip) drawTripDots();
  closeDetailDrawer();
  closeMobileSidebar();

  const cumDist = computeCumDist(route.coords);
  const init = interpolateAlongRoute(route.coords, cumDist, 0);

  state.nav = {
    active: true,
    mode,
    paused: false,
    follow: true,
    voice: keepVoice,
    speed: keepSpeed,
    progressKm: 0,
    lastTs: performance.now(),
    rafId: null,
    watchId: null,
    accuracyCircle: null,
    hasFirstFix: false,
    lastLivePos: null,
    lastHeading: init.heading,
    lastRerouteTs: 0,
    rerouting: false,
    lastAccuracyWarnTs: 0,
    lastSpokenStep: -1,
    arrived: false,
    cumDist
  };

  document.getElementById("nav-hud").classList.add("open");
  document.getElementById("map-stage").classList.add("nav-active");
  document.getElementById("nav-recenter-btn").classList.add("active");
  state.navMarker = L.marker(init.pos, { icon: buildNavMarkerIcon(init.heading), zIndexOffset: 1000 }).addTo(state.map);

  if (mode === "demo") {
    document.getElementById("nav-play-btn").textContent = "Pause";
    document.getElementById("nav-speed-btn").textContent = `${state.nav.speed}x`;
    state.map.setView(init.pos, 15);
    speakText(`Starting demo navigation to ${route.destName}`);
    state.nav.rafId = requestAnimationFrame(tickNavigation);
  } else {
    document.getElementById("nav-play-btn").textContent = "Pause GPS";
    document.getElementById("nav-speed-btn").textContent = "Demo";
    document.getElementById("nav-rem-dist").textContent = formatDist(route.distKm);
    document.getElementById("nav-eta").textContent = formatDur(route.durMin);
    document.getElementById("nav-progress-fill").style.width = "0%";
    speakText(`Starting live GPS navigation to ${route.destName}`);
    startLiveGpsWatch();
  }
}

function startLiveGpsWatch() {
  if (!navigator.geolocation) {
    showToast("GPS not supported in this browser — switching to Demo");
    state.nav.speed = 1;
    startNavigation(state.activeRoute, "demo");
    return;
  }
  if (state.nav.watchId !== null) {
    navigator.geolocation.clearWatch(state.nav.watchId);
    state.nav.watchId = null;
  }
  document.getElementById("nav-turn-dist").textContent = "Live GPS";
  document.getElementById("nav-instr").textContent = "Waiting for GPS signal...";
  state.nav.watchId = navigator.geolocation.watchPosition(
    onLiveGpsUpdate,
    onLiveGpsError,
    { enableHighAccuracy: true, maximumAge: 1000, timeout: 15000 }
  );
}

function onLiveGpsUpdate(pos) {
  if (!state.nav.active || state.nav.mode !== "live" || state.nav.paused || state.nav.arrived) return;

  const { latitude: lat, longitude: lng, accuracy, heading, speed } = pos.coords;
  const hasAccuracy = Number.isFinite(accuracy);
  const accurateEnough = hasAccuracy && accuracy <= 60;
  const route = state.activeRoute;
  if (!route || !route.coords.length) return;

  let useHeading = state.nav.lastHeading;
  if (Number.isFinite(heading) && (speed === null || speed === undefined || speed > 0.5)) {
    useHeading = heading;
    state.nav.lastLivePos = [lat, lng];
  } else if (state.nav.lastLivePos) {
    const movedKm = haversineKm(state.nav.lastLivePos[0], state.nav.lastLivePos[1], lat, lng);
    if (movedKm >= 0.005) {
      useHeading = getBearing(state.nav.lastLivePos, [lat, lng]);
      state.nav.lastLivePos = [lat, lng];
    }
  } else {
    state.nav.lastLivePos = [lat, lng];
  }
  state.nav.lastHeading = useHeading;

  if (state.navMarker) {
    state.navMarker.setLatLng([lat, lng]);
    state.navMarker.setIcon(buildNavMarkerIcon(useHeading));
  }

  const radiusM = Math.max(5, Math.min(hasAccuracy ? accuracy : 25, 1000));
  if (!state.nav.accuracyCircle) {
    state.nav.accuracyCircle = L.circle([lat, lng], {
      radius: radiusM,
      color: "#0038A8",
      weight: 1,
      opacity: 0.45,
      fillColor: "#0038A8",
      fillOpacity: 0.12,
      interactive: false
    }).addTo(state.map);
  } else {
    state.nav.accuracyCircle.setLatLng([lat, lng]);
    state.nav.accuracyCircle.setRadius(radiusM);
  }

  if (state.nav.follow) {
    if (!state.nav.hasFirstFix) {
      state.nav.hasFirstFix = true;
      state.map.setView([lat, lng], 16, { animate: true });
    } else {
      state.map.panTo([lat, lng], { animate: true });
    }
  } else if (!state.nav.hasFirstFix) {
    state.nav.hasFirstFix = true;
  }

  if (hasAccuracy && accuracy > 150 && Date.now() - state.nav.lastAccuracyWarnTs > 20000) {
    state.nav.lastAccuracyWarnTs = Date.now();
    showToast(`Weak GPS signal (±${Math.round(accuracy)} m). Move outdoors for better accuracy.`);
  }

  const destCoords = route.coords[route.coords.length - 1];
  const distToDestKm = haversineKm(lat, lng, destCoords[0], destCoords[1]);
  if (accurateEnough && distToDestKm <= 0.04) {
    state.nav.arrived = true;
    if (state.nav.watchId !== null) {
      navigator.geolocation.clearWatch(state.nav.watchId);
      state.nav.watchId = null;
    }
    updateNavHud(1, 0, 0, route.steps || []);
    document.getElementById("nav-turn-dist").textContent = "Arrived";
    document.getElementById("nav-instr").textContent = `Arrived at ${route.destName}`;
    document.getElementById("nav-play-btn").textContent = "Restart GPS";
    showToast(`Arrived at ${route.destName}`);
    speakText(`You have arrived at ${route.destName}`);
    return;
  }

  const totalGeoKm = state.nav.cumDist[state.nav.cumDist.length - 1] || 0.001;
  const { alongKm, offRouteKm } = findNearestRouteProgress(lat, lng, route.coords, state.nav.cumDist);
  state.nav.progressKm = alongKm;

  if (
    !route.isTrip &&
    accurateEnough &&
    offRouteKm > 0.15 &&
    !state.nav.rerouting &&
    Date.now() - state.nav.lastRerouteTs > 20000
  ) {
    state.nav.rerouting = true;
    state.nav.lastRerouteTs = Date.now();
    showToast("Off route — recalculating...");
    fetchRoute(
      [
        { label: "My Location", lat, lng },
        { label: route.destName, lat: destCoords[0], lng: destCoords[1] }
      ],
      route.mode || "drive"
    )
      .then(newRoute => {
        state.nav.rerouting = false;
        if (!state.nav.active || state.nav.mode !== "live" || state.nav.arrived) return;
        state.activeRoute = { ...newRoute, mode: route.mode || "drive", destName: route.destName, isTrip: false };
        drawRouteOnMap(newRoute.coords, state.activeRoute.mode, false);
        state.nav.cumDist = computeCumDist(newRoute.coords);
        state.nav.progressKm = 0;
        state.nav.lastSpokenStep = -1;
        renderRouteSummary(state.activeRoute);
        renderSteps(newRoute.steps);
        updateNavHud(0, newRoute.distKm, newRoute.durMin, newRoute.steps || []);
      })
      .catch(() => {
        state.nav.rerouting = false;
      });
    return;
  }

  const ratio = Math.max(0, Math.min(1, alongKm / totalGeoKm));
  const remKm = Math.max(0, route.distKm * (1 - ratio));
  const remMin = Math.max(0, route.durMin * (1 - ratio));
  updateNavHud(ratio, remKm, remMin, route.steps || []);
}

function onLiveGpsError(err) {
  if (!state.nav.active || state.nav.mode !== "live") return;
  if (err.code === 1) {
    showToast("Location blocked. Allow GPS (HTTPS or localhost) or tap Demo.");
    document.getElementById("nav-turn-dist").textContent = "GPS Blocked";
    document.getElementById("nav-instr").textContent = "Allow location access in your browser, or tap Demo.";
    if (state.nav.watchId !== null) {
      navigator.geolocation.clearWatch(state.nav.watchId);
      state.nav.watchId = null;
    }
    state.nav.paused = true;
    document.getElementById("nav-play-btn").textContent = "Retry GPS";
  } else if (err.code === 2) {
    document.getElementById("nav-turn-dist").textContent = "No Signal";
    document.getElementById("nav-instr").textContent = "Move near a window or outdoors for GPS signal.";
  } else if (err.code === 3) {
    document.getElementById("nav-turn-dist").textContent = "Searching...";
    document.getElementById("nav-instr").textContent = "Waiting for GPS signal...";
  }
}

function tickNavigation(now) {
  if (!state.nav.active || state.nav.mode !== "demo") return;
  const dt = Math.min(0.1, (now - state.nav.lastTs) / 1000);
  state.nav.lastTs = now;

  const route = state.activeRoute;
  const totalGeoKm = state.nav.cumDist[state.nav.cumDist.length - 1] || 0.001;

  if (!state.nav.paused) {
    const simKmPerSec = (totalGeoKm / 28) * state.nav.speed;
    state.nav.progressKm = Math.min(totalGeoKm, state.nav.progressKm + simKmPerSec * dt);
  }

  const ratio = state.nav.progressKm / totalGeoKm;
  const { pos, heading } = interpolateAlongRoute(route.coords, state.nav.cumDist, state.nav.progressKm);
  if (state.navMarker) {
    state.navMarker.setLatLng(pos);
    state.navMarker.setIcon(buildNavMarkerIcon(heading));
  }
  if (state.nav.follow) {
    state.map.panTo(pos, { animate: false });
  }

  const remKm = Math.max(0, route.distKm * (1 - ratio));
  const remMin = Math.max(0, route.durMin * (1 - ratio));
  updateNavHud(ratio, remKm, remMin, route.steps || []);

  if (ratio >= 1) {
    showToast(`Arrived at ${route.destName}`);
    speakText(`You have arrived at ${route.destName}`);
    state.nav.paused = true;
    document.getElementById("nav-play-btn").textContent = "Replay";
    return;
  }

  state.nav.rafId = requestAnimationFrame(tickNavigation);
}

function stopNavigation(notify = true) {
  if (state.nav.rafId) {
    cancelAnimationFrame(state.nav.rafId);
    state.nav.rafId = null;
  }
  if (state.nav.watchId !== null) {
    navigator.geolocation.clearWatch(state.nav.watchId);
    state.nav.watchId = null;
  }
  if (state.nav.accuracyCircle) {
    state.map.removeLayer(state.nav.accuracyCircle);
    state.nav.accuracyCircle = null;
  }
  state.nav.active = false;
  state.nav.rerouting = false;
  if (state.navMarker) {
    state.map.removeLayer(state.navMarker);
    state.navMarker = null;
  }
  document.getElementById("nav-hud").classList.remove("open");
  document.getElementById("map-stage").classList.remove("nav-active");
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  if (notify) showToast("Navigation ended");
}

function addToTrip(id) {
  if (state.tripStops.includes(id)) {
    showToast("Already in trip");
    return;
  }
  state.tripStops.push(id);
  saveTripStops();
  updateBadges();
  renderTrip();
  showToast("Added to trip");
}

function renderTrip() {
  const list = document.getElementById("trip-list");
  list.innerHTML = "";
  if (!state.tripStops.length) {
    list.innerHTML = `<div class="empty-state">Add destinations to plan a trip</div>`;
    document.getElementById("trip-total-dist").textContent = "0 km";
    document.getElementById("trip-total-eta").textContent = "0 min";
    return;
  }

  let totalKm = 0;
  state.tripStops.forEach((id, i) => {
    const dest = getDestById(id);
    if (!dest) return;
    if (i > 0) {
      const prev = getDestById(state.tripStops[i - 1]);
      if (prev) totalKm += haversineKm(prev.lat, prev.lng, dest.lat, dest.lng) * 1.24;
    }
    const row = document.createElement("div");
    row.className = "trip-item";
    row.innerHTML = `
      <span class="trip-num">${i + 1}</span>
      <span class="trip-name">${dest.name}</span>
      <div class="trip-controls">
        <button class="trip-btn" type="button" data-act="up" aria-label="Move up" ${i === 0 ? "disabled" : ""}>&uarr;</button>
        <button class="trip-btn" type="button" data-act="down" aria-label="Move down" ${i === state.tripStops.length - 1 ? "disabled" : ""}>&darr;</button>
        <button class="trip-btn" type="button" data-act="del" aria-label="Remove">&times;</button>
      </div>
    `;
    row.querySelector('[data-act="up"]').addEventListener("click", () => {
      if (i === 0) return;
      [state.tripStops[i - 1], state.tripStops[i]] = [state.tripStops[i], state.tripStops[i - 1]];
      saveTripStops();
      renderTrip();
    });
    row.querySelector('[data-act="down"]').addEventListener("click", () => {
      if (i === state.tripStops.length - 1) return;
      [state.tripStops[i + 1], state.tripStops[i]] = [state.tripStops[i], state.tripStops[i + 1]];
      saveTripStops();
      renderTrip();
    });
    row.querySelector('[data-act="del"]').addEventListener("click", () => {
      state.tripStops.splice(i, 1);
      saveTripStops();
      updateBadges();
      renderTrip();
    });
    list.appendChild(row);
  });

  document.getElementById("trip-total-dist").textContent = formatDist(totalKm);
  document.getElementById("trip-total-eta").textContent = formatDur((totalKm / 26) * 60);
}

function optimizeTrip() {
  if (state.tripStops.length < 3) {
    showToast("Add at least 3 stops to optimize");
    return;
  }
  const remaining = [...state.tripStops];
  const ordered = [remaining.shift()];
  while (remaining.length) {
    const curr = getDestById(ordered[ordered.length - 1]);
    let bestIdx = 0;
    let bestDist = Infinity;
    remaining.forEach((candId, idx) => {
      const cand = getDestById(candId);
      const d = haversineKm(curr.lat, curr.lng, cand.lat, cand.lng);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = idx;
      }
    });
    ordered.push(remaining.splice(bestIdx, 1)[0]);
  }
  state.tripStops = ordered;
  saveTripStops();
  renderTrip();
  showToast("Trip order optimized");
}

async function buildAndShowTrip(launchNav = false) {
  if (state.tripStops.length < 2) {
    showToast("Add at least 2 stops");
    return;
  }
  const waypoints = state.tripStops
    .map(id => getDestById(id))
    .filter(Boolean)
    .map(d => ({ label: d.name, lat: d.lat, lng: d.lng }));
  if (waypoints.length < 2) {
    showToast("Add at least 2 stops");
    return;
  }
  const route = await fetchRoute(waypoints, "drive");
  clearRouteLayer();
  clearTripLayer();

  const group = L.featureGroup();
  L.polyline(route.coords, { color: "#FFFFFF", weight: 10, opacity: 0.95 }).addTo(group);
  L.polyline(route.coords, { color: "#CE1126", weight: 5, opacity: 0.95, dashArray: "8 6" }).addTo(group);
  group.addTo(state.map);
  state.tripLayer = group;
  drawTripDots();

  if (isMobile()) closeMobileSidebar();
  state.map.fitBounds(group.getBounds(), { padding: [56, 56] });
  document.getElementById("trip-total-dist").textContent = formatDist(route.distKm);
  document.getElementById("trip-total-eta").textContent = formatDur(route.durMin);

  if (launchNav) {
    const last = getDestById(state.tripStops[state.tripStops.length - 1]);
    startNavigation({ ...route, mode: "drive", destName: `${last.name} (Trip)`, isTrip: true }, "live");
  }
}

function toggleMeasureMode() {
  state.measuring = !state.measuring;
  if (state.measuring) {
    setPickMode(false);
    if (isMobile()) closeMobileSidebar();
  }
  const btn = document.getElementById("btn-measure");
  btn.classList.toggle("active", state.measuring);
  btn.setAttribute("aria-pressed", String(state.measuring));
  document.getElementById("measure-hud").classList.toggle("hidden", !state.measuring);
  document.getElementById("map-stage").classList.toggle("measuring", state.measuring);
  if (!state.measuring) clearMeasure();
}

function addMeasurePoint(latlng) {
  state.measurePoints.push(latlng);
  redrawMeasure();
}

function redrawMeasure() {
  if (state.measureLayer) state.map.removeLayer(state.measureLayer);
  state.measureDots.forEach(m => state.map.removeLayer(m));
  state.measureDots = [];

  let total = 0;
  for (let i = 1; i < state.measurePoints.length; i++) {
    total += haversineKm(
      state.measurePoints[i - 1].lat,
      state.measurePoints[i - 1].lng,
      state.measurePoints[i].lat,
      state.measurePoints[i].lng
    );
  }
  document.getElementById("measure-dist").textContent = `${total.toFixed(2)} km`;

  if (state.measurePoints.length > 1) {
    state.measureLayer = L.polyline(state.measurePoints, {
      color: "#CE1126",
      weight: 4,
      dashArray: "7 6"
    }).addTo(state.map);
  }
  state.measurePoints.forEach(p => {
    const dot = L.circleMarker(p, {
      radius: 5,
      color: "#FFFFFF",
      weight: 2,
      fillColor: "#CE1126",
      fillOpacity: 1
    }).addTo(state.map);
    state.measureDots.push(dot);
  });
}

function clearMeasure() {
  state.measurePoints = [];
  if (state.measureLayer) {
    state.map.removeLayer(state.measureLayer);
    state.measureLayer = null;
  }
  state.measureDots.forEach(m => state.map.removeLayer(m));
  state.measureDots = [];
  document.getElementById("measure-dist").textContent = "0.00 km";
}

function setPickMode(on) {
  state.pickingOrigin = on;
  document.getElementById("origin-pick-btn").classList.toggle("active", on);
  document.getElementById("pick-hud").classList.toggle("hidden", !on);
  document.getElementById("map-stage").classList.toggle("picking", on);
  if (on && isMobile()) closeMobileSidebar();
}

function locateUser() {
  if (!navigator.geolocation) {
    showToast("GPS not supported in this browser");
    return;
  }
  navigator.geolocation.getCurrentPosition(
    pos => {
      state.origin = {
        label: "My Location",
        lat: pos.coords.latitude,
        lng: pos.coords.longitude
      };
      populateSelects();
      document.getElementById("origin-select").value = "custom";
      updateOriginMarker();
      renderDestinations();
      state.map.flyTo([state.origin.lat, state.origin.lng], 15, { duration: 0.7 });
      const acc = Number.isFinite(pos.coords.accuracy) ? ` (±${Math.round(pos.coords.accuracy)} m)` : "";
      showToast(`Location updated${acc}`);
    },
    err => {
      if (err.code === 1) {
        showToast("Location blocked — allow GPS (use HTTPS or localhost). Using Pasig default.");
      } else {
        showToast("Couldn't get GPS fix. Using Pasig City Center as default.");
      }
      state.origin = { ...DEFAULT_ORIGIN };
      populateSelects();
      document.getElementById("origin-select").value = "custom";
      updateOriginMarker();
      state.map.flyTo([state.origin.lat, state.origin.lng], 12, { duration: 0.6 });
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
  );
}

function closeSearchResults() {
  const box = document.getElementById("search-results");
  box.classList.remove("open");
  state.searchIndex = -1;
  document.querySelector(".search-wrap").setAttribute("aria-expanded", "false");
}

function updateSearchHighlight() {
  const items = document.querySelectorAll("#search-results .search-result-item[data-dest-id]");
  items.forEach((el, i) => {
    const active = i === state.searchIndex;
    el.classList.toggle("highlighted", active);
    if (active) el.scrollIntoView({ block: "nearest" });
  });
}

function handleSearchInput(val) {
  state.searchQuery = val;
  document.getElementById("search-clear").classList.toggle("visible", val.length > 0);
  renderDestinations();

  const box = document.getElementById("search-results");
  const q = val.trim().toLowerCase();
  if (!q) {
    state.searchHits = [];
    closeSearchResults();
    box.innerHTML = "";
    return;
  }
  const hits = DESTINATIONS.filter(
    d =>
      d.name.toLowerCase().includes(q) ||
      d.city.toLowerCase().includes(q) ||
      d.tags.some(t => t.toLowerCase().includes(q))
  );
  state.searchHits = hits;
  state.searchIndex = hits.length ? 0 : -1;

  if (!hits.length) {
    box.innerHTML = `<div class="search-result-item"><span class="search-res-city">No matches</span></div>`;
  } else {
    box.innerHTML = "";
    hits.forEach((d, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "option");
      btn.dataset.destId = d.id;
      btn.className = "search-result-item" + (idx === 0 ? " highlighted" : "");
      btn.innerHTML = `<span class="search-res-name">${d.name}</span><span class="search-res-city">${d.city}</span>`;
      btn.addEventListener("click", () => {
        closeSearchResults();
        document.getElementById("search-input").blur();
        selectDestination(d.id, true);
      });
      box.appendChild(btn);
    });
  }
  box.classList.add("open");
  document.querySelector(".search-wrap").setAttribute("aria-expanded", "true");
}

function resetView() {
  closeDetailDrawer();
  state.map.flyTo([14.575, 121.028], 11, { duration: 0.6 });
}

function initDrawerSwipe() {
  const drawer = document.getElementById("detail-drawer");
  const handle = document.getElementById("drawer-handle");
  let startY = 0;
  let currentY = 0;
  let dragging = false;

  const onStart = e => {
    if (!isMobile() || !drawer.classList.contains("open")) return;
    dragging = true;
    startY = e.touches[0].clientY;
    currentY = startY;
    drawer.style.transition = "none";
  };

  const onMove = e => {
    if (!dragging) return;
    currentY = e.touches[0].clientY;
    const dy = Math.max(0, currentY - startY);
    drawer.style.transform = `translateY(${dy}px)`;
  };

  const onEnd = () => {
    if (!dragging) return;
    dragging = false;
    drawer.style.transition = "";
    const dy = currentY - startY;
    if (dy > 90) {
      closeDetailDrawer();
    } else {
      drawer.style.transform = "";
    }
  };

  handle.addEventListener("touchstart", onStart, { passive: true });
  handle.addEventListener("touchmove", onMove, { passive: true });
  handle.addEventListener("touchend", onEnd);
}

function initLightboxSwipe() {
  const lb = document.getElementById("lightbox");
  let startX = 0;
  let startY = 0;

  lb.addEventListener("touchstart", e => {
    if (!lb.classList.contains("open") || e.touches.length !== 1) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });

  lb.addEventListener("touchend", e => {
    if (!lb.classList.contains("open") || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      navigateLightbox(dx < 0 ? 1 : -1);
    }
  }, { passive: true });
}

function bindEvents() {
  document.getElementById("btn-logo-home").addEventListener("click", resetView);
  document.getElementById("btn-locate").addEventListener("click", locateUser);
  document.getElementById("btn-measure").addEventListener("click", toggleMeasureMode);
  document.getElementById("btn-desktop-sidebar").addEventListener("click", toggleDesktopSidebar);
  document.getElementById("btn-mobile-sidebar").addEventListener("click", toggleMobileSidebar);
  document.getElementById("btn-sidebar-close").addEventListener("click", closeMobileSidebar);
  document.getElementById("sidebar-backdrop").addEventListener("click", closeMobileSidebar);

  document.getElementById("btn-legend-toggle").addEventListener("click", () => {
    const wrap = document.getElementById("legend-wrap");
    const open = wrap.classList.toggle("open");
    document.getElementById("btn-legend-toggle").setAttribute("aria-expanded", String(open));
  });

  const searchInput = document.getElementById("search-input");
  searchInput.addEventListener("input", e => handleSearchInput(e.target.value));
  searchInput.addEventListener("focus", () => {
    if (searchInput.value.trim()) handleSearchInput(searchInput.value);
  });
  searchInput.addEventListener("keydown", e => {
    if (!state.searchHits.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      state.searchIndex = (state.searchIndex + 1) % state.searchHits.length;
      updateSearchHighlight();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      state.searchIndex = (state.searchIndex - 1 + state.searchHits.length) % state.searchHits.length;
      updateSearchHighlight();
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = state.searchHits[Math.max(0, state.searchIndex)];
      if (target) {
        closeSearchResults();
        searchInput.blur();
        selectDestination(target.id, true);
      }
    }
  });

  document.getElementById("search-clear").addEventListener("click", () => {
    searchInput.value = "";
    handleSearchInput("");
    searchInput.focus();
  });

  document.getElementById("sort-select").addEventListener("change", e => {
    state.sortBy = e.target.value;
    renderDestinations();
  });

  document.addEventListener("click", e => {
    if (!e.target.closest(".search-wrap")) {
      closeSearchResults();
    }
    if (!e.target.closest("#layer-menu") && !e.target.closest("#btn-layer-toggle")) {
      document.getElementById("layer-menu").classList.remove("open");
      document.getElementById("btn-layer-toggle").setAttribute("aria-expanded", "false");
    }
    if (!e.target.closest("#legend-wrap")) {
      document.getElementById("legend-wrap").classList.remove("open");
      document.getElementById("btn-legend-toggle").setAttribute("aria-expanded", "false");
    }
  });

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.getElementById("origin-select").addEventListener("change", () => {
    updateOriginMarker();
    renderDestinations();
  });

  document.getElementById("origin-gps-btn").addEventListener("click", locateUser);
  document.getElementById("origin-pick-btn").addEventListener("click", () => {
    if (state.measuring) toggleMeasureMode();
    setPickMode(!state.pickingOrigin);
  });
  document.getElementById("pick-cancel").addEventListener("click", () => setPickMode(false));

  document.getElementById("swap-btn").addEventListener("click", () => {
    const o = document.getElementById("origin-select");
    const d = document.getElementById("dest-select");
    if (o.value === "custom") {
      showToast("Choose a destination as start to swap");
      return;
    }
    const tmp = o.value;
    o.value = d.value;
    d.value = tmp;
    updateOriginMarker();
    renderDestinations();
  });

  document.querySelectorAll(".mode-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.routeMode = btn.dataset.mode;
      document.querySelectorAll(".mode-btn").forEach(b => b.classList.toggle("active", b === btn));
      if (state.activeRoute) calculateRoute();
    });
  });

  document.getElementById("route-calc-btn").addEventListener("click", calculateRoute);
  document.getElementById("start-nav-btn").addEventListener("click", () => startNavigation(null, "live"));
  document.getElementById("route-map-btn").addEventListener("click", closeMobileSidebar);
  document.getElementById("route-clear-btn").addEventListener("click", () => {
    clearActiveRoute();
    showToast("Route cleared");
  });

  document.getElementById("trip-opt-btn").addEventListener("click", optimizeTrip);
  document.getElementById("trip-show-btn").addEventListener("click", () => buildAndShowTrip(false));
  document.getElementById("trip-nav-btn").addEventListener("click", () => buildAndShowTrip(true));
  document.getElementById("trip-clear-btn").addEventListener("click", () => {
    state.tripStops = [];
    saveTripStops();
    updateBadges();
    clearTripLayer();
    renderTrip();
  });

  document.getElementById("btn-layer-toggle").addEventListener("click", () => {
    const menu = document.getElementById("layer-menu");
    const open = menu.classList.toggle("open");
    document.getElementById("btn-layer-toggle").setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".layer-opt").forEach(btn => {
    btn.addEventListener("click", () => {
      setTileLayer(btn.dataset.layer);
      document.getElementById("layer-menu").classList.remove("open");
      document.getElementById("btn-layer-toggle").setAttribute("aria-expanded", "false");
    });
  });
  document.getElementById("btn-zoom-in").addEventListener("click", () => state.map.zoomIn());
  document.getElementById("btn-zoom-out").addEventListener("click", () => state.map.zoomOut());
  document.getElementById("btn-reset-view").addEventListener("click", resetView);

  document.getElementById("measure-undo").addEventListener("click", () => {
    state.measurePoints.pop();
    redrawMeasure();
  });
  document.getElementById("measure-clear").addEventListener("click", () => {
    if (state.measuring) toggleMeasureMode();
  });

  document.getElementById("detail-close").addEventListener("click", closeDetailDrawer);
  document.getElementById("detail-save-btn").addEventListener("click", () => {
    if (state.selectedDestId) toggleSave(state.selectedDestId);
  });
  document.getElementById("detail-nav-btn").addEventListener("click", () => {
    if (state.selectedDestId) routeToDestination(state.selectedDestId);
  });
  document.getElementById("detail-trip-btn").addEventListener("click", () => {
    if (state.selectedDestId) addToTrip(state.selectedDestId);
  });

  document.getElementById("nav-exit-btn").addEventListener("click", () => stopNavigation(true));
  document.getElementById("nav-voice-btn").addEventListener("click", e => {
    state.nav.voice = !state.nav.voice;
    e.currentTarget.classList.toggle("active", state.nav.voice);
    if (!state.nav.voice && "speechSynthesis" in window) window.speechSynthesis.cancel();
  });
  document.getElementById("nav-play-btn").addEventListener("click", e => {
    if (state.nav.mode === "live") {
      if (state.nav.arrived) {
        startNavigation(state.activeRoute, "live");
        return;
      }
      if (state.nav.paused) {
        state.nav.paused = false;
        e.currentTarget.textContent = "Pause GPS";
        startLiveGpsWatch();
      } else {
        state.nav.paused = true;
        if (state.nav.watchId !== null) {
          navigator.geolocation.clearWatch(state.nav.watchId);
          state.nav.watchId = null;
        }
        document.getElementById("nav-turn-dist").textContent = "Paused";
        e.currentTarget.textContent = "Resume GPS";
      }
      return;
    }

    const total = state.nav.cumDist[state.nav.cumDist.length - 1] || 0;
    if (state.nav.progressKm >= total && total > 0) {
      state.nav.progressKm = 0;
      state.nav.lastSpokenStep = -1;
      state.nav.paused = false;
      state.nav.lastTs = performance.now();
      e.currentTarget.textContent = "Pause";
      state.nav.rafId = requestAnimationFrame(tickNavigation);
      return;
    }
    state.nav.paused = !state.nav.paused;
    e.currentTarget.textContent = state.nav.paused ? "Resume" : "Pause";
  });
  document.getElementById("nav-speed-btn").addEventListener("click", e => {
    if (state.nav.mode === "live") {
      state.nav.speed = 1;
      startNavigation(state.activeRoute, "demo");
      return;
    }
    if (state.nav.speed === 1) {
      state.nav.speed = 2;
      e.currentTarget.textContent = "2x";
    } else if (state.nav.speed === 2) {
      state.nav.speed = 5;
      e.currentTarget.textContent = "5x";
    } else {
      state.nav.speed = 1;
      startNavigation(state.activeRoute, "live");
    }
  });
  document.getElementById("nav-recenter-btn").addEventListener("click", e => {
    state.nav.follow = !state.nav.follow;
    e.currentTarget.classList.toggle("active", state.nav.follow);
    if (state.nav.follow && state.nav.mode === "live" && state.nav.lastLivePos) {
      state.map.panTo(state.nav.lastLivePos, { animate: true });
    }
  });

  document.getElementById("lb-close").addEventListener("click", closeLightbox);
  document.getElementById("lb-prev").addEventListener("click", () => navigateLightbox(-1));
  document.getElementById("lb-next").addEventListener("click", () => navigateLightbox(1));
  document.getElementById("lightbox").addEventListener("click", e => {
    if (e.target.id === "lightbox") closeLightbox();
  });

  document.addEventListener("keydown", e => {
    const tag = document.activeElement?.tagName;
    const typing = tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA";

    if (e.key === "/" && !typing) {
      e.preventDefault();
      searchInput.focus();
      return;
    }

    if (document.getElementById("lightbox").classList.contains("open")) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") navigateLightbox(-1);
      if (e.key === "ArrowRight") navigateLightbox(1);
      return;
    }

    if (e.key === "Escape") {
      if (document.getElementById("search-results").classList.contains("open")) {
        closeSearchResults();
        searchInput.blur();
      } else if (document.getElementById("layer-menu").classList.contains("open")) {
        document.getElementById("layer-menu").classList.remove("open");
        document.getElementById("btn-layer-toggle").setAttribute("aria-expanded", "false");
      } else if (document.getElementById("detail-drawer").classList.contains("open")) {
        closeDetailDrawer();
      } else if (state.measuring) {
        toggleMeasureMode();
      } else if (state.pickingOrigin) {
        setPickMode(false);
      } else if (isMobile() && document.getElementById("sidebar").classList.contains("open")) {
        closeMobileSidebar();
      }
    }
  });

  initDrawerSwipe();
  initLightboxSwipe();
}

function init() {
  initSplash();
  initMap();
  populateSelects();
  renderCategoryFilters();
  renderLegend();
  renderDestinations();
  renderTrip();
  renderSaved();
  updateBadges();
  bindEvents();
}

document.addEventListener("DOMContentLoaded", init);