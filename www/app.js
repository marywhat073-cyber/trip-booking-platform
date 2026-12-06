const PROMO_CYCLE_ANCHOR_MS = Date.UTC(2026, 10, 26, 0, 0, 0);
const PROMO_CYCLE_DAYS = 3;
const PROMO_DAY_MS = 24 * 60 * 60 * 1000;
const PROMO_SLIDE_INTERVAL_MS = 8000;
const TARGET_HOTEL_TOTAL = 489;

const UNIQUE_HOTEL_PHOTOS = Array.isArray(window.TB_HOTEL_PHOTOS) ? window.TB_HOTEL_PHOTOS : [];
const HOTEL_PHOTO_OVERRIDES = {
 7: {
  url: "https://www.aman.com/sites/default/files/styles/central_carousel_small/public/2025-09/Amanpuri%2C%20Thailand_003.tif_.webp?itok=_7vUe2xg",
  sourceUrl: "https://www.aman.com/resorts/amanpuri",
  author: "Aman",
  title: "Amanpuri, Thailand"
 },
 2: {
  url: "https://pix10.agoda.net/hotelImages/3307940/0/78f8d4471f77285c1336d07240374631.jpg?ca=22&ce=0&s=414x232",
  sourceUrl: "https://www.agoda.com/en-ca/hilton-mandalay_2/hotel/mandalay-mm.html",
  author: "Photographer not credited",
  title: "Hilton Mandalay listing photo"
 },
 3: {
  url: "https://pix10.agoda.net/hotelImages/738590/-1/a88a134aac8d90d940164abd12249ac8.jpg?ca=7&ce=1&s=414x232",
  sourceUrl: "https://www.agoda.com/en-in/novotel-inle-lake-myat-min-hotel/hotel/inle-lake-mm.html",
  author: "Photographer not credited",
  title: "Novotel Inle Lake Myat Min listing photo"
 },
 4: {
  url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/7a/f9/f5/aerial-view-of-ngapali.jpg?w=900&h=500&s=1",
  sourceUrl: "https://www.tripadvisor.co.uk/Hotel_Review-g612368-d2555521-Reviews-Ngapali_Bay_Villas_Spa-Ngapali_Rakhine_State.html",
  author: "Photographer not credited",
  title: "Ngapali Bay Villas & Spa listing photo"
 },
 14: {
  url: "https://d25wybtmjgh8lz.cloudfront.net/sites/default/files/styles/ph_masthead_1900x750/public/property/img-mastheads/Web_Masthead-Grand%20Salon_2.jpg",
  sourceUrl: "https://preferredhotels.com/hotels/malaysia/ruma-hotel-residences",
  author: "Photographer not credited",
  title: "The RuMa Hotel and Residences, Grand Salon"
 },
 16: {
  url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/InterContinental-Danang-Sun-Peninsula-Resort-2026-05-03-2.jpg/960px-InterContinental-Danang-Sun-Peninsula-Resort-2026-05-03-2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:InterContinental-Danang-Sun-Peninsula-Resort-2026-05-03-2.jpg",
  author: "Jcsantos85",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  title: "InterContinental Danang Sun Peninsula Resort"
 },
 17: {
  url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Hotel_Metropole_Hanoi_at_night.JPG/960px-Hotel_Metropole_Hanoi_at_night.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Hotel_Metropole_Hanoi_at_night.JPG",
  author: "Jmouritz127",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  title: "Hotel Metropole Hanoi at night"
 },
 22: {
  url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Hotel-de-Crillon-Paris-02-2018.jpg/960px-Hotel-de-Crillon-Paris-02-2018.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Hotel-de-Crillon-Paris-02-2018.jpg",
  author: "Gunnar Klack",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  title: "Hotel de Crillon, Paris"
 },
 24: {
  url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/July_2022_in_Rome%2C_portner%2C_Hotel_Hassler_Roma.jpg/960px-July_2022_in_Rome%2C_portner%2C_Hotel_Hassler_Roma.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:July_2022_in_Rome,_portner,_Hotel_Hassler_Roma.jpg",
  author: "Thomas Dahlstrøm Nielsen",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  title: "Hotel Hassler Roma"
 },
 32: {
  url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Links_Gemeinde-_oder_Repr%C3%A4sentationshaus_-_Konzerthalle_%28Obecn%C3%AD_d%C5%AFm%29_mit_franz%C3%B6sisches_Restaurant_Francouzsk%C3%A1_Restaurace%2C_rechts_Hotel_%22King%60s_Court%22%2C_Praha%2C_Prague%2C_Prag_-_panoramio.jpg/960px-thumbnail.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  sourceUrl: "https://commons.wikimedia.org/wiki/File:Links_Gemeinde-_oder_Repr%C3%A9sentationshaus_-_Konzerthalle_%28Obecn%C3%AD_d%C5%AFm%29_mit_franz%C3%B6sisches_Restaurant_Francouzsk%C3%A1_Restaurace,_rechts_Hotel_%22King%60s_Court%22,_Praha,_Prague,_Prag_-_panoramio.jpg",
  author: "Besenbinder",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  title: "Hotel King's Court, Prague"
 }
};

function getUniqueHotelPhotoUrl(index) {
 return HOTEL_PHOTO_OVERRIDES[index]?.url || UNIQUE_HOTEL_PHOTOS[index]?.url || "";
}

function getHotelPhotoFallbackUrl() { return ""; }

const hotelReviewBandCounts = [0, 0, 0, 0];

function getGoodReviewCount(index) {
 let seed = (index + 0x9e3779b9) >>> 0;
 seed = Math.imul(seed ^ (seed >>> 16), 0x85ebca6b);
 seed = Math.imul(seed ^ (seed >>> 13), 0xc2b2ae35);
 seed = (seed ^ (seed >>> 16)) >>> 0;
 const band = seed % 4;
 const sequence = hotelReviewBandCounts[band]++;
 const ranges = [
  { base: 300, span: 700, step: 53 },
  { base: 1000, span: 9000, step: 739 },
  { base: 10000, span: 90000, step: 7919 },
  { base: 100000, span: 400000, step: 79189 }
 ];
 const range = ranges[band];
 return range.base + (sequence * range.step) % range.span;
}

function renderHotelGoodReviews(hotel) {
 const count = Number(hotel?.goodReviewCount) || 0;
 return `<small class="hotel-good-reviews">${count.toLocaleString("en-US")} Good reviews</small>`;
}

function renderHotelStars(stars) {
 const count = Math.min(5, Math.max(0, Math.trunc(Number(stars) || 0)));
 return `<span class="hotel-stars" role="img" aria-label="${count} out of 5 stars"><span class="hotel-stars-rated">${"★".repeat(count)}</span><span class="hotel-stars-unrated">${"☆".repeat(5 - count)}</span></span>`;
}

function getHotelPhotoAltText(hotel) {
 return `${hotel?.name || "Hotel"} in ${hotel?.city || ""}, ${hotel?.country || ""}`;
}

function configureHotelImageSource(image, source, fallbacks) {
 if (!image) return;
 const primary = String(source || "");
 const resolveUrl = (url) => {
  try {
   return url ? new URL(url, document.baseURI).href : "";
  } catch (error) {
   return "";
  }
 };
 const primaryUrl = resolveUrl(primary);
 const candidates = [...(fallbacks || [])]
  .filter((url, index, list) => url && list.indexOf(url) === index)
  .filter((url) => {
   const resolvedUrl = resolveUrl(url);
   return resolvedUrl && resolvedUrl !== primaryUrl;
  });
 if (!primary && !candidates.length) {
  image.removeAttribute("src");
  image.classList.add("image-unavailable");
  return;
 }
 let fallbackIndex = 0;
 image.onerror = () => {
  const next = candidates[fallbackIndex++];
  if (next) {
   image.src = next;
   return;
  }
  image.onerror = null;
  image.removeAttribute("src");
  image.classList.add("image-unavailable");
 };
 image.src = primaryUrl ? primary : candidates[fallbackIndex++] || "";
}

function setHotelImageWithFallback(image, source, fallback) {
 configureHotelImageSource(image, source, [fallback]);
}

function bindHotelImageFallbacks(root = document) {
 root.querySelectorAll("img[data-image-fallback]").forEach((image) => {
  configureHotelImageSource(image, image.getAttribute("src"), [image.dataset.imageFallback]);
 });
}

window.TB_SET_HOTEL_IMAGE = setHotelImageWithFallback;

const MYANMAR_FEATURED_HOTELS = [
 { name: "Pan Pacific Yangon", city: "Yangon", country: "Myanmar", stars: 5, price: 185 },
 { name: "Aureum Palace Hotel Bagan", city: "Bagan", country: "Myanmar", stars: 5, price: 168 },
 { name: "Hilton Mandalay", city: "Mandalay", country: "Myanmar", stars: 4, price: 132 },
 { name: "Novotel Inle Lake Myat Min", city: "Inle Lake", country: "Myanmar", stars: 4, price: 146 },
 { name: "Ngapali Bay Villas & Spa", city: "Ngapali", country: "Myanmar", stars: 4, price: 154 },
 { name: "Mercure Nay Pyi Taw", city: "Nay Pyi Taw", country: "Myanmar", stars: 4, price: 112 }
];
const CURATED_ASIA_EUROPE_HOTELS = [
 { name: "Capella Bangkok", city: "Bangkok", country: "Thailand", stars: 5, price: 320 },
 { name: "Amanpuri Phuket", city: "Phuket", country: "Thailand", stars: 5, price: 410 },
 { name: "Four Seasons Resort Chiang Mai", city: "Chiang Mai", country: "Thailand", stars: 5, price: 295 },
 { name: "Marina Bay Sands Sky Suites", city: "Singapore", country: "Singapore", stars: 5, price: 365 },
 { name: "The Ritz-Carlton Millenia", city: "Singapore", country: "Singapore", stars: 5, price: 340 },
 { name: "Hoshinoya Kyoto", city: "Kyoto", country: "Japan", stars: 5, price: 380 },
 { name: "Park Hyatt Tokyo", city: "Tokyo", country: "Japan", stars: 5, price: 350 },
 { name: "Signiel Seoul", city: "Seoul", country: "South Korea", stars: 5, price: 285 },
 { name: "The RuMa Hotel and Residences", city: "Kuala Lumpur", country: "Malaysia", stars: 4, price: 165 },
 { name: "Four Seasons Resort Bali at Sayan", city: "Bali", country: "Indonesia", stars: 5, price: 310 },
 { name: "InterContinental Danang Sun Peninsula", city: "Da Nang", country: "Vietnam", stars: 5, price: 275 },
 { name: "Sofitel Legend Metropole Hanoi", city: "Hanoi", country: "Vietnam", stars: 5, price: 245 },
 { name: "The Peninsula Hong Kong", city: "Hong Kong", country: "Hong Kong", stars: 5, price: 390 },
 { name: "Mandarin Oriental Taipei", city: "Taipei", country: "Taiwan", stars: 5, price: 260 },
 { name: "The Taj Mahal Palace", city: "Mumbai", country: "India", stars: 5, price: 230 },
 { name: "Six Senses Laamu", city: "Laamu Atoll", country: "Maldives", stars: 5, price: 450 },
 { name: "Hotel de Crillon Rosewood", city: "Paris", country: "France", stars: 5, price: 520 },
 { name: "Claridge's Mayfair", city: "London", country: "United Kingdom", stars: 5, price: 490 },
 { name: "Hotel Hassler Roma", city: "Rome", country: "Italy", stars: 5, price: 415 },
 { name: "Baur au Lac Zurich", city: "Zurich", country: "Switzerland", stars: 5, price: 470 },
 { name: "Mandarin Oriental Ritz Madrid", city: "Madrid", country: "Spain", stars: 5, price: 385 },
 { name: "Hotel Adlon Kempinski Berlin", city: "Berlin", country: "Germany", stars: 5, price: 315 },
 { name: "Hotel Sacher Wien", city: "Vienna", country: "Austria", stars: 5, price: 335 },
 { name: "Pulitzer Amsterdam", city: "Amsterdam", country: "Netherlands", stars: 4, price: 255 },
 { name: "Grand Hotel Brittannique", city: "Naples", country: "Italy", stars: 4, price: 210 },
 { name: "NH Collection Porto Batalha", city: "Porto", country: "Portugal", stars: 4, price: 175 },
 { name: "Hotel King's Court Prague", city: "Prague", country: "Czech Republic", stars: 4, price: 185 },
 { name: "Katikies Santorini", city: "Oia", country: "Greece", stars: 5, price: 430 },
 { name: "Grand Hotel Stockholm", city: "Stockholm", country: "Sweden", stars: 5, price: 325 },
 { name: "Hotel Bristol Oslo", city: "Oslo", country: "Norway", stars: 4, price: 240 }
];

const REGION_DESTINATIONS = [
 { city: "Bangkok", country: "Thailand", region: "Asia" },
 { city: "Phuket", country: "Thailand", region: "Asia" },
 { city: "Chiang Mai", country: "Thailand", region: "Asia" },
 { city: "Pattaya", country: "Thailand", region: "Asia" },
 { city: "Krabi", country: "Thailand", region: "Asia" },
 { city: "Singapore", country: "Singapore", region: "Asia" },
 { city: "Tokyo", country: "Japan", region: "Asia" },
 { city: "Kyoto", country: "Japan", region: "Asia" },
 { city: "Osaka", country: "Japan", region: "Asia" },
 { city: "Sapporo", country: "Japan", region: "Asia" },
 { city: "Seoul", country: "South Korea", region: "Asia" },
 { city: "Busan", country: "South Korea", region: "Asia" },
 { city: "Jeju", country: "South Korea", region: "Asia" },
 { city: "Kuala Lumpur", country: "Malaysia", region: "Asia" },
 { city: "Penang", country: "Malaysia", region: "Asia" },
 { city: "Langkawi", country: "Malaysia", region: "Asia" },
 { city: "Bali", country: "Indonesia", region: "Asia" },
 { city: "Jakarta", country: "Indonesia", region: "Asia" },
 { city: "Ubud", country: "Indonesia", region: "Asia" },
 { city: "Da Nang", country: "Vietnam", region: "Asia" },
 { city: "Hanoi", country: "Vietnam", region: "Asia" },
 { city: "Ho Chi Minh City", country: "Vietnam", region: "Asia" },
 { city: "Nha Trang", country: "Vietnam", region: "Asia" },
 { city: "Hong Kong", country: "Hong Kong", region: "Asia" },
 { city: "Taipei", country: "Taiwan", region: "Asia" },
 { city: "Manila", country: "Philippines", region: "Asia" },
 { city: "Cebu", country: "Philippines", region: "Asia" },
 { city: "Paris", country: "France", region: "Europe" },
 { city: "Nice", country: "France", region: "Europe" },
 { city: "Lyon", country: "France", region: "Europe" },
 { city: "London", country: "United Kingdom", region: "Europe" },
 { city: "Edinburgh", country: "United Kingdom", region: "Europe" },
 { city: "Rome", country: "Italy", region: "Europe" },
 { city: "Florence", country: "Italy", region: "Europe" },
 { city: "Venice", country: "Italy", region: "Europe" },
 { city: "Milan", country: "Italy", region: "Europe" },
 { city: "Madrid", country: "Spain", region: "Europe" },
 { city: "Barcelona", country: "Spain", region: "Europe" },
 { city: "Seville", country: "Spain", region: "Europe" },
 { city: "Berlin", country: "Germany", region: "Europe" },
 { city: "Munich", country: "Germany", region: "Europe" },
 { city: "Frankfurt", country: "Germany", region: "Europe" },
 { city: "Vienna", country: "Austria", region: "Europe" },
 { city: "Salzburg", country: "Austria", region: "Europe" },
 { city: "Zurich", country: "Switzerland", region: "Europe" },
 { city: "Geneva", country: "Switzerland", region: "Europe" },
 { city: "Amsterdam", country: "Netherlands", region: "Europe" },
 { city: "Lisbon", country: "Portugal", region: "Europe" },
 { city: "Porto", country: "Portugal", region: "Europe" },
 { city: "Prague", country: "Czech Republic", region: "Europe" },
 { city: "Budapest", country: "Hungary", region: "Europe" },
 { city: "Athens", country: "Greece", region: "Europe" },
 { city: "Santorini", country: "Greece", region: "Europe" },
 { city: "Stockholm", country: "Sweden", region: "Europe" },
 { city: "Copenhagen", country: "Denmark", region: "Europe" },
 { city: "Dublin", country: "Ireland", region: "Europe" },
 { city: "Brussels", country: "Belgium", region: "Europe" }
];

const PROPERTY_PREFIXES = [
 "Grand", "Royal", "Imperial", "Emerald", "Amber", "Sapphire", "Velvet", "Heritage",
 "Citadel", "Harborview", "Parkside", "Skyline", "Solstice", "Veranda", "Crown", "Mirage"
];

const PROPERTY_SUFFIXES = [
 "Palace Hotel", "Boutique Suites", "Grand Hotel", "Residences & Spa", "Courtyard Hotel",
 "Riverside Hotel", "Plaza Suites", "Sanctuary Hotel", "Pavilion Hotel", "Terrace Inn"
];

function buildHotelsCatalog489() {
 const catalog = [];
 const usedNameKeys = new Set();

 function addHotelEntry(raw) {
  if (catalog.length >= TARGET_HOTEL_TOTAL) return;
  const cleanName = String(raw.name || "").replace(/\s*#\d+\s*$/g, "").trim();
  const key = `${cleanName.toLowerCase()}|${raw.city.toLowerCase()}|${raw.country.toLowerCase()}`;
  if (!cleanName || usedNameKeys.has(key)) return;
  usedNameKeys.add(key);

  const idx = catalog.length;
  const stars = Math.min(5, Math.max(1, Number(raw.stars) || 4));
  const price = Math.max(45, Number(raw.price) || 120);
  const photo = HOTEL_PHOTO_OVERRIDES[idx] || UNIQUE_HOTEL_PHOTOS[idx] || {};
  const photoUrl = getUniqueHotelPhotoUrl(idx);

  catalog.push({
   id: `HTL-${String(idx + 1).padStart(3, "0")}`,
   name: cleanName,
   city: raw.city,
   country: raw.country,
   stars,
   price,
   goodReviewCount: getGoodReviewCount(idx),
   img: photoUrl,
   photoCredit: photo,
   desc: `${cleanName} in ${raw.city}, ${raw.country} offers ${stars}-star hospitality, curated rooms, and direct booking confirmation.`
  });
 }

 MYANMAR_FEATURED_HOTELS.forEach((h) => addHotelEntry(h));
 CURATED_ASIA_EUROPE_HOTELS.forEach((h) => addHotelEntry(h));

 let cursor = 0;
 while (catalog.length < TARGET_HOTEL_TOTAL) {
  const dest = REGION_DESTINATIONS[cursor % REGION_DESTINATIONS.length];
  const prefix = PROPERTY_PREFIXES[(cursor * 3 + Math.floor(cursor / REGION_DESTINATIONS.length)) % PROPERTY_PREFIXES.length];
  const suffix = PROPERTY_SUFFIXES[(cursor * 5 + Math.floor(cursor / PROPERTY_PREFIXES.length)) % PROPERTY_SUFFIXES.length];

  const starCycle = [5, 4, 4, 3, 3, 2, 4, 5, 3, 2, 1];
  const stars = starCycle[cursor % starCycle.length];
  const baseRate = stars === 5 ? 260 : stars === 4 ? 165 : stars === 3 ? 105 : stars === 2 ? 72 : 54;
  const price = baseRate + ((cursor * 13) % 95);

  const candidateName = `${prefix} ${dest.city} ${suffix}`;
  addHotelEntry({
   name: candidateName,
   city: dest.city,
   country: dest.country,
   stars,
   price
  });

  cursor += 1;
  if (cursor > 5000) break;
 }

 return catalog.slice(0, TARGET_HOTEL_TOTAL);
}

const HOTELS_CATALOG = buildHotelsCatalog489();

const PROMO_SLOT_DURATIONS_HOURS = [6, 8, 10, 12, 14, 16, 18, 20];
const PROMO_SLOT_STAGGER_MINUTES = [0, 7, 17, 31, 46, 68, 97, 131];
const PROMO_SLOT_COUNT = 8;

function getPromoCycleIndex(nowMs = Date.now()) {
 const msPerCycle = PROMO_CYCLE_DAYS * 24 * 60 * 60 * 1000;
 const diff = nowMs - PROMO_CYCLE_ANCHOR_MS;
 return diff > 0 ? Math.floor(diff / msPerCycle) : 0;
}

function getPromoSlotSchedule(slotIndex, nowMs = Date.now()) {
 const staggerMs = PROMO_SLOT_STAGGER_MINUTES[slotIndex] * 60 * 1000;
 const firstStart = PROMO_CYCLE_ANCHOR_MS + staggerMs;
 const durationCycleMs = PROMO_SLOT_DURATIONS_HOURS.reduce((sum, hours) => sum + hours, 0) * 60 * 60 * 1000;
 const elapsed = nowMs - firstStart;
 let generation = 0;
 let startsAt = firstStart;

 if (elapsed > 0) {
  const completedCycles = Math.floor(elapsed / durationCycleMs);
  generation = completedCycles * PROMO_SLOT_DURATIONS_HOURS.length;
  startsAt += completedCycles * durationCycleMs;
  let remaining = elapsed - completedCycles * durationCycleMs;

  for (let index = 0; index < PROMO_SLOT_DURATIONS_HOURS.length; index += 1) {
   const hours = PROMO_SLOT_DURATIONS_HOURS[(slotIndex + generation) % PROMO_SLOT_DURATIONS_HOURS.length];
   const durationMs = hours * 60 * 60 * 1000;
   if (remaining < durationMs) break;
   remaining -= durationMs;
   startsAt += durationMs;
   generation += 1;
  }
 }

 const durationHours = PROMO_SLOT_DURATIONS_HOURS[(slotIndex + generation) % PROMO_SLOT_DURATIONS_HOURS.length];
 return {
  generation,
  startsAt,
  expiresAt: startsAt + durationHours * 60 * 60 * 1000
 };
}

function formatPromoDate(timestamp) {
 return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(new Date(timestamp));
}

function buildActivePromoDeals(nowMs = Date.now()) {
 const cycleIdx = getPromoCycleIndex(nowMs);
 const usedIndices = new Set();
 return Array.from({ length: PROMO_SLOT_COUNT }, (_, slotIndex) => {
  const slot = slotIndex + 1;
  const schedule = getPromoSlotSchedule(slotIndex, nowMs);
  const generation = schedule.generation;
  const discountPct = 16 + ((slotIndex * 7 + generation * 11) % 25);
  let hIdx = (slotIndex * 47 + generation * 8) % HOTELS_CATALOG.length;
  while (usedIndices.has(hIdx)) {
   hIdx = (hIdx + 1) % HOTELS_CATALOG.length;
  }
  usedIndices.add(hIdx);
  const hotel = HOTELS_CATALOG[hIdx] || HOTELS_CATALOG[0];
  const oldPrice = Number(hotel.price) || 120;
  const newPrice = Math.max(25, Math.round(oldPrice * (1 - discountPct / 100)));

  return {
   slot,
   hotel,
   discountPct,
   startsAt: schedule.startsAt,
   expiresAt: schedule.expiresAt,
   windowLabel: `${formatPromoDate(schedule.startsAt)} – ${formatPromoDate(schedule.expiresAt)}`,
   oldPrice,
   newPrice,
   cycleIdx,
   generation
  };
 });
}

let promoDealsData = buildActivePromoDeals();
let promoCurrentIndex = 0;
let promoAutoTimer = null;
let promoCountdownTimer = null;
let promoIsDragging = false;
let promoDragStartX = 0;
let promoDragDeltaX = 0;

function getPromoTrackOffsetPx() {
 const track = document.getElementById("promoTrack");
 const viewport = document.getElementById("promoViewport");
 if (!track || !viewport) return 0;
 const cards = Array.from(track.querySelectorAll(".promo-slide-card"));
 if (!cards.length) return 0;

 const safeIdx = ((promoCurrentIndex % cards.length) + cards.length) % cards.length;
 const targetCard = cards[safeIdx];
 const maxOffset = Math.max(0, track.scrollWidth - viewport.clientWidth);
 return Math.min(targetCard.offsetLeft, maxOffset);
}

function applyPromoTransform(animate = true, extraDeltaPx = 0) {
 const track = document.getElementById("promoTrack");
 if (!track) return;
 if (!animate) {
  track.classList.add("no-anim");
 } else {
  track.classList.remove("no-anim");
 }
 const baseOffset = getPromoTrackOffsetPx();
 const shifted = Math.max(0, baseOffset - extraDeltaPx);
 track.style.transform = `translate3d(-${shifted}px, 0, 0)`;

 const dots = Array.from(document.querySelectorAll("#promoDots .promo-dot"));
 dots.forEach((d, idx) => {
  d.classList.toggle("active", idx === promoCurrentIndex);
 });
}

function startPromoAutoSlide() {
 stopPromoAutoSlide();
 promoAutoTimer = setInterval(() => {
  if (promoIsDragging) return;
  promoCurrentIndex = (promoCurrentIndex + 1) % Math.max(1, promoDealsData.length);
  applyPromoTransform(true, 0);
 }, PROMO_SLIDE_INTERVAL_MS);
}

function stopPromoAutoSlide() {
 if (promoAutoTimer) {
  clearInterval(promoAutoTimer);
  promoAutoTimer = null;
 }
}

function stepPromoCarousel(delta) {
 if (!promoDealsData.length) return;
 promoCurrentIndex = (promoCurrentIndex + delta + promoDealsData.length) % promoDealsData.length;
 applyPromoTransform(true, 0);
 startPromoAutoSlide();
}

function bindPromoDragEvents() {
 const viewport = document.getElementById("promoViewport");
 const track = document.getElementById("promoTrack");
 if (!viewport || !track || viewport.dataset.dragBound === "1") return;
 viewport.dataset.dragBound = "1";

 const onStart = (clientX) => {
  promoIsDragging = true;
  promoDragStartX = clientX;
  promoDragDeltaX = 0;
  viewport.classList.add("is-dragging");
  track.classList.add("no-anim");
  stopPromoAutoSlide();
 };

 const onMove = (clientX) => {
  if (!promoIsDragging) return;
  promoDragDeltaX = clientX - promoDragStartX;
  applyPromoTransform(false, promoDragDeltaX);
 };

 const onEnd = () => {
  if (!promoIsDragging) return;
  promoIsDragging = false;
  viewport.classList.remove("is-dragging");
  if (Math.abs(promoDragDeltaX) > 45) {
   if (promoDragDeltaX < 0) {
    promoCurrentIndex = (promoCurrentIndex + 1) % promoDealsData.length;
   } else {
    promoCurrentIndex = (promoCurrentIndex - 1 + promoDealsData.length) % promoDealsData.length;
   }
  }
  promoDragDeltaX = 0;
  applyPromoTransform(true, 0);
  startPromoAutoSlide();
 };

 viewport.addEventListener("pointerdown", (e) => {
  if (e.button !== undefined && e.button !== 0) return;
  onStart(e.clientX);
 });
 window.addEventListener("pointermove", (e) => onMove(e.clientX));
 window.addEventListener("pointerup", onEnd);
 window.addEventListener("pointercancel", onEnd);

 window.addEventListener("resize", () => applyPromoTransform(false, 0));
}

function renderPromoCarousel() {
 const track = document.getElementById("promoTrack");
 const dotsWrap = document.getElementById("promoDots");
 const badge = document.getElementById("promoCycleBadge");
 if (!track) return;

 promoDealsData = buildActivePromoDeals(Date.now());
 if (promoCurrentIndex >= promoDealsData.length) promoCurrentIndex = 0;

 if (badge) {
  const cycleNum = getPromoCycleIndex(Date.now()) + 1;
  badge.textContent = `${PROMO_CYCLE_DAYS}-Day Cycle #${cycleNum}`;
 }

 track.innerHTML = promoDealsData.map((item) => `
  <article class="promo-slide-card" onclick="openHotelDetail('${item.hotel.id}', ${item.slot})">
   <div class="promo-img-box">
    <img src="${escapeHtml(item.hotel.img)}" data-image-fallback="${escapeHtml(getHotelPhotoFallbackUrl(item.hotel))}" alt="${escapeHtml(getHotelPhotoAltText(item.hotel))}" loading="lazy" />
    <span class="promo-disc-tag">-${item.discountPct}% OFF</span>
    <span class="promo-days-tag" data-promo-expires-at="${item.expiresAt}"></span>
   </div>
   <div class="promo-card-body">
    <div>
     <div class="promo-hotel-name">${escapeHtml(item.hotel.name)}</div>
     <div class="promo-loc-line">${escapeHtml(item.hotel.city)}, ${escapeHtml(item.hotel.country)} · ${renderHotelStars(item.hotel.stars)}</div>
     ${renderHotelGoodReviews(item.hotel)}
     <div class="promo-date-window">${escapeHtml(item.windowLabel)}</div>
    </div>
    <div class="promo-price-row">
     <span class="promo-old-price">$${item.oldPrice}/night</span>
     <span class="promo-new-price">$${item.newPrice}/night</span>
    </div>
   </div>
  </article>
 `).join("");
 bindHotelImageFallbacks(track);
 updatePromoCountdowns();
 if (!promoCountdownTimer) promoCountdownTimer = setInterval(updatePromoCountdowns, 1000);

 if (dotsWrap) {
  dotsWrap.innerHTML = promoDealsData.map((_, idx) => `
   <button type="button" class="promo-dot ${idx === promoCurrentIndex ? "active" : ""}" onclick="goToPromoSlide(${idx})" aria-label="Slide ${idx + 1}"></button>
  `).join("");
 }

 bindPromoDragEvents();
 applyPromoTransform(false, 0);
 startPromoAutoSlide();
}

function updatePromoCountdowns(now = Date.now()) {
 const countdownTags = Array.from(document.querySelectorAll("[data-promo-expires-at]"));
 if (countdownTags.some((tag) => Number(tag.dataset.promoExpiresAt) <= now)) {
  refreshPromoDealsIfChanged(now);
  return;
 }
 countdownTags.forEach((tag) => {
  const remainingSeconds = Math.max(0, Math.floor((Number(tag.dataset.promoExpiresAt) - now) / 1000));
  const hours = Math.floor(remainingSeconds / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = remainingSeconds % 60;
  tag.textContent = `${String(hours).padStart(2, "0")}h ${String(minutes).padStart(2, "0")}m ${String(seconds).padStart(2, "0")}s`;
 });
}

function refreshPromoDealsIfChanged(now = Date.now()) {
 const latestDeals = buildActivePromoDeals(now);
 const changed = latestDeals.some((deal, index) => {
  const current = promoDealsData[index];
  return !current
   || deal.hotel.id !== current.hotel.id
   || deal.discountPct !== current.discountPct
   || deal.expiresAt !== current.expiresAt;
 });
 if (!changed) return false;

 renderPromoCarousel();
 const user = getActiveUser();
 if (user) {
  notifyPlatformEvent({
   id: `hotel-promotion:${user.id}:${getMyanmarDayKey(now)}`,
   title: "Hotel promotions",
   message: "New featured hotel offers are available.",
   sound: "message"
  });
 }
 return true;
}

function goToPromoSlide(idx) {
 promoCurrentIndex = ((idx % promoDealsData.length) + promoDealsData.length) % promoDealsData.length;
 applyPromoTransform(true, 0);
 startPromoAutoSlide();
}

setInterval(() => {
 refreshPromoDealsIfChanged(Date.now());
}, 60000);
;
const STORAGE_KEYS = {
 state: "tb_platform_state_v3",
 session: "tb_platform_session_v3",
 loginPhone: "tb_remembered_login_phone",
 bookingCycle: "tb_booking_cycle_v1",
 lastView: "tb_last_view_v1"
};
const OPERATING_CONTRACT_VERSION = "1.0";
const PENDING_OPERATING_CONTRACT_KEY = "tb_pending_operating_contract_v1";

function readLocalStorageItem(key) {
 try {
  return localStorage.getItem(key);
 } catch (error) {
  console.warn(`Could not read local storage key ${key}:`, error);
  return null;
 }
}

function writeLocalStorageItem(key, value) {
 try {
  localStorage.setItem(key, value);
  return true;
 } catch (error) {
  console.warn(`Could not write local storage key ${key}:`, error);
  return false;
 }
}

function removeLocalStorageItem(key) {
 try {
  localStorage.removeItem(key);
  return true;
 } catch (error) {
  console.warn(`Could not remove local storage key ${key}:`, error);
  return false;
 }
}

window.TB_READ_LOCAL_STORAGE = readLocalStorageItem;
window.TB_WRITE_LOCAL_STORAGE = writeLocalStorageItem;
window.TB_REMOVE_LOCAL_STORAGE = removeLocalStorageItem;

const DEFAULT_FX_RATE = 4500.0;
const FX_MIN_BAND = 4490.91;
const FX_MAX_BAND = 4799.0;
const FX_BASE_RATE = 4500.0;
const FX_PERSIST_INTERVAL_MS = 15000;
let lastFxPersistAt = Date.now();
window.FX_MIN_BAND = FX_MIN_BAND;
window.FX_MAX_BAND = FX_MAX_BAND;

const BANK_PROVIDERS = [
 { id: "kbzpay", name: "KBZ Pay", defaultCategory: "Pay" },
 { id: "wavepay", name: "Wave Pay", defaultCategory: "Pay" },
 { id: "ayapay", name: "AYA Pay", defaultCategory: "Pay" },
 { id: "cbpay", name: "CB Pay", defaultCategory: "Pay" },
 { id: "uabpay", name: "UAB Pay", defaultCategory: "Pay" },
 { id: "kbzbank", name: "KBZ Bank", defaultCategory: "Banking" },
 { id: "ayabank", name: "AYA Bank", defaultCategory: "Banking" },
 { id: "cbbank", name: "CB Bank", defaultCategory: "Banking" },
 { id: "yomabank", name: "Yoma Bank", defaultCategory: "Banking" }
];

const I18N = {
 my: {
  app_title: "Trip Booking — Real-Time Platform",
  brand_name: "Trip Booking",
  notifications_label: "အသိပေးချက်များ",
  download_app_button: "ဒေါင်းလုဒ်လုပ်ရန် နှိပ်ပါ",
  btn_login: "အကောင့်ဝင်ရန်",
  btn_register: "အကောင့်ဖွင့်ရန်",
  live_badge: "LIVE",
  new_msg_badge: "NEW MESSAGE",
  reg_success_title: "အကောင့်ဖွင့်ခြင်း အောင်မြင်ပါသည်",
  reg_success_sub: "Trip Booking သို့ ကြိုဆိုပါသည်။",
  hero_title: "Premium Stay & Travel Booking",
  hero_sub: "Discover featured stays and plan your next trip.",
  hero_loading: "Featured stay loading...",
  fx_hero_label: "24H MARKET RATE",
  fx_hero_sub: "လေ့ကျင့်ဈေးကွက် ဈေးနှုန်းများ · points အော်ဒါများ",
  fx_24h_pill: "24H",
  fx_chart_title: "Bitcoin (BTC) Trend",
  fx_chart_sub: "ဈေးနှုန်းမှတ်တမ်း · candle ကိုကြည့်ရန် ဆွဲပါ သို့မဟုတ် ထောက်ပါ",
  fx_inspect_hint: "ရက်စွဲနှင့် အတက်အကျကို ကြည့်ရန် ဆွဲပါ သို့မဟုတ် ထောက်ပါ",
  finance_chart_btc: "Bitcoin (BTC) Trend",
  finance_chart_gold: "Gold Trend",
  finance_chart_usd: "USD / MMK Trend",
  promo_heading: "🔥 ဟိုတယ် ရှော့စျေးနှင့် ပရိုးမိုးရှင်း ကမ်းလှမ်းချက်များ",
  promo_sub: "Trip Booking မှာ အချိန်မီ လျှော့စျေးနဲ့ အထူးပရိုမိုးရှင်းတွေကို အခုပဲ ရယူလိုက်ပါ",
  hotels_heading: "Featured Hotels (Europe & Asia)",
  star_all: "All Stars (1–5★)",
  star_5: "5 Stars",
  star_4: "4 Stars",
  star_3: "3 Stars",
  star_2: "2 Stars",
  star_1: "1 Star",
  sort_default: "Default Order",
  sort_price_asc: "Price: Low to High",
  sort_price_desc: "Price: High to Low",
  sort_stars_desc: "Stars: High to Low",
  search_hotel_ph: "Search hotel, country, city...",
  show_all: "Show All",
  show_less: "Show Less",
  view_btn: "View",
  cs_live_title: "ဖောက်သည်ဝန်ဆောင်မှု တိုက်ရိုက်",
  cs_online_sub: "အွန်လိုင်း · ကျွန်ုပ်တို့၏ အကူအညီပေးရေးအဖွဲ့နှင့် တိုက်ရိုက် စကားပြောပါ",
  cs_online_count: "တက်ကြွ",
  cs_chat_prompt: "ဖောက်သည်ဝန်ဆောင်မှုသို့ ဆက်လက်ဝင်ရောက်ရန် နှိပ်ပါ။",
  btn_chat_now: "ယခုပင် စကားပြောမည်",
  cs_welcome_greeting: "မင်္ဂလာပါရှင်။ TripBooking မှ နွေးထွေးစွာ ကြိုဆိုပါတယ်။ ဘာများ ကူညီဝန်ဆောင်မှုပေးရမလဲရှင့်။",
  chat_image_alt: "ဖွင့်ကြည့်ရန် ဓာတ်ပုံ",
  chat_image_sending: "ဓာတ်ပုံ ပို့နေပါသည်...",
  chat_image_save: "သိမ်းရန်",
  chat_image_copy: "ကူးယူရန်",
  chat_image_close: "ပိတ်ရန်",
  chat_image_saved: "ဓာတ်ပုံကို သိမ်းဆည်းရန် စတင်ပါပြီ",
  chat_image_saved_message: "သင့်စက်၏ Downloads ကို စစ်ဆေးပါ။",
  chat_image_copied: "ဓာတ်ပုံကို clipboard သို့ ကူးယူပြီးပါပြီ။",
  chat_image_copy_failed_title: "ဓာတ်ပုံကို ကူးယူမရပါ",
  chat_image_copy_fallback: "ဤဘရောက်ဇာတွင် ပုံကို clipboard သို့ ကူးယူမရပါ။ သိမ်းရန် ခလုတ်ကို သုံးပါ။",
  chat_image_save_failed_title: "ဓာတ်ပုံကို သိမ်းမရပါ",
  chat_image_save_fallback: "အလိုအလျောက် သိမ်းမရပါ။ ပုံကို ပြန်ဖွင့်ပြီး ဘရောက်ဇာ၏ ပုံသိမ်းဆည်းမှုကို သုံးပါ။",
  chat_message_edit: "ပြင်ရန်",
  chat_message_delete: "ဖျက်ရန်",
  chat_message_edit_prompt: "စာတိုကို ပြင်ဆင်ပါ",
  chat_message_delete_confirm: "ဤ Customer Service စာတိုကို ဖျက်မှာ သေချာပါသလား?",
  chat_message_empty: "စာတို သို့မဟုတ် ပူးတွဲထားသော ပုံတစ်ခု လိုအပ်ပါသည်။",
  chat_message_edited: "ပြင်ဆင်ပြီး",
  admin_alert_account_id: "အကောင့် ID",
  admin_alert_account_name: "အကောင့်အမည်",
  admin_alert_deposit: "ငွေသွင်းတောင်းဆိုမှု",
  admin_alert_withdrawal: "ငွေထုတ်တောင်းဆိုမှု",
  admin_alert_lucky: "Lucky အော်ဒါ ရရှိ",
  admin_alert_finance: "Finance Trend အော်ဒါတင်",
  admin_alert_deposit_detail: "ငွေသွင်း · {amount}",
  admin_alert_withdrawal_detail: "ငွေထုတ် · {amount}",
  admin_alert_lucky_detail: "Lucky အော်ဒါ #{order}",
  admin_alert_finance_detail: "{side} · {quantity} {asset} · {price}",
  vip_level_up: "VIP အဆင့် တက်သွားပါပြီ",
  btn_bank_card: "ဘဏ်ကဒ်",
  btn_photo: "ဓာတ်ပုံ",
  support_attach_photo: "ဓာတ်ပုံ ပူးတွဲရန်",
  support_message_ph: "စာရေးပါ... (Enter ဖြင့်ပို့ရန်၊ Shift+Enter ဖြင့် လိုင်းခွဲရန်)",
  support_message_label: "စာတို",
  support_input_ph: "Type a message or enter amount... (Enter to send, Shift+Enter for new line)",
  btn_send: "ပို့မည်",
  stat_wallet: "ပိုက်ဆံအိတ် လက်ကျန်ငွေ",
  stat_profit: "အမြတ်",
  stat_pending_box: "အနှုတ်ဒေါ်လာ",
  stat_orders: "ပြီးစီး",
  booking_center_title: "ဘိုကင်အော်ဒါ",
  btn_start_order: "ဘိုကင်ရယူရန်",
  btn_deposit: "Deposit",
  btn_withdraw: "Withdraw",
  history_title: "Activity & Order History",
  acc_suspended: "Account Suspended",
  btn_contact_cs: "Contact Support",
  btn_upload_photo: "Upload Photo",
  lbl_account_id: "Account ID",
  lbl_contact: "Contact",
  lbl_balance_status: "Balance & Status",
  status_active: "Active",
  lbl_invite_code: "Invite Code",
  btn_copy_code: "Copy Code",
  lbl_platform_link: "ဖိတ်ကြားလင့်ခ်",
  btn_copy_link: "Copy Link",
  btn_bind_bank: "Bind Bank",
  btn_logout: "Logout",
  signin_verify_title: "ဝင်ရောက်မှုကို အတည်ပြုပါ",
  signin_code_label: "လုံခြုံရေးကုဒ်",
  signin_code_invalid: "ကုဒ် မမှန်ပါ။",
  signin_verification_unavailable: "အတည်ပြုမှုကို ယခုမရနိုင်ပါ။ နောက်မှ ထပ်ကြိုးစားပါ။",
  btn_continue: "ဆက်သွားမယ်",
  btn_continue_to_cs: "ဆက်သွားမည်",
  btn_back: "Back",
  adm_total_users: "Total Users",
  adm_online_users: "Online Users",
  adm_placing_order: "Placing Order",
  adm_live_usd: "Live USD Rate",
  adm_rate_sync_title: "Operations Live Dollar Rate Sync",
  btn_update_rate: "ငွေကြေးပြောင်းမည်",
  btn_1m_drop: "၁ မိနစ် ထိုးကျထားမည်",
  adm_tab_users: "အသုံးပြုသူများ",
  adm_tab_cs: "ဝန်ဆောင်မှု",
  adm_tab_banks: "ဘဏ်အကောင့်များ",
  adm_tab_tiers: "အကျိုးအမြတ် အဆင့်များ ($100–$5,000)",
  btn_acc_info: "အကောင့် အချက်အလက်",
  btn_save_all: "အားလုံးသိမ်းမည်",
  adm_search_user_ph: "အမည်၊ ဖုန်း၊ အီးမေးလ် ရှာရန်...",
  flt_all_users: "အသုံးပြုသူအားလုံး",
  flt_online: "အွန်လိုင်း",
  flt_live_order: "အော်ဒါတင်နေသူ",
  flt_negative: "အနှုတ် / ပိတ်ထားသူ",
  flt_has_rules: "အော်ဒါဖမ်းထားသူ",
  flt_banned: "ပိတ်ပင်ထားသူ",
  flt_verification_all: "အကောင့်အားလုံး",
  flt_verified_accounts: "အတည်ပြုပြီး",
  flt_no_verified_accounts: "အတည်မပြုရသေး",
  btn_verified_filter: "အတည်ပြုပြီး",
  btn_verify_user: "အတည်ပြု",
  btn_revoke_verification: "ရပ်နား",
  btn_delete_user: "ဖျက်",
  btn_reset_orders: "အော်ဒါ ပြန်စ",
  admin_reset_orders_title: "အော်ဒါများကို ပြန်စရန်",
  admin_reset_orders_confirm: "{name} ၏ အော်ဒါတိုးတက်မှုကို 0/30 သို့ ပြန်စမည်။ ဆက်လုပ်မည်လား။",
  admin_verified_badge: "အတည်ပြုပြီး",
  admin_user_delete_title: "အကောင့်ကို ဖျက်ရန်",
  admin_user_delete_confirm: "အကောင့်ဒေတာကို ဖျက်ရန် အတည်ပြုပါ\nအမည်: {name}\nဖုန်း: {phone}\nRealtime Database မှတ်တမ်းများကို ဖယ်ရှားမည်။ Firebase Authentication အကောင့်ကို Firebase Console တွင် ကိုယ်တိုင်ဖျက်ရန် လိုအပ်သည်။",
  admin_user_delete_button: "ဖျက်ရန်",
  admin_user_deleted: "အကောင့်နှင့် ဆက်စပ်ဒေတာကို ဖျက်ပြီးပါပြီ။",
  admin_user_delete_failed: "အကောင့်ကို အပြီးဖျက်၍ မရပါ။",
  admin_user_delete_missing_uid: "Firebase အကောင့် ID မရှိသောကြောင့် cloud ဒေတာနှင့် အကောင့်ကို အပြီးဖျက်၍မရပါ။ အသုံးပြုသူစာရင်းကို ပြန်လည်ရယူပြီး ထပ်စမ်းပါ။",
  admin_user_delete_auth_manual: "Realtime Database မှ အကောင့်ဒေတာကို ဖယ်ရှားပြီးပါပြီ။ Firebase Spark အစီအစဉ်တွင် Authentication အကောင့်ကို Firebase Console > Authentication > Users မှ ကိုယ်တိုင်ဖျက်ပါ။",
  admin_user_delete_partial: "အကောင့်ဖျက်မှု မပြီးစီးပါ။ Realtime Database: {database}; Storage: {storage}; Firebase Authentication: {authentication}.{error}",
  admin_user_delete_not_confirmed: "အကောင့်ဒေတာဖျက်ခြင်းကို အတည်မပြုနိုင်ပါ။",
  admin_user_delete_local_only: "အကောင့်ကို ဤစက်ရှိ local platform state မှသာ ဖယ်ရှားထားသည်။ Firebase cloud data၊ uploaded files နှင့် Authentication account ကို မဖျက်ထားပါ။",
  admin_verification_update_failed: "အတည်ပြုမှု အခြေအနေကို သိမ်း၍ မရပါ။",
  th_user: "အသုံးပြုသူ / ဖုန်း",
  th_balance: "Bal ($)",
  th_negative: "အနှုတ် ($)",
  th_profit_box: "Short ($)",
  th_rules: "ဖမ်းထားသော အော်ဒါများ",
  th_order: "Ord",
  th_status: "အခြေအနေ",
  th_actions: "Act",
  cs_users_heading: "အသုံးပြုသူများ",
  search_short_ph: "ရှာရန်...",
  cs_select_user: "စကားပြောမည့် အသုံးပြုသူကို ရွေးပါ",
  admin_reply_ph: "Reply as Trip Booking Support... (Enter to send, Shift+Enter for new line)",
  adm_banks_sub: "မြန်မာပြည်သုံး Pay / Bank အမျိုးအစားကို ရွေးပြီး အကောင့်အသစ်ထည့်ခြင်း၊ ပုံသေသတ်မှတ်ခြင်း၊ ဖျက်ခြင်း ပြုလုပ်နိုင်သည်။",
  adm_tiers_sub: "Staff-only table. Add or edit Principal (>= $100) and 30-Order Total Profit.",
  lbl_principal: "Principal ($)",
  lbl_profit30: "30-Order Profit ($)",
  btn_confirm: "အတည်ပြုပါ",
  btn_cancel: "ပယ်ဖျက်ရန်",
  th_action: "Action",
  adm_hotels_title: "Hotels Catalog (Europe & Asia · 489 Entries)",
  th_name: "Name",
  th_location: "Location",
  th_stars: "Stars",
  th_price: "Price",
  th_view: "View",
  auth_migration_note: "ရှိပြီးသားအကောင့်ကို ပြန်လည်ချိတ်ဆက်ရန် အရင်သုံးခဲ့သော Email နှင့် ဖုန်းနံပါတ်ဖြင့် အကောင့်ဖွင့်ပြီး စကားဝှက်အသစ် သတ်မှတ်ပါ။",
  lbl_phone_email: "Email or phone number",
  lbl_fullname: "Full Name",
  lbl_phone_opt: "Phone (optional if Email provided)",
  lbl_email_opt: "Email (required)",
  lbl_pass_create: "Password (min 6 chars)",
  btn_book_now: "Book Now",
  order_modal_title: "Booking Order",
  btn_confirm_booking: "Confirm Booking",
  neg_notice_title: "Negative Balance Notice",
  btn_understood: "နားလည်ပါတယ်",
  deposit_title: "Deposit Funds",
  lbl_pay_method: "Payment Method",
  lbl_amount_usd: "Amount ($)",
  btn_confirm_deposit: "Confirm Deposit",
  withdraw_title: "Withdraw Funds",
  btn_submit_withdraw: "Submit Withdrawal",
  bind_bank_title: "Bind Bank Account",
  lbl_bank_wallet: "Bank / Wallet Name",
  lbl_acc_holder: "Account Holder Name",
  lbl_acc_num: "Account Number / Phone",
  btn_save_bank: "Save Bank",
  acc_info_modal_title: "အသုံးပြုသူ အကောင့် အချက်အလက်များ",
  th_invite: "Invite",
  th_device: "Device",
  th_coords: "Coordinates",
  th_updated: "နောက်ဆုံးတွေ့ရှိချိန်",
  th_map: "Map",
  nav_home: "Home",
  nav_service: "Service",
  nav_task: "Task",
  nav_history: "History",
  nav_account: "Account",
  nav_finance: "ငွေကြေးအတက်အကျ",
  home_search_label: "ဟိုတယ် သို့မဟုတ် မိမိ Account ID ကို ရှာရန်",
  home_search_placeholder: "ဟိုတယ်၊ မြို့၊ နိုင်ငံ သို့မဟုတ် မိမိ ID ရှာရန်...",
  home_search_hint: "ဟိုတယ်များကို ရှာပါ သို့မဟုတ် မိမိ Account ID ကို ထည့်ပါ။",
  home_account_lookup_private: "ကိုယ်ရေးအချက်အလက်ကာကွယ်ရန် မိမိအကောင့်ကိုသာ ပြသနိုင်ပါသည်။",
  home_signin_for_account: "မိမိ Account ID ကိုစစ်ဆေးရန် အကောင့်ဝင်ပါ။",
  home_no_results: "ကိုက်ညီသော ဟိုတယ် မတွေ့ပါ။",
  home_account_open: "မိမိ Profile ကိုဖွင့်ရန်",
  finance_simulation_notice: "လေ့ကျင့်ဈေးကွက် ဈေးနှုန်းများနှင့် points အော်ဒါများသည် ငွေသားတန်ဖိုး မရှိပါ။",
  finance_market_title: "BTC / Gold မှတ်တမ်းရလဒ်များ",
  finance_market_notice: "လေ့ကျင့်ဈေးကွက် ဈေးနှုန်းများ · points တွင် ငွေသားတန်ဖိုးမရှိပါ",
  finance_btc: "Bitcoin (BTC)",
  finance_gold: "Gold",
  finance_usd: "USD / MMK",
  finance_up: "အတက်",
  finance_down: "အကျ",
  finance_asset_label: "ပိုင်ဆိုင်မှု",
  finance_prediction_label: "ခန့်မှန်းချက်",
  finance_stake_label: "လောင်းကြေး (points)",
  finance_place_bet: "Points အော်ဒါတင်ရန်",
  finance_points_label: "သင်၏ points:",
  finance_waiting: "နောက်ထပ် ဈေးနှုန်းပြောင်းလဲမှုကို စောင့်နေသည်။",
  finance_round_closes: "{asset} အလှည့်သည် {seconds} စက္ကန့်အတွင်း ပိတ်ပါမည်။",
  finance_direction_up: "▲ အတက်",
  finance_direction_down: "▼ အကျ",
  finance_direction_flat: "● Flat / waiting",
  finance_no_bets: "Points အော်ဒါ မရှိသေးပါ။",
  finance_signin: "Practice points အသုံးပြုရန် အကောင့်ဝင်ပါ။",
  verification_status_unverified: "အကောင့်ကို အတည်မပြုရသေးပါ",
  verification_privacy_note: "လုံခြုံရေးအတွက် မှတ်ပုံတင်စာရွက်စာတမ်းများကို ဤ chat တွင် မတင်ပါနှင့်။",
  verification_contact_button: "အကောင့်အတည်ပြုရန် တောင်းဆိုမည်"
 },
 en: {
  app_title: "Trip Booking — Real-Time Platform",
  brand_name: "Trip Booking",
  notifications_label: "Notifications",
  download_app_button: "Click to download",
  btn_login: "Login",
  btn_register: "Register",
  live_badge: "LIVE",
  new_msg_badge: "NEW MESSAGE",
  reg_success_title: "Registration Successful",
  reg_success_sub: "Welcome to Trip Booking.",
  hero_title: "Premium Stay & Travel Booking",
  hero_sub: "Discover featured stays and plan your next trip.",
  hero_loading: "Featured stay loading...",
  fx_hero_label: "24H MARKET RATE",
  fx_hero_sub: "Practice-market prices · point-based orders",
  fx_24h_pill: "24H",
  fx_chart_title: "Bitcoin (BTC) Trend",
  fx_chart_sub: "Price history · drag or hover to inspect a candle.",
  fx_inspect_hint: "Drag or hover to inspect date and trend.",
  finance_chart_btc: "Bitcoin (BTC) Trend",
  finance_chart_gold: "Gold Trend",
  finance_chart_usd: "USD / MMK Trend",
  promo_heading: "🔥 Hotel Flash Deals & Promotions",
  hotels_heading: "Featured Hotels (Europe & Asia)",
  star_all: "All Stars (1–5★)",
  star_5: "5 Stars",
  star_4: "4 Stars",
  star_3: "3 Stars",
  star_2: "2 Stars",
  star_1: "1 Star",
  sort_default: "Default Order",
  sort_price_asc: "Price: Low to High",
  sort_price_desc: "Price: High to Low",
  sort_stars_desc: "Stars: High to Low",
  search_hotel_ph: "Search hotel, country, city...",
  show_all: "Show All",
  show_less: "Show Less",
  view_btn: "View",
  cs_live_title: "Customer Service Live",
  cs_online_sub: "Online · Live chat with our support team",
  cs_online_count: "active",
  cs_chat_prompt: "Click to continue to customer service",
  btn_chat_now: "Chat Now",
  cs_welcome_greeting: "Hello! Welcome warmly to Trip Booking. How may we help you?",
  chat_image_alt: "View attached image",
  chat_image_sending: "Sending image...",
  chat_image_save: "Save",
  chat_image_copy: "Copy",
  chat_image_close: "Close",
  chat_image_saved: "Image download started",
  chat_image_saved_message: "Check your device's downloads.",
  chat_image_copied: "Image copied to the clipboard.",
  chat_image_copy_failed_title: "Could not copy image",
  chat_image_copy_fallback: "Image clipboard copy is unavailable here. Use Save to download it.",
  chat_image_save_failed_title: "Could not save image",
  chat_image_save_fallback: "Automatic download was unavailable. Reopen the image and use your browser's image save option.",
  chat_message_edit: "Edit",
  chat_message_delete: "Delete",
  chat_message_edit_prompt: "Edit this message",
  chat_message_delete_confirm: "Delete this Customer Service message?",
  chat_message_empty: "A message or attached image is required.",
  chat_message_edited: "edited",
  admin_alert_account_id: "Account ID",
  admin_alert_account_name: "Account Name",
  admin_alert_deposit: "Deposit request",
  admin_alert_withdrawal: "Withdrawal request",
  admin_alert_lucky: "Lucky order triggered",
  admin_alert_finance: "Finance Trend order placed",
  admin_alert_deposit_detail: "Deposit · {amount}",
  admin_alert_withdrawal_detail: "Withdrawal · {amount}",
  admin_alert_lucky_detail: "Lucky order #{order}",
  admin_alert_finance_detail: "{side} · {quantity} {asset} · {price}",
  vip_level_up: "VIP level up",
  btn_bank_card: "Bank Card",
  btn_photo: "Photo",
  support_attach_photo: "Attach photo",
  support_message_ph: "Type a message... (Enter to send, Shift+Enter for a new line)",
  support_message_label: "Message",
  support_input_ph: "Type a message or enter amount... (Enter to send, Shift+Enter for new line)",
  btn_send: "Send",
  stat_wallet: "Wallet Balance",
  stat_profit: "Profit",
  stat_pending_box: "Shortfall",
  stat_orders: "Completed",
  booking_center_title: "Booking Order",
  btn_start_order: "Get Booking",
  btn_deposit: "Deposit",
  btn_withdraw: "Withdraw",
  history_title: "Activity & Order History",
  acc_suspended: "Account Suspended",
  btn_contact_cs: "Contact Support",
  btn_upload_photo: "Upload Photo",
  lbl_account_id: "Account ID",
  lbl_contact: "Contact",
  lbl_balance_status: "Balance & Status",
  status_active: "Active",
  lbl_invite_code: "Invite Code",
  btn_copy_code: "Copy Code",
  lbl_platform_link: "Invite Link",
  btn_copy_link: "Copy Link",
  btn_bind_bank: "Bind Bank",
  btn_logout: "Logout",
  signin_verify_title: "Verify your sign-in",
  signin_code_label: "Security code",
  signin_code_invalid: "That code is incorrect.",
  signin_verification_unavailable: "Verification is temporarily unavailable. Please try again later.",
  btn_continue: "Continue",
  btn_continue_to_cs: "Continue",
  btn_back: "Back",
  adm_total_users: "Total Users",
  adm_online_users: "Online Users",
  adm_placing_order: "Placing Order",
  adm_live_usd: "Live USD Rate",
  adm_rate_sync_title: "Operations Live Dollar Rate Sync",
  btn_update_rate: "Update Rate",
  btn_1m_drop: "1m Drop Hold",
  adm_tab_users: "Users",
  adm_tab_cs: "Customer Service",
  adm_tab_banks: "Bank Accounts",
  adm_tab_tiers: "Profit Tiers ($100–$5,000)",
  btn_acc_info: "Account Info",
  btn_save_all: "Save All",
  adm_search_user_ph: "Search name, phone, email...",
  flt_all_users: "All Users",
  flt_online: "Online",
  flt_live_order: "Placing Order",
  flt_negative: "Negative / Suspended",
  flt_has_rules: "Has Catch Rules",
  flt_banned: "Banned",
  flt_verification_all: "All Accounts",
  flt_verified_accounts: "Verified",
  flt_no_verified_accounts: "No Verified",
  btn_verified_filter: "Verified",
  btn_verify_user: "Verified",
  btn_revoke_verification: "Stop / Revoke",
  btn_delete_user: "Del",
  btn_reset_orders: "Reset orders",
  admin_reset_orders_title: "Reset booking orders",
  admin_reset_orders_confirm: "Reset {name}'s booking progress to 0/30?",
  admin_verified_badge: "Verified",
  admin_user_delete_title: "Delete account",
  admin_user_delete_confirm: "Confirm removal of account data\nName: {name}\nPhone: {phone}\nRealtime Database records will be removed. Delete the Firebase Authentication user manually in Firebase Console.",
  admin_user_delete_button: "Delete",
  admin_user_deleted: "The account and its related data were deleted.",
  admin_user_delete_failed: "The account could not be completely deleted.",
  admin_user_delete_missing_uid: "This account has no Firebase UID, so its cloud data and Authentication account cannot be verified or deleted. Refresh the user list before retrying.",
  admin_user_delete_auth_manual: "Realtime Database account data was removed. On the Firebase Spark plan, delete the Authentication user manually in Firebase Console > Authentication > Users.",
  admin_user_delete_partial: "Account deletion is incomplete. Realtime Database: {database}; Storage: {storage}; Firebase Authentication: {authentication}.{error}",
  admin_user_delete_not_confirmed: "Account data removal could not be confirmed.",
  admin_user_delete_local_only: "The account was removed from this device's local platform state only. Firebase cloud data, uploaded files, and the Authentication account were not deleted.",
  admin_verification_update_failed: "Could not save the verification status.",
  th_user: "User / Phone",
  th_balance: "Bal ($)",
  th_negative: "Negative ($)",
  th_profit_box: "Short ($)",
  th_rules: "Catch Rules",
  th_order: "Ord",
  th_status: "Status",
  th_actions: "Act",
  cs_users_heading: "Users",
  search_short_ph: "Search...",
  cs_select_user: "Select a user to chat",
  admin_reply_ph: "Reply as Trip Booking Support... (Enter to send, Shift+Enter for new line)",
  adm_banks_sub: "Select a Pay / Bank provider to add, manage, or delete accounts.",
  adm_tiers_sub: "Staff-only table. Add or edit Principal (>= $100) and 30-Order Total Profit.",
  lbl_principal: "Principal ($)",
  lbl_profit30: "30-Order Profit ($)",
  btn_confirm: "Confirm",
  btn_cancel: "Cancel",
  th_action: "Action",
  adm_hotels_title: "Hotels Catalog (Europe & Asia · 489 Entries)",
  th_name: "Name",
  th_location: "Location",
  th_stars: "Stars",
  th_price: "Price",
  th_view: "View",
  auth_migration_note: "Existing users: register with the same email and phone to restore your profile and set a new password.",
  lbl_phone_email: "Email or phone number",
  lbl_fullname: "Full Name",
  lbl_phone_opt: "Phone (optional if Email provided)",
  lbl_email_opt: "Email (required)",
  lbl_pass_create: "Password (min 6 chars)",
  btn_book_now: "Book Now",
  order_modal_title: "Booking Order",
  btn_confirm_booking: "Confirm Booking",
  neg_notice_title: "Negative Balance Notice",
  btn_understood: "Understood",
  deposit_title: "Deposit Funds",
  lbl_pay_method: "Payment Method",
  lbl_amount_usd: "Amount ($)",
  btn_confirm_deposit: "Confirm Deposit",
  withdraw_title: "Withdraw Funds",
  btn_submit_withdraw: "Submit Withdrawal",
  bind_bank_title: "Bind Bank Account",
  lbl_bank_wallet: "Bank / Wallet Name",
  lbl_acc_holder: "Account Holder Name",
  lbl_acc_num: "Account Number / Phone",
  btn_save_bank: "Save Bank",
  acc_info_modal_title: "User Account Information",
  th_invite: "Invite",
  th_device: "Device",
  th_coords: "Coordinates",
  th_updated: "Last seen",
  th_map: "Map",
  nav_home: "Home",
  nav_service: "Service",
  nav_task: "Task",
  nav_history: "History",
  nav_account: "Account",
  nav_finance: "Finance Trend",
  home_search_label: "Search hotels or your Account ID",
  home_search_placeholder: "Search hotel, city, country, or your ID...",
  home_search_hint: "Search hotels or enter your own Account ID.",
  home_account_lookup_private: "For privacy, only your own account can be shown here.",
  home_signin_for_account: "Sign in to check your own Account ID.",
  home_no_results: "No matching hotels found.",
  home_account_open: "Open my profile",
  finance_simulation_notice: "Practice-market prices and point-based orders have no cash value.",
  finance_market_title: "BTC / Gold Previous Rounds",
  finance_market_notice: "Practice-market prices · points have no cash value",
  finance_btc: "Bitcoin (BTC)",
  finance_gold: "Gold",
  finance_usd: "USD / MMK",
  finance_up: "Up",
  finance_down: "Down",
  finance_asset_label: "Asset",
  finance_prediction_label: "Prediction",
  finance_stake_label: "Stake (points)",
  finance_place_bet: "Place point order",
  finance_points_label: "Your points:",
  finance_waiting: "Waiting for the next market move.",
  finance_round_closes: "{asset} round closes in {seconds} seconds.",
  finance_direction_up: "▲ Up",
  finance_direction_down: "▼ Down",
  finance_direction_flat: "● Flat / waiting",
  finance_no_bets: "No point orders yet.",
  finance_signin: "Sign in to use practice points.",
  verification_status_unverified: "Account not verified",
  verification_privacy_note: "For your safety, do not upload identity documents in this chat.",
  verification_contact_button: "Request verification"
 },
 th: {
  app_title: "Trip Booking — Real-Time Platform",
  brand_name: "Trip Booking",
  notifications_label: "การแจ้งเตือน",
  download_app_button: "คลิกเพื่อดาวน์โหลด",
  btn_login: "เข้าสู่ระบบ",
  btn_register: "สมัครสมาชิก",
  auth_remember_credentials: "จดจำหมายเลขโทรศัพท์บนอุปกรณ์นี้",
  lbl_invite_code: "รหัสเชิญ",
  reg_invite_placeholder: "ป้อนรหัสเชิญ",
  auth_terms_agreement: "ฉันยอมรับข้อกำหนดและเงื่อนไขของแพลตฟอร์ม",
  image_upload_title: "อัปโหลดรูปภาพไม่สำเร็จ",
  image_upload_failed: "ไม่สามารถอัปโหลดรูปภาพได้ โปรดลองอีกครั้ง",
  live_badge: "LIVE",
  new_msg_badge: "ข้อความใหม่",
  reg_success_title: "สมัครสมาชิกสำเร็จ",
  reg_success_sub: "ยินดีตินรับสู่ Trip Booking",
  hero_title: "Premium Stay & Travel Booking",
  hero_sub: "ค้นหาที่พักแนะนำและวางแผนการเดินทางครั้งต่อไป",
  hero_loading: "กำลังโหลดที่พักแนะนำ...",
  promo_heading: "🔥 ดีลแฟลชและโปรโมชันโรงแรม",
  hotels_heading: "โรงแรมแนะนำ (ยุโรปและเอเชีย)",
  show_all: "แสดงทั้งหมด",
  show_less: "ย่อรายการ",
  view_btn: "ดูรายละเอียด",
  cs_live_title: "แชตบริการลูกค้าออนไลน์",
  cs_online_sub: "ออนไลน์ · แชตสดกับทีมสนับสนุนของเรา",
  cs_online_count: "กำลังใช้งาน",
  cs_chat_prompt: "คลิกเพื่อสนทนากับฝ่ายบริการลูกค้า",
  btn_chat_now: "แชตเลย",
  cs_welcome_greeting: "สวัสดีค่ะ ยินดีต้อนรับสู่ TripBooking อย่างอบอุ่น มีอะไรให้เราช่วยเหลือไหมคะ",
  nav_home: "หน้าแรก",
  nav_service: "บริการ",
  nav_task: "งานจอง",
  nav_history: "ประวัติ",
  nav_account: "บัญชี",
  nav_finance: "แนวโน้มการเงิน",
  btn_confirm: "ยืนยัน",
  btn_cancel: "ยกเลิก",
  booking_confirm_button: "ยืนยันการจอง",
  booking_progress_label: "ความคืบหน้าการจอง",
  booking_hold_confirm_button: "ยืนยัน",
  booking_hold_status: "พักรายการ",
  booking_lucky_status: "คำสั่งซื้อพิเศษ",
  booking_lucky_order: "คำสั่งซื้อพิเศษ",
  admin_booking_rest: "เริ่มรอบการจองใหม่",
  adm_hotels_title: "รายชื่อโรงแรม (ยุโรปและเอเชีย · 489 แห่ง)"
 },
 zh: {
  app_title: "Trip Booking — Real-Time Platform",
  brand_name: "Trip Booking",
  notifications_label: "通知",
  download_app_button: "点击下载",
  btn_login: "登录",
  btn_register: "注册",
  live_badge: "LIVE",
  new_msg_badge: "新消息",
  reg_success_title: "注册成功",
  reg_success_sub: "欢迎来到 Trip Booking。",
  hero_title: "Premium Stay & Travel Booking",
  hero_sub: "探索精选住宿，规划下一次旅行。",
  hero_loading: "正在加载精选酒店...",
  promo_heading: "🔥 酒店限时特惠与促销",
  promo_sub: "每8秒自动滑动 · 支持左右拖动 · 每3天非顺序替换",
  hotels_heading: "精选酒店（欧洲与亚洲）",
  show_all: "显示全部",
  show_less: "收起列表",
  view_btn: "查看",
  cs_live_title: "在线客服",
  cs_online_sub: "在线 · 与我们的支持团队实时聊天",
  cs_online_count: "活跃",
  cs_chat_prompt: "点击继续联系在线客服",
  btn_chat_now: "立即咨询",
  cs_welcome_greeting: "您好！欢迎来到 TripBooking。请问有什么可以帮您？",
  nav_home: "首页",
  nav_service: "客服",
  nav_task: "任务",
  nav_history: "历史",
  nav_account: "我的",
  nav_finance: "金融趋势",
  adm_hotels_title: "酒店目录（欧洲与亚洲 · 共489家）"
 }
};

Object.entries(window.TB_I18N_OVERRIDES || {}).forEach(([lang, overrides]) => {
 I18N[lang] = Object.assign(I18N[lang] || {}, overrides);
});

const I18N_TEXT_ORIGINALS = new WeakMap();
let translationObserver = null;
let translatingText = false;

function escapeHtml(str) {
 return String(str || "")
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;")
  .replace(/'/g, "&#39;");
}

function formatMoney(val) {
 const n = Number(val) || 0;
 return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatMmk(val) {
 const n = Number(val) || 0;
 return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " MMK";
}

function formatExactHistoryDateTime(value = new Date()) {
 let date;
 if (value instanceof Date) {
  date = value;
 } else if (typeof value === "number" || (typeof value === "string" && /^\d{10,13}$/.test(value))) {
  const numeric = Number(value);
  date = new Date(numeric < 1e12 ? numeric * 1000 : numeric);
 } else {
  const text = String(value || "").trim();
  const zonedDate = /^\d{4}-\d{2}-\d{2}T.*(?:Z|[+-]\d{2}:?\d{2})$/i.test(text);
  if (zonedDate) {
   date = new Date(text);
  } else {
   const fullDate = text.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?/);
   if (fullDate) {
    date = new Date(
     Number(fullDate[1]),
     Number(fullDate[2]) - 1,
     Number(fullDate[3]),
     Number(fullDate[4]),
     Number(fullDate[5]),
     Number(fullDate[6] || 0)
    );
   } else {
    const timeOnly = text.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?(?:\s*(AM|PM))?$/i);
    if (timeOnly) {
     date = new Date();
     let hours = Number(timeOnly[1]);
     if (timeOnly[4]) hours = hours % 12 + (timeOnly[4].toUpperCase() === "PM" ? 12 : 0);
     date.setHours(hours, Number(timeOnly[2]), Number(timeOnly[3] || 0), 0);
    } else {
     date = new Date(text);
    }
   }
  }
 }
 if (Number.isNaN(date.getTime())) date = new Date();
 const pad = (part) => String(part).padStart(2, "0");
 return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function formatDateTimeLabel(ts, tf = "1D") {
 const d = new Date(ts || Date.now());
 if (tf === "1D") {
  return d.toLocaleString([], { month: "short", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" });
 }
 return d.toLocaleDateString([], { year: "numeric", month: "short", day: "2-digit" });
}

function getCurrentLang() {
 const sel = document.getElementById("language");
 return (sel && isLanguageSupported(sel.value)) ? sel.value : "my";
}

function isLanguageSupported(lang) {
 return Boolean(I18N[lang] || window.TB_LANGUAGES?.some((language) => language.code === lang));
}

function setLanguageDirection(lang) {
 const rtlLanguages = new Set(["ar", "dv", "he", "ku", "ps", "prs", "fa", "ur"]);
 document.documentElement.lang = lang;
 document.documentElement.dir = rtlLanguages.has(lang) ? "rtl" : "ltr";
}

function t(key) {
 const lang = getCurrentLang();
 const source = I18N.en?.[key];
 const selected = I18N[lang]?.[key];
 if (lang === "en") return selected || source || key;
 if (selected && selected !== source) return selected;
 if (source) {
  const translated = getTranslatedText(source, lang);
  if (translated !== source) return translated;
 }
 return selected || source || key;
}

function getTranslatedText(source, lang = getCurrentLang()) {
 const translations = window.TB_I18N_TEXT || {};
 const direct = translations[lang]?.[source] ?? translations.en?.[source];
 if (direct !== undefined) return direct;
 const patterns = window.TB_I18N_PATTERNS?.[lang] || [];
 for (const [pattern, replacement] of patterns) {
  const match = source.match(pattern);
  if (match) return source.replace(pattern, replacement);
 }
 return source;
}

function isChatHistoryText(node) {
 return Boolean(node.parentElement?.closest("#supportMessages, #adminCsMessages, #csToastPreview"));
}

function translateTextNode(node, oldValue) {
 if (!node || translatingText || isChatHistoryText(node)) return;
 const parent = node.parentElement;
 if (parent?.closest("[data-i18n], [data-i18n-exempt]")) return;
 if (oldValue !== undefined && node.__tbTranslationValue === oldValue && node.nodeValue !== oldValue) {
  I18N_TEXT_ORIGINALS.set(node, node.nodeValue);
 }
 if (!I18N_TEXT_ORIGINALS.has(node)) I18N_TEXT_ORIGINALS.set(node, node.nodeValue);
 const original = I18N_TEXT_ORIGINALS.get(node);
 const leading = original.match(/^\s*/)?.[0] || "";
 const trailing = original.match(/\s*$/)?.[0] || "";
 const source = original.trim();
 if (!source) return;
 const translated = getTranslatedText(source);
 const nextValue = `${leading}${translated}${trailing}`;
 if (node.nodeValue !== nextValue) {
  translatingText = true;
  node.nodeValue = nextValue;
  translatingText = false;
 }
 node.__tbTranslationValue = nextValue;
}

function translateUnkeyedAttributes() {
 const attributes = ["aria-label", "placeholder", "title", "alt"];
 document.querySelectorAll("*").forEach((el) => {
  attributes.forEach((attribute) => {
   if (!el.hasAttribute(attribute) || el.hasAttribute(`data-i18n-${attribute}`)) return;
   el.__tbI18nAttributeSources = el.__tbI18nAttributeSources || {};
   const original = el.__tbI18nAttributeSources[attribute] ?? el.getAttribute(attribute);
   el.__tbI18nAttributeSources[attribute] = original;
   const translated = getTranslatedText(original);
   if (el.getAttribute(attribute) !== translated) el.setAttribute(attribute, translated);
  });
 });
}

function translateUnkeyedText(root = document) {
 const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
 while (walker.nextNode()) translateTextNode(walker.currentNode);
}

function startTranslationObserver() {
 if (translationObserver || !document.body) return;
 translationObserver = new MutationObserver((records) => {
  records.forEach((record) => {
   if (record.type === "characterData") {
    translateTextNode(record.target, record.oldValue);
    return;
   }
   record.addedNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
    else if (node.nodeType === Node.ELEMENT_NODE) translateUnkeyedText(node);
   });
  });
 });
 translationObserver.observe(document.body, {
  childList: true,
  characterData: true,
  characterDataOldValue: true,
  subtree: true
 });
}

function applyTranslations() {
 document.querySelectorAll("[data-i18n]").forEach((el) => {
  const k = el.getAttribute("data-i18n");
  if (k) el.textContent = t(k);
 });
 document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
  const k = el.getAttribute("data-i18n-placeholder");
  if (k) el.placeholder = t(k);
 });
 ["title", "aria-label", "placeholder"].forEach((attribute) => {
  document.querySelectorAll(`[data-i18n-${attribute}]`).forEach((el) => {
   const key = el.getAttribute(`data-i18n-${attribute}`);
   if (key) el.setAttribute(attribute, t(key));
  });
 });
 document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
  const key = el.getAttribute("data-i18n-alt");
  if (key) el.setAttribute("alt", t(key));
 });
 translateUnkeyedAttributes();
 translateUnkeyedText();
 refreshPasswordVisibilityLabels();
}
window.TB_T = t;
window.TB_TRANSLATE_TEXT = getTranslatedText;
startTranslationObserver();

function changeLanguage(lang) {
 const safeLang = isLanguageSupported(lang) ? lang : "my";
 const sel = document.getElementById("language");
 if (sel) sel.value = safeLang;
 writeLocalStorageItem("tb_preferred_lang", safeLang);
 setLanguageDirection(safeLang);
 refreshPhoneCountrySelectors();
 if (typeof bookingCycle !== "undefined" && bookingCycle.selectedStar) {
  bookingCycle.selectedComment = "";
  const commentEl = document.getElementById("bookingCommentInput");
  if (commentEl) commentEl.value = "";
  const toggleEl = document.getElementById("bookingReviewToggle");
  if (toggleEl) toggleEl.textContent = t("booking_good_reviews");
  highlightSelectedStarOnly(bookingCycle.selectedStar);
  renderBookingPresetList();
  updateBookingReviewValidation();
 }
 syncAllUI();
 applyTranslations();
}

function passwordVisibilityIcon(visible) {
 return visible
  ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/><path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c5.2 0 9 4.5 10 7a11.8 11.8 0 0 1-3.1 4.2"/><path d="M6.2 6.2A12 12 0 0 0 2 12c1 2.5 4.8 7 10 7 1.1 0 2.1-.2 3.1-.6"/></svg>'
  : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
}

function refreshPasswordVisibilityLabels() {
 document.querySelectorAll(".password-visibility-toggle").forEach((button) => {
  const input = button.parentElement?.querySelector("input");
  if (!input) return;
  const key = input.type === "password" ? "password_toggle_show" : "password_toggle_hide";
  button.setAttribute("data-i18n-title", key);
  button.setAttribute("aria-label", t(key));
  button.title = t(key);
 });
}

function initializePasswordVisibilityToggles(root = document) {
 const inputs = [];
 if (root instanceof Element && root.matches('input[type="password"]')) inputs.push(root);
 if (root.querySelectorAll) inputs.push(...root.querySelectorAll('input[type="password"]'));
 inputs.forEach((input) => {
  if (input.dataset.passwordToggleInitialized === "1") return;
  const control = document.createElement("div");
  control.className = "password-input-control";
  input.parentNode.insertBefore(control, input);
  control.appendChild(input);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "password-visibility-toggle";
  button.innerHTML = passwordVisibilityIcon(false);
  button.addEventListener("click", () => {
   const visible = input.type === "password";
   input.type = visible ? "text" : "password";
   button.innerHTML = passwordVisibilityIcon(visible);
   refreshPasswordVisibilityLabels();
  });
  control.appendChild(button);
  input.dataset.passwordToggleInitialized = "1";
 });
 refreshPasswordVisibilityLabels();
}

function observePasswordVisibilityInputs() {
 initializePasswordVisibilityToggles();
 const observer = new MutationObserver((records) => {
  records.forEach((record) => record.addedNodes.forEach((node) => {
   if (node.nodeType === Node.ELEMENT_NODE) initializePasswordVisibilityToggles(node);
  }));
 });
 observer.observe(document.body, { childList: true, subtree: true });
}

function toggleTheme() {
 document.body.classList.toggle("dark");
 writeLocalStorageItem("tb_theme_mode", document.body.classList.contains("dark") ? "dark" : "light");
 drawFxChart();
}

function buildHistoricalSeriesForTimeframe(tf, anchorRate = DEFAULT_FX_RATE) {
 const now = Date.now();
 const dayMs = 24 * 60 * 60 * 1000;
 const configs = {
  "1D": { count: 48, stepMs: 30 * 60 * 1000, amp: 24 },
  "1W": { count: 28, stepMs: 6 * 60 * 60 * 1000, amp: 48 },
  "1M": { count: 30, stepMs: dayMs, amp: 72 },
  "6M": { count: 45, stepMs: 4 * dayMs, amp: 105 },
  "1Y": { count: 60, stepMs: 6 * dayMs, amp: 130 }
 };
 const cfg = configs[tf] || configs["1D"];
 const points = [];
 let cur = Number(anchorRate) || FX_BASE_RATE;
 const low = Number(window.FX_MIN_BAND || FX_MIN_BAND);
 const high = Number(window.FX_MAX_BAND || FX_MAX_BAND);

 for (let i = cfg.count - 1; i >= 0; i--) {
  const ts = now - i * cfg.stepMs;
  const wave = Math.sin(i * 0.63 + tf.length) * (cfg.amp * 0.45) + Math.cos(i * 1.47) * (cfg.amp * 0.35);
  const randStep = (Math.random() - 0.49) * (cfg.amp * 0.32);
  let next = cur + wave * 0.14 + randStep;
  if (i === 0) {
   next = Number(anchorRate) || cur;
  }
  next = Math.max(low, Math.min(high, Number(next.toFixed(2))));
  const prevRate = points.length ? points[points.length - 1].rate : cur;
  const dir = next > prevRate ? "up" : next < prevRate ? "down" : "flat";
  points.push({ ts, rate: next, dir });
  cur = next;
 }
 return points;
}
const DEFAULT_PROFIT_TIERS = [
 { principal: 100, profit30: 25.00 },
 { principal: 200, profit30: 50.20 },
 { principal: 300, profit30: 75.60 },
 { principal: 400, profit30: 101.20 },
 { principal: 500, profit30: 127.00 },
 { principal: 600, profit30: 152.64 },
 { principal: 700, profit30: 178.36 },
 { principal: 800, profit30: 204.16 },
 { principal: 900, profit30: 230.04 },
 { principal: 1000, profit30: 258.00 },
 { principal: 1100, profit30: 284.24 },
 { principal: 1200, profit30: 310.56 },
 { principal: 1300, profit30: 336.96 },
 { principal: 1400, profit30: 363.44 },
 { principal: 1500, profit30: 390.00 },
 { principal: 1600, profit30: 416.64 },
 { principal: 1700, profit30: 443.36 },
 { principal: 1800, profit30: 470.16 },
 { principal: 1900, profit30: 497.04 },
 { principal: 2000, profit30: 526.00 },
 { principal: 2100, profit30: 553.14 },
 { principal: 2200, profit30: 580.36 },
 { principal: 2300, profit30: 607.66 },
 { principal: 2400, profit30: 635.04 },
 { principal: 2500, profit30: 662.50 },
 { principal: 2600, profit30: 696.80 },
 { principal: 2700, profit30: 726.30 },
 { principal: 2800, profit30: 756.00 },
 { principal: 2900, profit30: 785.90 },
 { principal: 3000, profit30: 810.00 },
 { principal: 3100, profit30: 838.55 },
 { principal: 3200, profit30: 867.20 },
 { principal: 3300, profit30: 895.95 },
 { principal: 3400, profit30: 924.80 },
 { principal: 3500, profit30: 953.75 },
 { principal: 3600, profit30: 982.80 },
 { principal: 3700, profit30: 1011.95 },
 { principal: 3800, profit30: 1041.20 },
 { principal: 3900, profit30: 1070.55 },
 { principal: 4000, profit30: 1100.00 },
 { principal: 4100, profit30: 1129.55 },
 { principal: 4200, profit30: 1159.20 },
 { principal: 4300, profit30: 1188.95 },
 { principal: 4400, profit30: 1218.80 },
 { principal: 4500, profit30: 1248.75 },
 { principal: 4600, profit30: 1278.80 },
 { principal: 4700, profit30: 1308.95 },
 { principal: 4800, profit30: 1339.20 },
 { principal: 4900, profit30: 1369.55 },
 { principal: 5000, profit30: 1400.00 },
 { principal: 5500, profit30: 1551.00 },
 { principal: 6000, profit30: 1704.00 },
 { principal: 6500, profit30: 1859.00 },
 { principal: 7000, profit30: 2016.00 },
 { principal: 7500, profit30: 2175.00 },
 { principal: 8000, profit30: 2320.00 },
 { principal: 8500, profit30: 2482.00 },
 { principal: 9000, profit30: 2646.00 },
 { principal: 9500, profit30: 2812.00 },
 { principal: 10000, profit30: 2980.00 }
];
const PROFIT_TIERS_VERSION = 2;
let profitTiersMigrationPending = false;
window.TB_PROFIT_TIERS_VERSION = PROFIT_TIERS_VERSION;

function normalizeProfitTiers(tiers, version) {
 if (Number(version) >= PROFIT_TIERS_VERSION && Array.isArray(tiers)) return tiers;
 const merged = new Map();
 (Array.isArray(tiers) ? tiers : []).forEach((tier) => {
  const principal = Number(tier?.principal);
  const profit30 = Number(tier?.profit30);
  if (Number.isFinite(principal) && principal >= 100 && Number.isFinite(profit30) && profit30 >= 0) {
   merged.set(principal, { principal, profit30 });
  }
 });
 DEFAULT_PROFIT_TIERS.forEach((tier) => {
  if (!merged.has(tier.principal)) merged.set(tier.principal, { ...tier });
 });
 return Array.from(merged.values()).sort((a, b) => a.principal - b.principal);
}
window.TB_NORMALIZE_PROFIT_TIERS = normalizeProfitTiers;

function createDefaultState() {
 const now = Date.now();
 const ticks = [];
 let cur = DEFAULT_FX_RATE;
 const minB = Number(window.FX_MIN_BAND || FX_MIN_BAND);
 const maxB = Number(window.FX_MAX_BAND || FX_MAX_BAND);
 for (let i = 45; i >= 0; i--) {
  const jitter = Math.sin(i * 0.85) * 28 + Math.cos(i * 1.9) * 19 + (Math.random() - 0.5) * 12;
  cur = Math.max(minB, Math.min(maxB, Number((DEFAULT_FX_RATE + jitter).toFixed(2))));
  ticks.push({ ts: now - i * 2000, rate: cur, dir: i % 2 === 0 ? "up" : "down" });
 }
 return {
  users: [],
  publicCodeMigrationVersion: 0,
  messages: {},
  adminBankAccounts: [],
profitTiers: DEFAULT_PROFIT_TIERS.map((tier) => ({ ...tier })),
profitTiersVersion: PROFIT_TIERS_VERSION,
investmentTable: [
  { principal: 100, profit30: 25, total: 125, roiPercent: "25.00%" },
  { principal: 150, profit30: 28, total: 178, roiPercent: "18.67%" },
  { principal: 200, profit30: 30, total: 230, roiPercent: "15.00%" },
  { principal: 250, profit30: 33, total: 283, roiPercent: "13.20%" },
  { principal: 300, profit30: 35, total: 335, roiPercent: "11.67%" },
  { principal: 350, profit30: 38, total: 388, roiPercent: "10.86%" },
  { principal: 400, profit30: 40, total: 440, roiPercent: "10.00%" },
  { principal: 450, profit30: 43, total: 493, roiPercent: "9.56%" },
  { principal: 500, profit30: 45, total: 545, roiPercent: "9.00%" },
  { principal: 550, profit30: 48, total: 598, roiPercent: "8.73%" },
  { principal: 600, profit30: 50, total: 650, roiPercent: "8.33%" },
  { principal: 650, profit30: 53, total: 703, roiPercent: "8.15%" },
  { principal: 700, profit30: 55, total: 755, roiPercent: "7.86%" },
  { principal: 750, profit30: 58, total: 808, roiPercent: "7.73%" },
  { principal: 800, profit30: 60, total: 860, roiPercent: "7.50%" },
  { principal: 850, profit30: 63, total: 913, roiPercent: "7.41%" },
  { principal: 900, profit30: 65, total: 965, roiPercent: "7.22%" },
  { principal: 950, profit30: 68, total: 1018, roiPercent: "7.16%" },
  { principal: 1000, profit30: 70, total: 1070, roiPercent: "7.00%" },
  { principal: 1050, profit30: 73, total: 1123, roiPercent: "6.95%" },
  { principal: 1100, profit30: 75, total: 1175, roiPercent: "6.82%" },
  { principal: 1150, profit30: 78, total: 1228, roiPercent: "6.78%" },
  { principal: 1200, profit30: 80, total: 1280, roiPercent: "6.67%" },
  { principal: 1250, profit30: 83, total: 1333, roiPercent: "6.64%" },
  { principal: 1300, profit30: 85, total: 1385, roiPercent: "6.54%" },
  { principal: 1350, profit30: 88, total: 1438, roiPercent: "6.52%" },
  { principal: 1400, profit30: 90, total: 1490, roiPercent: "6.43%" },
  { principal: 1450, profit30: 93, total: 1543, roiPercent: "6.41%" },
  { principal: 1500, profit30: 95, total: 1595, roiPercent: "6.33%" },
  { principal: 1550, profit30: 98, total: 1648, roiPercent: "6.32%" },
  { principal: 1600, profit30: 100, total: 1700, roiPercent: "6.25%" },
  { principal: 1650, profit30: 103, total: 1753, roiPercent: "6.24%" },
  { principal: 1700, profit30: 105, total: 1805, roiPercent: "6.18%" },
  { principal: 1750, profit30: 108, total: 1858, roiPercent: "6.17%" },
  { principal: 1800, profit30: 110, total: 1910, roiPercent: "6.11%" },
  { principal: 1850, profit30: 113, total: 1963, roiPercent: "6.11%" },
  { principal: 1900, profit30: 115, total: 2015, roiPercent: "6.05%" },
  { principal: 1950, profit30: 118, total: 2068, roiPercent: "6.05%" },
  { principal: 2000, profit30: 120, total: 2120, roiPercent: "6.00%" },
  { principal: 2050, profit30: 123, total: 2173, roiPercent: "6.00%" },
  { principal: 2100, profit30: 125, total: 2225, roiPercent: "5.95%" },
  { principal: 2150, profit30: 128, total: 2278, roiPercent: "5.95%" },
  { principal: 2200, profit30: 130, total: 2330, roiPercent: "5.91%" },
  { principal: 2250, profit30: 133, total: 2383, roiPercent: "5.91%" },
  { principal: 2300, profit30: 135, total: 2435, roiPercent: "5.87%" },
  { principal: 2350, profit30: 138, total: 2488, roiPercent: "5.87%" },
  { principal: 2400, profit30: 140, total: 2540, roiPercent: "5.83%" },
  { principal: 2450, profit30: 143, total: 2593, roiPercent: "5.84%" },
  { principal: 2500, profit30: 145, total: 2645, roiPercent: "5.80%" },
  { principal: 2550, profit30: 148, total: 2698, roiPercent: "5.80%" },
  { principal: 2600, profit30: 150, total: 2750, roiPercent: "5.77%" },
  { principal: 2650, profit30: 153, total: 2803, roiPercent: "5.77%" },
  { principal: 2700, profit30: 155, total: 2855, roiPercent: "5.74%" },
  { principal: 2750, profit30: 158, total: 2908, roiPercent: "5.75%" },
  { principal: 2800, profit30: 160, total: 2960, roiPercent: "5.71%" },
  { principal: 2850, profit30: 163, total: 3013, roiPercent: "5.72%" },
  { principal: 2900, profit30: 165, total: 3065, roiPercent: "5.69%" },
  { principal: 2950, profit30: 168, total: 3118, roiPercent: "5.69%" },
  { principal: 3000, profit30: 170, total: 3170, roiPercent: "5.67%" },
  { principal: 3050, profit30: 173, total: 3223, roiPercent: "5.67%" },
  { principal: 3100, profit30: 175, total: 3275, roiPercent: "5.65%" },
  { principal: 3150, profit30: 178, total: 3328, roiPercent: "5.65%" },
  { principal: 3200, profit30: 180, total: 3380, roiPercent: "5.63%" },
  { principal: 3250, profit30: 183, total: 3433, roiPercent: "5.63%" },
  { principal: 3300, profit30: 185, total: 3485, roiPercent: "5.61%" },
  { principal: 3350, profit30: 188, total: 3538, roiPercent: "5.61%" },
  { principal: 3400, profit30: 190, total: 3590, roiPercent: "5.59%" },
  { principal: 3450, profit30: 193, total: 3643, roiPercent: "5.59%" },
  { principal: 3500, profit30: 195, total: 3695, roiPercent: "5.57%" },
  { principal: 3550, profit30: 198, total: 3748, roiPercent: "5.58%" },
  { principal: 3600, profit30: 200, total: 3800, roiPercent: "5.56%" },
  { principal: 3650, profit30: 203, total: 3853, roiPercent: "5.56%" },
  { principal: 3700, profit30: 205, total: 3905, roiPercent: "5.54%" },
  { principal: 3750, profit30: 208, total: 3958, roiPercent: "5.55%" },
  { principal: 3800, profit30: 210, total: 4010, roiPercent: "5.53%" },
  { principal: 3850, profit30: 213, total: 4063, roiPercent: "5.53%" },
  { principal: 3900, profit30: 215, total: 4115, roiPercent: "5.51%" },
  { principal: 3950, profit30: 218, total: 4168, roiPercent: "5.52%" },
  { principal: 4000, profit30: 220, total: 4220, roiPercent: "5.50%" },
  { principal: 4050, profit30: 223, total: 4273, roiPercent: "5.50%" },
  { principal: 4100, profit30: 225, total: 4325, roiPercent: "5.49%" },
  { principal: 4150, profit30: 228, total: 4378, roiPercent: "5.49%" },
  { principal: 4200, profit30: 230, total: 4430, roiPercent: "5.48%" },
  { principal: 4250, profit30: 233, total: 4483, roiPercent: "5.48%" },
  { principal: 4300, profit30: 235, total: 4535, roiPercent: "5.47%" },
  { principal: 4350, profit30: 238, total: 4588, roiPercent: "5.47%" },
  { principal: 4400, profit30: 240, total: 4640, roiPercent: "5.45%" },
  { principal: 4450, profit30: 243, total: 4693, roiPercent: "5.46%" },
  { principal: 4500, profit30: 245, total: 4745, roiPercent: "5.44%" },
  { principal: 4550, profit30: 248, total: 4798, roiPercent: "5.45%" },
  { principal: 4600, profit30: 250, total: 4850, roiPercent: "5.43%" },
  { principal: 4650, profit30: 253, total: 4903, roiPercent: "5.44%" },
  { principal: 4700, profit30: 255, total: 4955, roiPercent: "5.43%" },
  { principal: 4750, profit30: 258, total: 5008, roiPercent: "5.43%" },
  { principal: 4800, profit30: 260, total: 5060, roiPercent: "5.42%" },
  { principal: 4850, profit30: 263, total: 5113, roiPercent: "5.42%" },
  { principal: 4900, profit30: 265, total: 5165, roiPercent: "5.41%" },
  { principal: 4950, profit30: 268, total: 5218, roiPercent: "5.41%" },
  { principal: 5000, profit30: 270, total: 5270, roiPercent: "5.40%" },
  { principal: 5050, profit30: 273, total: 5323, roiPercent: "5.41%" },
  { principal: 5100, profit30: 275, total: 5375, roiPercent: "5.39%" },
  { principal: 5150, profit30: 278, total: 5428, roiPercent: "5.40%" },
  { principal: 5200, profit30: 280, total: 5480, roiPercent: "5.38%" },
  { principal: 5250, profit30: 283, total: 5533, roiPercent: "5.39%" },
  { principal: 5300, profit30: 285, total: 5585, roiPercent: "5.38%" },
  { principal: 5350, profit30: 288, total: 5638, roiPercent: "5.38%" },
  { principal: 5400, profit30: 290, total: 5690, roiPercent: "5.37%" },
  { principal: 5450, profit30: 293, total: 5743, roiPercent: "5.37%" },
  { principal: 5500, profit30: 295, total: 5795, roiPercent: "5.36%" },
  { principal: 5550, profit30: 298, total: 5848, roiPercent: "5.37%" },
  { principal: 5600, profit30: 300, total: 5900, roiPercent: "5.36%" },
  { principal: 5650, profit30: 303, total: 5953, roiPercent: "5.36%" },
  { principal: 5700, profit30: 305, total: 6005, roiPercent: "5.35%" },
  { principal: 5750, profit30: 308, total: 6058, roiPercent: "5.36%" },
  { principal: 5800, profit30: 310, total: 6110, roiPercent: "5.34%" },
  { principal: 5850, profit30: 313, total: 6163, roiPercent: "5.35%" },
  { principal: 5900, profit30: 315, total: 6215, roiPercent: "5.34%" },
  { principal: 5950, profit30: 318, total: 6268, roiPercent: "5.34%" },
  { principal: 6000, profit30: 320, total: 6320, roiPercent: "5.33%" },
  { principal: 6050, profit30: 323, total: 6373, roiPercent: "5.34%" },
  { principal: 6100, profit30: 325, total: 6425, roiPercent: "5.33%" },
  { principal: 6150, profit30: 328, total: 6478, roiPercent: "5.33%" },
  { principal: 6200, profit30: 330, total: 6530, roiPercent: "5.32%" },
  { principal: 6250, profit30: 333, total: 6583, roiPercent: "5.33%" },
  { principal: 6300, profit30: 335, total: 6635, roiPercent: "5.32%" },
  { principal: 6350, profit30: 338, total: 6688, roiPercent: "5.32%" },
  { principal: 6400, profit30: 340, total: 6740, roiPercent: "5.31%" },
  { principal: 6450, profit30: 343, total: 6793, roiPercent: "5.32%" },
  { principal: 6500, profit30: 345, total: 6845, roiPercent: "5.31%" },
  { principal: 6550, profit30: 348, total: 6898, roiPercent: "5.31%" },
  { principal: 6600, profit30: 350, total: 6950, roiPercent: "5.30%" },
  { principal: 6650, profit30: 353, total: 7003, roiPercent: "5.31%" },
  { principal: 6700, profit30: 355, total: 7055, roiPercent: "5.30%" },
  { principal: 6750, profit30: 358, total: 7108, roiPercent: "5.30%" },
  { principal: 6800, profit30: 360, total: 7160, roiPercent: "5.29%" },
  { principal: 6850, profit30: 363, total: 7213, roiPercent: "5.30%" },
  { principal: 6900, profit30: 365, total: 7265, roiPercent: "5.29%" },
  { principal: 6950, profit30: 368, total: 7318, roiPercent: "5.30%" },
  { principal: 7000, profit30: 370, total: 7370, roiPercent: "5.29%" },
  { principal: 7050, profit30: 373, total: 7423, roiPercent: "5.29%" },
  { principal: 7100, profit30: 375, total: 7475, roiPercent: "5.28%" },
  { principal: 7150, profit30: 378, total: 7528, roiPercent: "5.28%" },
  { principal: 7200, profit30: 380, total: 7580, roiPercent: "5.28%" },
  { principal: 7250, profit30: 383, total: 7633, roiPercent: "5.28%" },
  { principal: 7300, profit30: 385, total: 7685, roiPercent: "5.27%" },
  { principal: 7350, profit30: 388, total: 7738, roiPercent: "5.28%" },
  { principal: 7400, profit30: 390, total: 7790, roiPercent: "5.27%" },
  { principal: 7450, profit30: 393, total: 7843, roiPercent: "5.28%" },
  { principal: 7500, profit30: 395, total: 7895, roiPercent: "5.27%" },
  { principal: 7550, profit30: 398, total: 7948, roiPercent: "5.27%" },
  { principal: 7600, profit30: 400, total: 8000, roiPercent: "5.26%" },
  { principal: 7650, profit30: 403, total: 8053, roiPercent: "5.27%" },
  { principal: 7700, profit30: 405, total: 8105, roiPercent: "5.26%" },
  { principal: 7750, profit30: 408, total: 8158, roiPercent: "5.26%" },
  { principal: 7800, profit30: 410, total: 8210, roiPercent: "5.26%" },
  { principal: 7850, profit30: 413, total: 8263, roiPercent: "5.26%" },
  { principal: 7900, profit30: 415, total: 8315, roiPercent: "5.25%" },
  { principal: 7950, profit30: 418, total: 8368, roiPercent: "5.26%" },
  { principal: 8000, profit30: 420, total: 8420, roiPercent: "5.25%" },
  { principal: 8050, profit30: 423, total: 8473, roiPercent: "5.25%" },
  { principal: 8100, profit30: 425, total: 8525, roiPercent: "5.25%" },
  { principal: 8150, profit30: 428, total: 8578, roiPercent: "5.25%" },
  { principal: 8200, profit30: 430, total: 8630, roiPercent: "5.24%" },
  { principal: 8250, profit30: 433, total: 8683, roiPercent: "5.25%" },
  { principal: 8300, profit30: 435, total: 8735, roiPercent: "5.24%" },
  { principal: 8350, profit30: 438, total: 8788, roiPercent: "5.24%" },
  { principal: 8400, profit30: 440, total: 8840, roiPercent: "5.24%" },
  { principal: 8450, profit30: 443, total: 8893, roiPercent: "5.24%" },
  { principal: 8500, profit30: 445, total: 8945, roiPercent: "5.24%" },
  { principal: 8550, profit30: 448, total: 8998, roiPercent: "5.24%" },
  { principal: 8600, profit30: 450, total: 9050, roiPercent: "5.23%" },
  { principal: 8650, profit30: 453, total: 9103, roiPercent: "5.23%" },
  { principal: 8700, profit30: 455, total: 9155, roiPercent: "5.23%" },
  { principal: 8750, profit30: 458, total: 9208, roiPercent: "5.23%" },
  { principal: 8800, profit30: 460, total: 9260, roiPercent: "5.23%" },
  { principal: 8850, profit30: 463, total: 9313, roiPercent: "5.23%" },
  { principal: 8900, profit30: 465, total: 9365, roiPercent: "5.22%" },
  { principal: 8950, profit30: 468, total: 9418, roiPercent: "5.23%" },
  { principal: 9000, profit30: 470, total: 9470, roiPercent: "5.22%" },
  { principal: 9050, profit30: 473, total: 9523, roiPercent: "5.22%" },
  { principal: 9100, profit30: 475, total: 9575, roiPercent: "5.22%" },
  { principal: 9150, profit30: 478, total: 9628, roiPercent: "5.22%" },
  { principal: 9200, profit30: 480, total: 9680, roiPercent: "5.22%" },
  { principal: 9250, profit30: 483, total: 9733, roiPercent: "5.22%" },
  { principal: 9300, profit30: 485, total: 9785, roiPercent: "5.22%" },
  { principal: 9350, profit30: 488, total: 9838, roiPercent: "5.22%" },
  { principal: 9400, profit30: 490, total: 9890, roiPercent: "5.21%" },
  { principal: 9450, profit30: 493, total: 9943, roiPercent: "5.22%" },
  { principal: 9500, profit30: 495, total: 9995, roiPercent: "5.21%" },
  { principal: 9550, profit30: 498, total: 10048, roiPercent: "5.21%" },
  { principal: 9600, profit30: 500, total: 10100, roiPercent: "5.21%" },
  { principal: 9650, profit30: 503, total: 10153, roiPercent: "5.22%" },
  { principal: 9700, profit30: 505, total: 10205, roiPercent: "5.21%" },
  { principal: 9750, profit30: 508, total: 10258, roiPercent: "5.21%" },
  { principal: 9800, profit30: 510, total: 10310, roiPercent: "5.20%" },
  { principal: 9850, profit30: 513, total: 10363, roiPercent: "5.21%" },
  { principal: 9900, profit30: 515, total: 10415, roiPercent: "5.20%" },
  { principal: 9950, profit30: 518, total: 10468, roiPercent: "5.21%" },
  { principal: 10000, profit30: 520, total: 10520, roiPercent: "5.20%" }
 ],
  liveRate: DEFAULT_FX_RATE,
  fxMinBand: FX_MIN_BAND,
  fxMaxBand: FX_MAX_BAND,
  fxTicks: ticks,
  fxDropHoldUntil: 0,
  fxDropHoldRate: null,
  fxManualOverride: false,
  fxMode: "simulation",
  fxTrendStartRate: null,
  fxTrendTargetRate: null,
  fxTrendStartedAt: 0,
  fxTrendEndsAt: 0,
  fxSpikeReturnRate: null,
  demoMarket: {
   BTC: { name: "Bitcoin", symbol: "BTC", startPrice: 68000, direction: "flat", changePercent: 0, startedAt: 0, endsAt: 0, roundId: "" },
   GOLD: { name: "Gold", symbol: "GOLD", startPrice: 2650, direction: "flat", changePercent: 0, startedAt: 0, endsAt: 0, roundId: "" },
   USD: { name: "USD / MMK", symbol: "USD", startPrice: 4500, direction: "flat", changePercent: 0, startedAt: 0, endsAt: 0, roundId: "" }
  },
  typing: {}
 };
}

function removePlaintextPasswordsFromUsers(users) {
 if (!Array.isArray(users)) return users;
 users.forEach((user) => {
  if (user && typeof user === "object") delete user.password;
 });
 return users;
}
window.removePlaintextPasswordsFromUsers = removePlaintextPasswordsFromUsers;

let appState = (function loadInitialState() {
 try {
  const raw = readLocalStorageItem(STORAGE_KEYS.state);
  if (raw) {
   const parsed = JSON.parse(raw);
   const base = createDefaultState();
   removePlaintextPasswordsFromUsers(parsed.users);
   profitTiersMigrationPending = !(Number(parsed.profitTiersVersion) >= PROFIT_TIERS_VERSION);
   return {
    ...base,
    ...parsed,
    users: Array.isArray(parsed.users) ? parsed.users : [],
    messages: parsed.messages && typeof parsed.messages === "object" ? parsed.messages : {},
    adminBankAccounts: Array.isArray(parsed.adminBankAccounts) ? parsed.adminBankAccounts : [],
    profitTiers: normalizeProfitTiers(parsed.profitTiers, parsed.profitTiersVersion),
    profitTiersVersion: PROFIT_TIERS_VERSION,
    fxTicks: Array.isArray(parsed.fxTicks) && parsed.fxTicks.length ? parsed.fxTicks : base.fxTicks,
    fxDropHoldUntil: Number(parsed.fxDropHoldUntil) || 0,
    fxDropHoldRate: parsed.fxDropHoldRate !== undefined ? parsed.fxDropHoldRate : null,
    fxMode: ["simulation", "custom", "auto", "trend"].includes(parsed.fxMode)
     ? parsed.fxMode
     : parsed.fxManualOverride === true ? "custom" : "simulation",
    fxTrendStartRate: Number(parsed.fxTrendStartRate) || null,
    fxTrendTargetRate: Number(parsed.fxTrendTargetRate) || null,
    fxTrendStartedAt: Number(parsed.fxTrendStartedAt) || 0,
    fxTrendEndsAt: Number(parsed.fxTrendEndsAt) || 0,
    fxSpikeReturnRate: Number(parsed.fxSpikeReturnRate) || null,
    typing: parsed.typing && typeof parsed.typing === "object" ? parsed.typing : {}
   };
  }
 } catch (error) {
  console.warn("Could not load saved platform state; using defaults:", error);
 }
 return createDefaultState();
})();
appState.fxMinBand = Number.isFinite(Number(appState.fxMinBand))
 && Number(appState.fxMinBand) >= 100
 && Number(appState.fxMinBand) < 50000
 ? Number(appState.fxMinBand)
 : FX_MIN_BAND;
appState.fxMaxBand = Number.isFinite(Number(appState.fxMaxBand))
 && Number(appState.fxMaxBand) > appState.fxMinBand
 && Number(appState.fxMaxBand) <= 50000
 ? Number(appState.fxMaxBand)
 : Math.max(FX_MAX_BAND, appState.fxMinBand + 1);
appState.fxManualOverride = appState.fxManualOverride === true;
appState.fxMode = ["simulation", "custom", "auto", "trend"].includes(appState.fxMode)
 ? appState.fxMode
 : appState.fxManualOverride ? "custom" : "simulation";
Object.defineProperty(window, "appState", {
 configurable: true,
 enumerable: true,
 get() {
  return appState;
 },
 set(value) {
  appState = value;
 }
});
window.FX_MIN_BAND = appState.fxMinBand;
window.FX_MAX_BAND = appState.fxMaxBand;
if (profitTiersMigrationPending) saveState();

let currentSessionUserId = null;
let userSessionGeneration = 0;
let accountLocationWatchId = null;
let accountLocationUserId = "";
let accountLocationGeneration = 0;
let accountLocationDeviceId = "";
let accountLocationPermissionKey = "";
let accountLocationUpdateHandler = null;
let accountLocationErrorHandler = null;
let firebaseRegistrationInProgress = false;
let phoneLoginInProgress = false;
let adminAuthFlowActive = false;
let pendingAdminAuthUser = null;
let isAdminLoggedIn = false;
let staffAuthUid = "";
let showAllHotelsFlag = false;
let heroSlideIndex = 0;
let activeFxTimeframe = "1D";
let fxSeriesCache = {};
let fxScrubIndex = null;
let fxIsScrubbing = false;

function getAccountClientDetails() {
 const capacitor = window.Capacitor;
 const capacitorPlatform = String(capacitor?.getPlatform?.() || "").toLowerCase();
 const isNativeApp = capacitor?.isNativePlatform?.() === true || ["android", "ios"].includes(capacitorPlatform);
 const userAgent = String(navigator.userAgent || "");
 const platform = String(navigator.userAgentData?.platform || navigator.platform || "").toLowerCase();
 const devicePlatform = capacitorPlatform || platform;
 let device = "Unknown device";
 if (/android/i.test(userAgent) || devicePlatform === "android") device = "Android";
 else if (/iphone/i.test(userAgent)) device = "iPhone";
 else if (/ipad/i.test(userAgent) || (devicePlatform === "macintel" && navigator.maxTouchPoints > 1)) device = "iPad";
 else if (/windows/i.test(devicePlatform) || /windows/i.test(userAgent)) device = "Windows";
 else if (/mac/i.test(devicePlatform) || /macintosh/i.test(userAgent)) device = "macOS";
 else if (/linux/i.test(devicePlatform) || /linux/i.test(userAgent)) device = "Linux";

 let browser = "Browser";
 if (/edg\//i.test(userAgent)) browser = "Edge";
 else if (/opr\//i.test(userAgent)) browser = "Opera";
 else if (/firefox\//i.test(userAgent)) browser = "Firefox";
 else if (/samsungbrowser\//i.test(userAgent)) browser = "Samsung Internet";
 else if (/chrome\//i.test(userAgent)) browser = isNativeApp ? "WebView" : "Chrome";
 else if (/safari\//i.test(userAgent)) browser = "Safari";
 return {
  clientType: isNativeApp ? "App" : "Website",
  clientDevice: `${device} · ${browser}`
 };
}

function stopAccountLocationTracking() {
 accountLocationGeneration += 1;
 if (accountLocationWatchId !== null && navigator.geolocation) {
  navigator.geolocation.clearWatch(accountLocationWatchId);
 }
 accountLocationWatchId = null;
 accountLocationUserId = "";
 accountLocationDeviceId = "";
 accountLocationPermissionKey = "";
 accountLocationUpdateHandler = null;
 accountLocationErrorHandler = null;
}

function getAccountLocationDeviceId() {
 const key = "tb_location_device_id_v1";
 let deviceId = readLocalStorageItem(key);
 if (!deviceId) {
  deviceId = window.crypto?.randomUUID?.()
   || `loc-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
  writeLocalStorageItem(key, deviceId);
 }
 return deviceId;
}

function getStoredAccountLocationPermission(user, deviceId, key) {
 const localState = readLocalStorageItem(key);
 if (["granted", "denied", "prompted"].includes(localState)) return localState;
 const deviceState = readLocalStorageItem(`tb_location_permission_global_v1_${deviceId}`);
 if (["granted", "denied", "prompted"].includes(deviceState)) return deviceState;
 const cloudState = user?.locationPermissionByClient?.[deviceId]?.state;
 return ["granted", "denied", "prompted"].includes(cloudState) ? cloudState : "";
}

function isNativeAndroidLocationClient() {
 return String(window.Capacitor?.getPlatform?.() || "").toLowerCase() === "android";
}

function storeAccountLocationPermission(userId, deviceId, key, state) {
 writeLocalStorageItem(key, state);
 writeLocalStorageItem(`tb_location_permission_global_v1_${deviceId}`, state);
 const user = (appState.users || []).find((item) => String(item.id) === userId);
 if (!user) return;
 const records = user.locationPermissionByClient && typeof user.locationPermissionByClient === "object"
  ? user.locationPermissionByClient
  : {};
 if (records[deviceId]?.state === state) return;
 records[deviceId] = { state, updatedAt: Date.now() };
 const recentDevices = Object.entries(records)
  .sort((left, right) => Number(right[1]?.updatedAt) - Number(left[1]?.updatedAt))
  .slice(0, 8);
 user.locationPermissionByClient = Object.fromEntries(recentDevices);
 if (saveState() === false) console.warn("Could not save account location permission state.");
}

async function queryAccountLocationPermission() {
 if (!navigator.permissions?.query) return "";
 try {
  const permission = await navigator.permissions.query({ name: "geolocation" });
  return String(permission?.state || "");
 } catch (error) {
  console.warn("Geolocation permission state could not be checked:", error?.message || error);
  return "";
 }
}

async function startAccountLocationTracking(user) {
 stopAccountLocationTracking();
 if (!user?.id || !navigator.geolocation || isAdminLoggedIn) return;
 const userId = String(user.id);
 accountLocationUserId = userId;
 const generation = accountLocationGeneration;
 const deviceId = getAccountLocationDeviceId();
 const permissionKey = `tb_location_permission_v1_${encodeURIComponent(userId)}_${deviceId}`;
 accountLocationDeviceId = deviceId;
 accountLocationPermissionKey = permissionKey;
 const storedPermission = getStoredAccountLocationPermission(user, deviceId, permissionKey);
 if (storedPermission) storeAccountLocationPermission(userId, deviceId, permissionKey, storedPermission);
 let lastSavedAt = 0;
 const updateLocation = (position) => {
  const activeUser = getActiveUser();
  if (generation !== accountLocationGeneration
   || !activeUser
   || String(activeUser.id) !== userId
   || accountLocationUserId !== userId) return;
  const latitude = Number(position?.coords?.latitude);
  const longitude = Number(position?.coords?.longitude);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return;
  const previous = activeUser.location;
  const sameCoordinates = Number(previous?.latitude) === latitude
   && Number(previous?.longitude) === longitude;
  const now = Date.now();
  if (sameCoordinates && now - lastSavedAt < 30000) return;
  activeUser.location = {
   latitude,
   longitude,
   accuracy: Number(position.coords.accuracy) || null,
   updatedAt: now
  };
  lastSavedAt = now;
  saveState();
  if (!document.getElementById("accountInfoModal")?.classList.contains("hidden")) {
   renderAccountInfoModalRows();
  }
 };
 const reportLocationError = (error) => {
  if (generation !== accountLocationGeneration) return;
  if (error?.code === 1) {
   storeAccountLocationPermission(userId, deviceId, permissionKey, "denied");
   if (accountLocationWatchId !== null) navigator.geolocation.clearWatch(accountLocationWatchId);
   accountLocationWatchId = null;
   return;
  }
  console.warn("Current account location could not be updated:", error?.message || error);
 };
 accountLocationUpdateHandler = updateLocation;
 accountLocationErrorHandler = reportLocationError;
 const startWatch = (requestPermission) => {
  if (generation !== accountLocationGeneration) return;
  if (requestPermission) storeAccountLocationPermission(userId, deviceId, permissionKey, "prompted");
  try {
   accountLocationWatchId = navigator.geolocation.watchPosition(updateLocation, reportLocationError, {
    enableHighAccuracy: true,
    maximumAge: 30000,
    timeout: 15000
   });
  } catch (error) {
   accountLocationUserId = "";
   accountLocationUpdateHandler = null;
   accountLocationErrorHandler = null;
   console.warn("Current account location tracking could not start:", error);
  }
 };
 const permissionState = await queryAccountLocationPermission();
 if (generation !== accountLocationGeneration) return;
 if (permissionState === "granted") {
  storeAccountLocationPermission(userId, deviceId, permissionKey, "granted");
  startWatch(false);
 } else if (permissionState === "denied") {
  storeAccountLocationPermission(userId, deviceId, permissionKey, "denied");
 } else if (storedPermission === "granted"
  && (!permissionState || (permissionState === "prompt" && isNativeAndroidLocationClient()))) {
  startWatch(false);
 } else if (!storedPermission) {
  startWatch(true);
 }
}

async function refreshAccountLocationOnResume() {
 if (document.visibilityState === "hidden" || !accountLocationUserId || !navigator.geolocation) return;
 const userId = accountLocationUserId;
 const generation = accountLocationGeneration;
 const permissionState = await queryAccountLocationPermission();
 if (generation !== accountLocationGeneration || userId !== accountLocationUserId) return;
 const user = getActiveUser();
 if (!user || String(user.id) !== userId) return;
 const storedPermission = getStoredAccountLocationPermission(
  user,
  accountLocationDeviceId,
  accountLocationPermissionKey
 );
 if (permissionState === "denied") {
  storeAccountLocationPermission(userId, accountLocationDeviceId, accountLocationPermissionKey, "denied");
  if (accountLocationWatchId !== null) navigator.geolocation.clearWatch(accountLocationWatchId);
  accountLocationWatchId = null;
  return;
 }
 if (permissionState === "prompt"
  && storedPermission
  && !(storedPermission === "granted" && isNativeAndroidLocationClient())) return;
 if (permissionState !== "granted" && storedPermission !== "granted") return;
 if (permissionState === "granted") {
  storeAccountLocationPermission(userId, accountLocationDeviceId, accountLocationPermissionKey, "granted");
 }
 if (accountLocationWatchId === null) {
  void startAccountLocationTracking(user);
  return;
 }
 if (accountLocationUpdateHandler) {
  navigator.geolocation.getCurrentPosition(
   accountLocationUpdateHandler,
   accountLocationErrorHandler,
   { enableHighAccuracy: true, maximumAge: 0, timeout: 15000 }
  );
 }
}

function handleAccountLocationResume() {
 if (document.visibilityState === "visible") void refreshAccountLocationOnResume();
}

document.addEventListener("visibilitychange", handleAccountLocationResume);
window.addEventListener("focus", handleAccountLocationResume);
window.addEventListener("pageshow", handleAccountLocationResume);

function refreshFxSeriesCache() {
 const baseRate = Number(appState.liveRate) || FX_BASE_RATE;
 ["1W", "1M", "6M", "1Y"].forEach((tf) => {
  fxSeriesCache[tf] = buildHistoricalSeriesForTimeframe(tf, baseRate);
 });
}

function getActiveFxPoints() {
 if (activeFxTimeframe === "1D") {
  const ticks = Array.isArray(appState.fxTicks) ? appState.fxTicks : [];
  if (ticks.length >= 2) return ticks;
 }
 if (!fxSeriesCache[activeFxTimeframe] || !fxSeriesCache[activeFxTimeframe].length) {
  fxSeriesCache[activeFxTimeframe] = buildHistoricalSeriesForTimeframe(activeFxTimeframe, appState.liveRate);
 }
 const points = fxSeriesCache[activeFxTimeframe];
 const lastPoint = points[points.length - 1];
 if (lastPoint) {
  lastPoint.rate = Number(appState.liveRate) || FX_BASE_RATE;
  lastPoint.ts = Date.now();
 }
 return points;
}

function getFinanceChartAsset() {
 if (window.TB_FINANCE_TERMINAL) return window.TB_FINANCE_TERMINAL.asset();
 const value = document.getElementById("demoMarketAsset")?.value;
 return ["BTC", "GOLD", "USD"].includes(value) ? value : "BTC";
}

function getFinanceTrendPoints() {
 const asset = getFinanceChartAsset();
 if (asset === "USD") return getActiveFxPoints();

 const now = Date.now();
 const dayMs = 24 * 60 * 60 * 1000;
 const configs = {
  "1D": { count: 48, stepMs: 30 * 60 * 1000 },
  "1W": { count: 28, stepMs: 6 * 60 * 60 * 1000 },
  "1M": { count: 30, stepMs: dayMs },
  "6M": { count: 45, stepMs: 4 * dayMs },
  "1Y": { count: 60, stepMs: 6 * dayMs }
 };
 const config = configs[activeFxTimeframe] || configs["1D"];
 const round = ensureDemoMarketState()[asset];
 const startPrice = Number(round.startPrice) || 1;
 const currentPrice = getDemoMarketPrice(round, now);
 const amplitude = asset === "BTC" ? 2.4 : 0.9;
 const seed = asset === "BTC" ? 1.3 : 2.7;

 return Array.from({ length: config.count }, (_, index) => {
  const age = config.count - index - 1;
  const wave = Math.sin(age * 0.63 + seed + activeFxTimeframe.length) * 0.55
   + Math.cos(age * 1.47 + seed) * 0.35;
  const rate = index === config.count - 1
   ? currentPrice
   : Number((startPrice * (1 + wave * amplitude / 100)).toFixed(2));
  return { ts: now - age * config.stepMs, rate };
 });
}

function formatFinanceQuote(rate, asset = getFinanceChartAsset()) {
 const amount = Number(rate) || 0;
 if (asset === "USD") return `${formatMmk(amount)} / USD`;
 return `$${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function setFxTimeframe(tf) {
 if (window.TB_FINANCE_TERMINAL) {
  window.TB_FINANCE_TERMINAL.setTimeframe(tf);
  return;
 }
 if (!["1D", "1W", "1M", "6M", "1Y"].includes(tf)) return;
 activeFxTimeframe = tf;
 fxScrubIndex = null;
 ["1D", "1W", "1M", "6M", "1Y"].forEach((k) => {
  document.getElementById(`fxTf_${k}`)?.classList.toggle("active", k === tf);
 });
 const readout = document.getElementById("fxScrubReadout");
 if (readout) readout.textContent = t("fx_inspect_hint");
 updateFxDisplay();
 drawFxChart();
}

function saveState() {
  try {
    if (typeof appState !== "undefined" && appState) {
      removePlaintextPasswordsFromUsers(appState.users);
      if (appState.messages && typeof appState.messages === "object") {
        Object.keys(appState.messages).forEach((userId) => {
          appState.messages[userId] = normalizeChatMessages(appState.messages[userId]);
        });
      }
      if (!writeLocalStorageItem(STORAGE_KEYS.state, JSON.stringify(appState))) return false;
    }
    return true;
  } catch (err) {
    console.warn("saveState error:", err);
    return false;
  }
}

async function persistFinanceControlSettings() {
 if (!isAdminLoggedIn) throw new Error("Admin sign-in is required to save market controls.");
 if (saveState() === false) throw new Error("Could not save market controls locally.");
 const flush = window.TB_SCOPED_FIREBASE_READY
  ? window.TB_FLUSH_SCOPED_FIREBASE_WRITES
  : window.TB_FLUSH_LEGACY_FIREBASE_WRITES;
 if (typeof flush !== "function") throw new Error("Realtime Database synchronization is unavailable.");
 if (await flush() !== true) throw new Error("Market controls could not be saved to Realtime Database.");
 return true;
}
window.TB_PERSIST_FINANCE_CONTROL = persistFinanceControlSettings;

function getSmoothFxTrendDuration(startRate, targetRate, minimumDuration = 60000) {
 const perTickLimit = Math.max(0.01, Number(startRate) * 0.00002);
 const ticksNeeded = Math.ceil(Math.abs(Number(targetRate) - Number(startRate)) / perTickLimit);
 return Math.max(minimumDuration, ticksNeeded * 2000);
}
window.TB_GET_SMOOTH_FX_DURATION = getSmoothFxTrendDuration;

function getActiveUser() {
 if (!currentSessionUserId) return null;
 return appState.users.find((u) => u.id === currentSessionUserId) || null;
}

function requireAuthenticatedUser() {
 const user = getActiveUser();
 if (user?.banned) {
  enforceBannedAccountLock(user);
  return false;
 }
 if (user) return true;
 openAuth("login");
 return false;
}

function enforceBannedAccountLock(user = getActiveUser()) {
 const locked = Boolean(user?.banned && !isAdminLoggedIn);
 document.body.classList.toggle("account-banned", locked);
 if (!locked) return false;

 document.querySelectorAll(".modal-backdrop:not(.hidden)").forEach((modal) => {
  modal.classList.add("hidden");
  modal.classList.remove("is-closing");
 });
 if (!document.getElementById("supportPage")?.classList.contains("active")) {
  showPage("supportPage");
 }
 openSupportConversation();
 renderSupportMessages();
 return true;
}

document.addEventListener("click", (event) => {
 if (!getActiveUser()?.banned || isAdminLoggedIn) return;
 if (event.target.closest?.("#supportPage, .bottom-nav button:nth-child(3)")) return;
 event.preventDefault();
 event.stopImmediatePropagation();
}, true);

document.addEventListener("submit", (event) => {
 if (!getActiveUser()?.banned || isAdminLoggedIn) return;
 if (event.target.closest?.("#supportPage")) return;
 event.preventDefault();
 event.stopImmediatePropagation();
}, true);

const CHECKIN_REWARDS = [10, 20, 30, 40, 60, 90, 150];
const VIP_LEVELS = [
 { name: "VIP 1", threshold: 0, bonusPerBlock: 1 },
 { name: "VIP 2", threshold: 500, bonusPerBlock: 2 },
 { name: "VIP 3", threshold: 1500, bonusPerBlock: 3 },
 { name: "VIP 4", threshold: 3000, bonusPerBlock: 4 },
 { name: "VIP 5", threshold: 5000, bonusPerBlock: 5 },
 { name: "VIP 6", threshold: 10000, bonusPerBlock: 7.5 },
 { name: "6Pro", threshold: 25000, bonusPerBlock: 10 },
 { name: "6 Pro Level", threshold: 50000, bonusPerBlock: 15 },
 { name: "6VIP Pro Level Ultra", threshold: 100000, bonusPerBlock: 20 }
];
const CHECKIN_DAY_MS = 24 * 60 * 60 * 1000;
const MYANMAR_TIME_OFFSET_MS = (6 * 60 + 30) * 60 * 1000;
const DEMO_ROUND_DURATION_MS = 60 * 1000;
let platformAudioContext = null;
let platformAudioGestureSeen = false;
let platformSoundEnabled = readLocalStorageItem("tb_platform_sound") !== "0";
let platformToastTimer = null;

function getPlatformAudioContext() {
 if (platformAudioContext) return platformAudioContext;
 const AudioContextClass = window.AudioContext || window.webkitAudioContext;
 if (!AudioContextClass) return null;
 platformAudioContext = new AudioContextClass();
 return platformAudioContext;
}

function unlockPlatformAudio() {
 platformAudioGestureSeen = true;
 try {
  const context = getPlatformAudioContext();
  if (context && context.state === "suspended") {
   context.resume().catch((error) => {
    if (error?.name !== "NotAllowedError") console.warn("Audio context could not resume:", error);
   });
  }
 } catch (error) {
  console.warn("Audio feedback is unavailable:", error);
 }
}

document.addEventListener("pointerdown", unlockPlatformAudio, { once: true, passive: true });
document.addEventListener("keydown", unlockPlatformAudio, { once: true });

function playPlatformSound(kind = "message", vibrationPattern = 20) {
 vibratePlatformDevice(vibrationPattern);
 if (!platformSoundEnabled || !platformAudioGestureSeen) return;
 const patterns = {
  register: [523, 659, 784],
  login: [587, 784],
  approved: [659, 784, 988],
  lucky: [784, 988, 1175],
  message: [659, 784],
  reward: [587, 740, 880],
  deposit: [523, 784],
  withdraw: [440, 523],
  minus: [392, 330],
  booking: [587, 740, 880],
  vip: [659, 880, 1175],
  finance: [587, 740]
 };
 try {
  const context = getPlatformAudioContext();
  if (!context) return;
  if (context.state === "suspended") {
   context.resume().catch((error) => {
    if (error?.name !== "NotAllowedError") console.warn("Audio context could not resume for feedback:", error);
   });
  }
  const notes = patterns[kind] || patterns.message;
  notes.forEach((frequency, index) => {
   const startAt = context.currentTime + index * 0.11;
   const oscillator = context.createOscillator();
   const gain = context.createGain();
   oscillator.type = "sine";
   oscillator.frequency.setValueAtTime(frequency, startAt);
   gain.gain.setValueAtTime(0.0001, startAt);
   gain.gain.exponentialRampToValueAtTime(0.12, startAt + 0.02);
   gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.15);
   oscillator.connect(gain);
   gain.connect(context.destination);
   oscillator.start(startAt);
   oscillator.stop(startAt + 0.16);
  });
 } catch (error) {
  console.warn("Platform sound could not be played:", error);
 }
}
window.playPlatformSound = playPlatformSound;

function vibratePlatformDevice(pattern = 40) {
 try {
  const platformNavigator = window.navigator;
  const vibrate = platformNavigator?.vibrate;
  if (typeof vibrate !== "function") return false;
  return vibrate.call(platformNavigator, pattern);
 } catch (error) {
  console.warn("Platform vibration could not be triggered:", error);
  return false;
 }
}
window.vibratePlatformDevice = vibratePlatformDevice;

function playPlatformFeedback(kind, pattern = [35, 30, 35]) {
 playPlatformSound(kind, pattern);
}
window.playPlatformFeedback = playPlatformFeedback;

function togglePlatformSound() {
 platformSoundEnabled = !platformSoundEnabled;
 writeLocalStorageItem("tb_platform_sound", platformSoundEnabled ? "1" : "0");
 updateProfileRewardUI(getActiveUser());
 if (platformSoundEnabled) {
  unlockPlatformAudio();
  playPlatformSound("message");
 }
}
window.togglePlatformSound = togglePlatformSound;

async function enableBrowserNotifications() {
 if (!("Notification" in window)) {
  showCenterRoundedAlert("Browser notifications are unavailable in this browser.");
  return;
 }
 try {
  const permission = Notification.permission === "default" && typeof Notification.requestPermission === "function"
   ? await Notification.requestPermission()
   : Notification.permission;
  showCenterRoundedAlert(permission === "granted"
   ? "Browser notifications enabled."
   : "Browser notifications were not enabled. In-app alerts remain available.");
 } catch (error) {
  console.warn("Browser notification permission request failed:", error);
  showCenterRoundedAlert("Browser notifications could not be enabled. In-app alerts remain available.");
 }
}
window.enableBrowserNotifications = enableBrowserNotifications;

function showPlatformToast(title, message, onClick) {
 let toast = document.getElementById("appEventToast");
 if (!toast) {
  toast = document.createElement("button");
  toast.type = "button";
  toast.id = "appEventToast";
  toast.className = "app-event-toast hidden";
  toast.innerHTML = "<strong></strong><span></span>";
  document.body.appendChild(toast);
 }
 toast.querySelector("strong").textContent = title;
 toast.querySelector("span").textContent = message;
 toast.onclick = () => {
  toast.classList.add("hidden");
  if (typeof onClick === "function") onClick();
 };
 toast.classList.remove("hidden");
 if (platformToastTimer) clearTimeout(platformToastTimer);
 platformToastTimer = setTimeout(() => toast.classList.add("hidden"), 6000);
}

function syncFirebaseWritesInBackground(label) {
 const flush = window.TB_FLUSH_SCOPED_FIREBASE_WRITES;
 if (typeof flush !== "function") return Promise.resolve(true);
 return Promise.resolve()
  .then(() => flush())
  .then((synced) => {
   if (synced !== true) throw new Error("Firebase sync is unavailable.");
   showPlatformToast("Synced", `${label} synchronized.`);
   return true;
  })
  .catch((error) => {
   console.warn(`${label} is saved locally and awaiting Firebase sync:`, error);
   return false;
  });
}
window.syncFirebaseWritesInBackground = syncFirebaseWritesInBackground;

function notifyPlatformEvent({ id = "", title, message, sound = "message", vibrate = false, onClick } = {}) {
 const notificationId = id || makePlatformEventId("NOTIFICATION");
 if (id) {
  const storageKey = "tb_seen_notifications_v1";
  let seen = [];
  try {
   seen = JSON.parse(localStorage.getItem(storageKey) || "[]");
   if (seen.includes(notificationId)) return;
   seen.push(notificationId);
   localStorage.setItem(storageKey, JSON.stringify(seen.slice(-200)));
  } catch (error) {
   console.warn("Notification history could not be saved:", error);
  }
 }
 const user = getActiveUser();
 if (user) {
  user.notificationInbox = Array.isArray(user.notificationInbox) ? user.notificationInbox : [];
  if (!user.notificationInbox.some((item) => item?.id === notificationId)) {
   user.notificationInbox.unshift({
    id: notificationId,
    title: String(title || "Trip Booking"),
    message: String(message || ""),
    createdAt: Date.now(),
    readAt: 0
   });
   user.notificationInbox = user.notificationInbox.slice(0, 100);
   saveState();
  }
  renderNotificationCenter();
 }
 showPlatformToast(title || "Trip Booking", message || "", onClick);
 playPlatformSound(sound, vibrate === true ? [40, 35, 40] : vibrate || 20);
 if (document.visibilityState === "hidden" && "Notification" in window && Notification.permission === "granted") {
  try {
   new Notification(title || "Trip Booking", { body: message || "" });
  } catch (error) {
   console.warn("Browser notification could not be shown:", error);
  }
 }
}
window.notifyPlatformEvent = notifyPlatformEvent;

function renderNotificationCenter() {
 const user = getActiveUser();
 const inbox = Array.isArray(user?.notificationInbox) ? user.notificationInbox : [];
 const unreadCount = inbox.reduce((count, item) => count + (item?.readAt ? 0 : 1), 0);
 const badge = document.getElementById("notificationUnreadBadge");
 const list = document.getElementById("notificationList");
 if (badge) {
  badge.textContent = unreadCount > 99 ? "99+" : String(unreadCount);
  badge.classList.toggle("hidden", unreadCount === 0);
 }
 if (!list) return;
 list.replaceChildren();
 if (!inbox.length) {
  const empty = document.createElement("div");
  empty.className = "notification-empty";
  empty.textContent = "No notifications yet.";
  list.appendChild(empty);
  return;
 }
 inbox.forEach((item) => {
  const entry = document.createElement("article");
  entry.className = `notification-list-item${item.readAt ? "" : " is-unread"}`;
  const heading = document.createElement("strong");
  heading.textContent = String(item.title || "Trip Booking");
  const detail = document.createElement("span");
  detail.textContent = String(item.message || "");
  entry.append(heading, detail);
  list.appendChild(entry);
 });
}
window.renderNotificationCenter = renderNotificationCenter;

function toggleNotificationCenter() {
 const panel = document.getElementById("notificationPanel");
 const button = document.getElementById("notificationBell");
 if (!panel || !button) return;
 const opening = panel.classList.contains("hidden");
 panel.classList.toggle("hidden", !opening);
 button.setAttribute("aria-expanded", String(opening));
 if (!opening) return;
 const user = getActiveUser();
 if (user && Array.isArray(user.notificationInbox)) {
  const readAt = Date.now();
  user.notificationInbox.forEach((item) => {
   if (!item.readAt) item.readAt = readAt;
  });
  saveState();
 }
 renderNotificationCenter();
}
window.toggleNotificationCenter = toggleNotificationCenter;

function notifyAdminUserAction(user, event = {}) {
 if (!isAdminLoggedIn || !user?.id || !event.id) return;
 const actionByType = {
  deposit_request: {
   title: "admin_alert_deposit",
   detail: "admin_alert_deposit_detail",
   sound: "deposit"
  },
  withdrawal_request: {
   title: "admin_alert_withdrawal",
   detail: "admin_alert_withdrawal_detail",
   sound: "withdraw"
  },
  lucky_order: {
   title: "admin_alert_lucky",
   detail: "admin_alert_lucky_detail",
   sound: "lucky"
  },
  finance_order: {
   title: "admin_alert_finance",
   detail: "admin_alert_finance_detail",
   sound: "finance"
  }
 };
 const action = actionByType[event.type];
 if (!action) return;
 let detail = t(action.detail);
 if (event.type === "deposit_request" || event.type === "withdrawal_request") {
  detail = detail.replace("{amount}", formatMoney(event.amount));
 } else if (event.type === "lucky_order") {
  detail = detail.replace("{order}", String(event.orderNum || "-"));
 } else {
  detail = detail
   .replace("{side}", String(event.side || "").toUpperCase())
   .replace("{quantity}", String(event.quantity ?? "-"))
   .replace("{asset}", String(event.asset || "-"))
   .replace("{price}", event.price == null ? "-" : String(event.price));
 }
 const message = [
  `${t("admin_alert_account_id")}: ${user.accountId || "-"}`,
  `${t("admin_alert_account_name")}: ${user.name || "User"}`,
  detail
 ].join("\n");
 notifyPlatformEvent({
  id: `admin-user-action:${user.firebaseUid || user.id}:${event.id}`,
  title: t(action.title),
  message,
  sound: action.sound,
  vibrate: true,
  onClick: () => {
   showPage("adminPage");
   if (typeof switchAdminTab === "function") switchAdminTab("users");
   if (typeof renderAdminUsers === "function") renderAdminUsers();
  }
 });
}
window.notifyAdminUserAction = notifyAdminUserAction;

function makePlatformEventId(prefix = "EVENT") {
 return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
window.makePlatformEventId = makePlatformEventId;

function ensureDemoMarketState() {
 if (!appState.demoMarket || typeof appState.demoMarket !== "object") appState.demoMarket = {};
 const defaults = {
  BTC: { name: "Bitcoin", symbol: "BTC", startPrice: 68000 },
  GOLD: { name: "Gold", symbol: "GOLD", startPrice: 2650 },
  USD: { name: "USD / MMK", symbol: "USD", startPrice: 4500 }
 };
 Object.keys(defaults).forEach((asset) => {
  const existing = appState.demoMarket[asset];
  const merged = {
   ...defaults[asset],
   direction: "flat",
   changePercent: 0,
   startedAt: 0,
   endsAt: 0,
   roundId: "",
   ...(existing && typeof existing === "object" ? existing : {})
  };
  appState.demoMarket[asset] = {
   name: defaults[asset].name,
   symbol: defaults[asset].symbol,
   startPrice: Math.max(0.01, Number(merged.startPrice) || defaults[asset].startPrice),
   direction: ["up", "down", "flat"].includes(merged.direction) ? merged.direction : "flat",
   changePercent: Math.max(0, Math.min(3, Number(merged.changePercent) || 0)),
   startedAt: Math.max(0, Number(merged.startedAt) || 0),
   endsAt: Math.max(0, Number(merged.endsAt) || 0),
   roundId: String(merged.roundId || "").slice(0, 100)
  };
 });
 return appState.demoMarket;
}

function getDemoMarketPrice(round, timestamp = Date.now()) {
 const asset = String(round?.symbol || "");
 if (["BTC", "GOLD"].includes(asset) && typeof window.TB_FINANCE_TERMINAL?.getPriceAt === "function") {
  return window.TB_FINANCE_TERMINAL.getPriceAt(asset, timestamp);
 }
 const startPrice = Number(round?.startPrice) || 0;
 const duration = Math.max(1, Number(round?.endsAt) - Number(round?.startedAt));
 const progress = round?.startedAt
  ? Math.max(0, Math.min(1, (timestamp - Number(round.startedAt)) / duration))
  : 0;
 const direction = round?.direction === "up" ? 1 : round?.direction === "down" ? -1 : 0;
 const changePercent = Math.max(0, Number(round?.changePercent) || 0);
 return Number((startPrice * (1 + direction * changePercent * progress / 100)).toFixed(2));
}

function getApprovedDepositTotal(userId) {
 return (Array.isArray(appState.txRequests) ? appState.txRequests : [])
  .filter((request) => request.userId === userId && request.type === "deposit" && request.status === "approved")
  .reduce((total, request) => total + Math.max(0, Number(request.approvedAmount ?? request.amount) || 0), 0);
}
window.getApprovedDepositTotal = getApprovedDepositTotal;

function getVipTierInfo(depositTotal) {
 const total = Math.max(0, Number(depositTotal) || 0);
 let index = 0;
 for (let i = 1; i < VIP_LEVELS.length; i++) {
  if (total >= VIP_LEVELS[i].threshold) index = i;
  else break;
 }
 const current = VIP_LEVELS[index];
 const next = VIP_LEVELS[index + 1] || null;
 return {
  ...current,
  index,
  next,
  progress: next
   ? Math.max(0, Math.min(100, ((total - current.threshold) / (next.threshold - current.threshold)) * 100))
   : 100
 };
}
window.getVipTierInfo = getVipTierInfo;

function getDepositTierProgress(depositTotal, vipTier) {
 const amount = Math.max(0, Number(depositTotal) || 0);
 const targets = (Array.isArray(appState.investmentTable) ? appState.investmentTable : [])
  .map((item) => {
   const principal = Number(item?.principal);
   const profit = Number(item?.profit30);
   return Number.isFinite(principal) && principal > 0 && Number.isFinite(profit) && profit >= 0
    ? Number((principal + profit).toFixed(2))
    : null;
  })
  .filter((target) => target !== null)
  .sort((a, b) => a - b);
 const nextTarget = targets.find((target) => amount <= target);
 const target = nextTarget ?? vipTier?.next?.threshold ?? null;
 return {
  target,
  progress: target === null
   ? 100
   : Math.max(0, Math.min(100, (amount / target) * 100))
 };
}

function creditDepositBonuses(user, previousTotal, currentTotal) {
 const previousBonus = Math.round(Math.max(0, Number(previousTotal) || 0) * 0.128 * 100) / 100;
 const currentBonus = Math.round(Math.max(0, Number(currentTotal) || 0) * 0.128 * 100) / 100;
 const credited = Number(Math.max(0, currentBonus - previousBonus).toFixed(2));
 if (credited > 0) {
  user.demoRewardCredits = Number(((Number(user.demoRewardCredits) || 0) + credited).toFixed(2));
  user.demoRewardHistory = Array.isArray(user.demoRewardHistory) ? user.demoRewardHistory : [];
  user.demoRewardHistory.unshift({ id: `DEPOSIT-BONUS-${Date.now()}-${user.id}`, type: "deposit_bonus", amount: credited, createdAt: Date.now() });
  user.demoRewardHistory = user.demoRewardHistory.slice(0, 50);
 }
 return credited;
}
window.creditDepositBonuses = creditDepositBonuses;

function renderMemberRewards(user) {
 if (!user) return;
 updateProfileRewardUI(user);
}

function getMyanmarDayKey(timestamp) {
 const localDate = new Date(timestamp + MYANMAR_TIME_OFFSET_MS);
 return localDate.toISOString().slice(0, 10);
}

function getCheckinDayState(user, now = Date.now()) {
 const checkin = user?.demoCheckin && typeof user.demoCheckin === "object" ? user.demoCheckin : {};
 const todayKey = getMyanmarDayKey(now);
 const lastClaimAt = Number(checkin.lastClaimAt) || 0;
 const legacyClaimedDays = Math.min(7, Math.max(0, Number(checkin.streakDay) || 0));
 const claimedDays = Math.min(7, Math.max(0, Number(checkin.claimedDays ?? legacyClaimedDays) || 0));
 const millisecondsToNextClaim = lastClaimAt
  ? Math.max(0, lastClaimAt + CHECKIN_DAY_MS - now)
  : 0;
 return {
  todayKey,
  claimedDays,
  claimedThroughDay: claimedDays,
  nextDay: Math.min(7, claimedDays + 1),
  canClaim: claimedDays < 7 && millisecondsToNextClaim === 0,
  millisecondsToNextClaim
 };
}

function formatCountdownHms(milliseconds) {
 const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000));
 const hours = Math.floor(totalSeconds / 3600);
 const minutes = Math.floor((totalSeconds % 3600) / 60);
 const seconds = totalSeconds % 60;
 return [hours, minutes, seconds].map((value) => String(value).padStart(2, "0")).join(":");
}

function updateProfileRewardUI(user) {
 if (!user) return;

 const now = Date.now();
 const checkinState = getCheckinDayState(user, now);
 const dayLabel = document.getElementById("checkinDayLabel");
 const nextLabel = document.getElementById("checkinNextLabel");
 const claimButton = document.getElementById("claimCheckinBtn");
 const daysBox = document.getElementById("checkinDays");
 const creditLabel = document.getElementById("demoRewardCredits");
 const vipBadge = document.getElementById("vipLevelBadge");
 const vipProgressLabel = document.getElementById("vipProgressLabel");
 const vipProgressBar = document.getElementById("vipProgressBar");
 const rewardCard = document.getElementById("checkinRewardCard");
 const credits = Math.max(0, Number(user.demoRewardCredits) || 0);
 const depositTotal = getApprovedDepositTotal(user.id);
 const tier = getVipTierInfo(depositTotal);
 const tierProgress = getDepositTierProgress(depositTotal, tier);

 if (checkinState.canClaim && checkinState.claimedDays > 0) {
  notifyPlatformEvent({
   id: `daily-bonus-ready:${user.id}:${checkinState.claimedDays}`,
   title: "Daily bonus available",
   message: `Day ${checkinState.nextDay} is ready to claim.`,
   sound: "reward"
  });
 }
 if (dayLabel) dayLabel.textContent = t("checkin_day").replace("{day}", String(checkinState.nextDay));
 if (nextLabel) {
  if (checkinState.canClaim) nextLabel.textContent = t("checkin_claim_amount").replace("{amount}", CHECKIN_REWARDS[checkinState.nextDay - 1].toFixed(2));
  else nextLabel.textContent = t("checkin_cooldown").replace("{time}", formatCountdownHms(checkinState.millisecondsToNextClaim));
 }
 if (rewardCard) rewardCard.classList.toggle("hidden", checkinState.claimedDays >= CHECKIN_REWARDS.length);
 if (claimButton) {
  claimButton.disabled = !checkinState.canClaim;
  claimButton.classList.toggle("is-claimed", !checkinState.canClaim);
  claimButton.textContent = t(checkinState.canClaim ? "checkin_claim_button" : "checkin_claimed_button");
 }
 if (daysBox) {
  daysBox.innerHTML = CHECKIN_REWARDS.map((_, index) => {
   const day = index + 1;
   const claimed = day <= checkinState.claimedThroughDay;
   const current = day === checkinState.nextDay;
   return `<span class="checkin-day${claimed ? " is-claimed" : ""}${current ? " is-current" : ""}" aria-disabled="${claimed}"><strong>${escapeHtml(t("checkin_day_short").replace("{day}", String(day)))}</strong><small>$${CHECKIN_REWARDS[index].toFixed(2)}</small></span>`;
  }).join("");
 }
 if (creditLabel) creditLabel.textContent = `$${credits.toFixed(2)}`;
 if (vipBadge) vipBadge.textContent = `${tier.name} ›`;
 if (vipProgressLabel) {
  vipProgressLabel.textContent = tierProgress.target !== null
   ? t("vip_progress_approved")
    .replace("{amount}", formatMoney(depositTotal))
    .replace("{next}", formatMoney(tierProgress.target))
   : t("vip_progress_top");
 }
 if (vipProgressBar) vipProgressBar.style.width = `${tierProgress.progress}%`;
}

function claimCheckinReward() {
 if (!requireAuthenticatedUser()) return;
 const user = getActiveUser();
 const now = Date.now();
 const checkinState = getCheckinDayState(user, now);
 if (!checkinState.canClaim) {
  updateProfileRewardUI(user);
  return;
 }
 const streakDay = checkinState.nextDay;
 const amount = CHECKIN_REWARDS[streakDay - 1];
 user.demoCheckin = {
  lastClaimAt: now,
  lastClaimDayKey: checkinState.todayKey,
  streakDay,
  claimedDays: checkinState.claimedDays + 1
 };
 user.demoRewardCredits = Number(((Number(user.demoRewardCredits) || 0) + amount).toFixed(2));
 user.demoRewardHistory = Array.isArray(user.demoRewardHistory) ? user.demoRewardHistory : [];
 user.demoRewardHistory.unshift({ id: `CHECKIN-${now}`, type: "checkin", amount, createdAt: now });
 user.demoRewardHistory = user.demoRewardHistory.slice(0, 50);
 saveState();
 syncAllUI();
 notifyPlatformEvent({ title: "Check-in reward", message: `$${amount.toFixed(2)} virtual credit added.`, sound: "reward" });
}
window.claimCheckinReward = claimCheckinReward;

function renderDemoMarket() {
 const assetsBox = document.getElementById("demoMarketAssets");
 const market = ensureDemoMarketState();
 const now = Date.now();
 const assetNames = { BTC: t("finance_btc"), GOLD: t("finance_gold"), USD: t("finance_usd") };
 if (assetsBox) {
  assetsBox.innerHTML = ["BTC", "GOLD", "USD"].map((asset) => {
   const round = market[asset];
   const price = asset === "USD"
    ? Number(appState.liveRate) || FX_BASE_RATE
    : getDemoMarketPrice(round, now);
   const isActive = Number(round.endsAt) > now;
   const direction = isActive ? round.direction : "flat";
   const directionLabel = direction === "up" ? t("finance_direction_up") : direction === "down" ? t("finance_direction_down") : t("finance_direction_flat");
   const remaining = isActive ? ` · ${Math.ceil((round.endsAt - now) / 1000)}s` : "";
   const priceText = asset === "USD"
    ? `${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} MMK / USD`
    : `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
   return `<article class="demo-market-asset-card">
    <strong>${assetNames[asset]}</strong>
    <div class="demo-market-price">${priceText}</div>
    <div class="demo-market-direction is-${direction}">${directionLabel}${remaining}</div>
   </article>`;
  }).join("");
 }
 const user = getActiveUser();
 const pointsLabel = document.getElementById("demoMarketPoints");
 const hint = document.getElementById("demoMarketHint");
 const betButton = document.querySelector("#demoMarketPanel .demo-market-controls button");
 const assetInput = document.getElementById("demoMarketAsset");
 const chosenAsset = ["BTC", "GOLD", "USD"].includes(assetInput?.value) ? assetInput.value : "BTC";
 const chosenRound = market[chosenAsset];
 const active = Number(chosenRound.endsAt) > now;
 const activeRound = active && chosenRound.direction !== "flat";
 if (pointsLabel) pointsLabel.textContent = user ? Math.floor(Number(user.demoMarketPoints ?? 1000)).toLocaleString() : "-";
 if (hint) {
  hint.textContent = activeRound
   ? t("finance_round_closes").replace("{asset}", chosenAsset).replace("{seconds}", String(Math.ceil((chosenRound.endsAt - now) / 1000)))
   : t("finance_waiting");
 }
 if (betButton) betButton.disabled = !user || !activeRound;
 const status = document.getElementById("demoMarketRoundStatus");
 if (status) {
  status.textContent = activeRound
   ? `${assetNames[chosenAsset]} · ${chosenRound.direction.toUpperCase()} · ${Math.ceil((chosenRound.endsAt - now) / 1000)}s left`
   : "No active round for selected asset";
 }
 const historyBox = document.getElementById("demoMarketBetHistory");
 if (historyBox && user) {
  const bets = Array.isArray(user.demoMarketBets) ? user.demoMarketBets.slice(0, 5) : [];
  historyBox.innerHTML = bets.length
   ? bets.map((bet) => `<div>${escapeHtml(bet.asset)} ${escapeHtml(bet.prediction)} · ${Number(bet.stake) || 0} pts · ${escapeHtml(bet.status)}${bet.status === "won" ? ` · +${Number(bet.payout) || 0} pts` : ""}</div>`).join("")
   : `<div class="muted">${escapeHtml(t("finance_no_bets"))}</div>`;
 } else if (historyBox) {
  historyBox.innerHTML = `<div class="muted">${escapeHtml(t("finance_signin"))}</div>`;
 }
 updateAdminDemoMarketStatus(now);
 updateFxDisplay();
 drawFxChart();
 window.TB_FINANCE_TERMINAL?.render();
}
window.renderDemoMarket = renderDemoMarket;

function updateAdminDemoMarketStatus(now = Date.now()) {
 const status = document.getElementById("adminDemoMarketStatus");
 if (!status) return;
 const selectedAsset = document.getElementById("adminDemoAsset")?.value;
 const asset = ["BTC", "GOLD", "USD"].includes(selectedAsset) ? selectedAsset : "BTC";
 const round = ensureDemoMarketState()[asset];
 if (Number(round.endsAt) > now) {
  status.textContent = `${asset} ${String(round.direction).toUpperCase()} · ${Math.ceil((round.endsAt - now) / 1000)}s left`;
 } else {
  status.textContent = `${asset}: no active round`;
 }
}

function startDemoMarketRound() {
 if (!isAdminLoggedIn) {
  showCenterRoundedAlert("Operations sign-in required.", "", true);
  return;
 }
 const selectedAsset = document.getElementById("adminDemoAsset")?.value;
 const asset = ["BTC", "GOLD", "USD"].includes(selectedAsset) ? selectedAsset : "BTC";
 const directionValue = document.getElementById("adminDemoDirection")?.value;
 const direction = ["up", "down", "flat"].includes(directionValue) ? directionValue : "flat";
 const requestedPercent = Number(document.getElementById("adminDemoMovePct")?.value);
 if (direction !== "flat" && (!Number.isFinite(requestedPercent) || requestedPercent < 0.1 || requestedPercent > 3)) {
  showCenterRoundedAlert("Enter a price move between 0.1% and 3%.", "", true);
  return;
 }
 const market = ensureDemoMarketState();
 const now = Date.now();
 const currentPrice = getDemoMarketPrice(market[asset], now) || market[asset].startPrice;
 market[asset] = {
  ...market[asset],
  startPrice: currentPrice,
  direction,
  changePercent: direction === "flat" ? 0 : requestedPercent,
  startedAt: now,
  endsAt: now + DEMO_ROUND_DURATION_MS,
  roundId: `ROUND-${asset}-${now}`
 };
 window.TB_FINANCE_TERMINAL?.startVirtualRound(asset, direction, requestedPercent, now + DEMO_ROUND_DURATION_MS);
 saveState();
 syncAllUI();
 notifyPlatformEvent({
  title: "Market round started",
  message: `${asset} ${direction.toUpperCase()} · 1 minute`,
  sound: "message"
 });
}
window.startDemoMarketRound = startDemoMarketRound;

function placeDemoMarketBet() {
 if (!requireAuthenticatedUser()) return;
 const user = getActiveUser();
 const selectedAsset = document.getElementById("demoMarketAsset")?.value;
 const asset = ["BTC", "GOLD", "USD"].includes(selectedAsset) ? selectedAsset : "BTC";
 const prediction = document.getElementById("demoMarketPrediction")?.value === "down" ? "down" : "up";
 const stake = Number(document.getElementById("demoMarketStake")?.value);
 const now = Date.now();
 const round = ensureDemoMarketState()[asset];
 if (!round.roundId || Number(round.endsAt) <= now || round.direction === "flat") {
  showCenterRoundedAlert("No active Up/Down round for this asset.", "", true);
  return;
 }
 if (!Number.isInteger(stake) || stake < 10 || stake > 100) {
  showCenterRoundedAlert("Stake must be between 10 and 100 practice points.", "", true);
  return;
 }
 const points = Math.max(0, Number(user.demoMarketPoints ?? 1000));
 if (stake > points) {
  showCenterRoundedAlert("Not enough practice points.", "", true);
  return;
 }
 user.demoMarketPoints = points - stake;
 user.demoMarketBets = Array.isArray(user.demoMarketBets) ? user.demoMarketBets : [];
 const bet = {
  id: `BET-${user.id}-${now}`,
  asset,
  prediction,
  stake,
  status: "open",
  placedAt: now,
  settlesAt: Number(round.endsAt),
  openPrice: getDemoMarketPrice(round, now),
  round: { ...round }
 };
 user.demoMarketBets.unshift(bet);
 recordMarketBetHistory(user, bet);
 const openBets = user.demoMarketBets.filter((bet) => bet.status === "open");
 const settledBets = user.demoMarketBets.filter((bet) => bet.status !== "open").slice(0, 50);
 user.demoMarketBets = [...openBets, ...settledBets];
 saveState();
 syncAllUI();
 showPlatformToast("Practice-market order placed", `${asset} ${prediction} · ${stake} points`);
}
window.placeDemoMarketBet = placeDemoMarketBet;

function settleExpiredDemoBets() {
 const user = getActiveUser();
 if (!user || !Array.isArray(user.demoMarketBets)) return;
 const now = Date.now();
 let changed = false;
 for (const bet of user.demoMarketBets) {
  if (bet.status !== "open" || Number(bet.settlesAt) > now) continue;
  const closingPrice = getDemoMarketPrice(bet.round, Number(bet.settlesAt));
  const actualDirection = closingPrice > Number(bet.openPrice) ? "up" : closingPrice < Number(bet.openPrice) ? "down" : "flat";
  const won = actualDirection === bet.prediction;
  bet.status = won ? "won" : "lost";
  bet.closingPrice = closingPrice;
  bet.payout = won ? Number(bet.stake) * 2 : 0;
  bet.settledAt = now;
  if (won) user.demoMarketPoints = Number(user.demoMarketPoints || 0) + bet.payout;
  recordMarketBetHistory(user, bet);
  changed = true;
  notifyPlatformEvent({
   id: `settled:${bet.id}`,
   title: won ? "Practice-market order won" : "Practice-market order settled",
   message: won ? `${bet.payout} practice points returned.` : "This practice-market order did not win.",
   sound: won ? "reward" : "message"
  });
 }
 if (changed) {
  saveState();
  syncAllUI();
 }
}

function getFilteredHotels() {
 const q = (document.getElementById("hotelSearch")?.value || "").trim().toLowerCase();
 const starVal = document.getElementById("hotelStarFilter")?.value || "all";
 const sortVal = document.getElementById("hotelPriceSort")?.value || "default";

 let list = HOTELS_CATALOG.slice();
 if (starVal !== "all") {
  const targetStars = Number(starVal);
  list = list.filter((h) => h.stars === targetStars);
 }
 if (q) {
  list = list.filter((h) =>
   h.name.toLowerCase().includes(q) ||
   h.city.toLowerCase().includes(q) ||
   h.country.toLowerCase().includes(q)
  );
 }
 if (sortVal === "price_asc") {
  list.sort((a, b) => a.price - b.price);
 } else if (sortVal === "price_desc") {
  list.sort((a, b) => b.price - a.price);
 } else if (sortVal === "stars_desc") {
  list.sort((a, b) => b.stars - a.stars || a.price - b.price);
 }
 return list;
}

function renderHotels() {
 const grid = document.getElementById("hotelGrid");
 const badge = document.getElementById("hotelCountBadge");
 const loadMoreWrap = document.getElementById("loadMoreHotelsWrap");
 const loadMoreBtn = document.getElementById("loadMoreHotelsBtn");

 if (badge) badge.textContent = String(HOTELS_CATALOG.length);
 if (!grid) return;

 const filtered = getFilteredHotels();
 const previewLimit = 12;
 const visibleList = showAllHotelsFlag ? filtered : filtered.slice(0, previewLimit);

 grid.innerHTML = visibleList.map((h) => `
  <article class="hotel-card">
   <img src="${escapeHtml(h.img)}" data-image-fallback="${escapeHtml(getHotelPhotoFallbackUrl(h))}" alt="${escapeHtml(getHotelPhotoAltText(h))}" loading="lazy" />
   <div class="hotel-body">
    <div class="hotel-title">${escapeHtml(h.name)}</div>
    <div class="small muted">${escapeHtml(h.city)}, ${escapeHtml(h.country)}</div>
    ${renderHotelGoodReviews(h)}
    <div class="stars">${renderHotelStars(h.stars)}</div>
    <div class="price-row">
     <span class="price">$${h.price}<span class="small muted" style="font-weight:500"> / night</span></span>
     <button type="button" class="btn btn-secondary btn-sm" onclick="openHotelDetail('${h.id}')">${escapeHtml(t("view_btn"))}</button>
    </div>
   </div>
  </article>
 `).join("");
 bindHotelImageFallbacks(grid);

 if (loadMoreWrap && loadMoreBtn) {
  if (filtered.length > previewLimit) {
   loadMoreWrap.classList.remove("hidden");
   loadMoreBtn.textContent = showAllHotelsFlag ? t("show_less") : `${t("show_all")} (${filtered.length})`;
  } else {
   loadMoreWrap.classList.add("hidden");
  }
 }
}

function requestAccountVerification() {
 if (!requireAuthenticatedUser()) return;
 const user = getActiveUser();
 const registeredPhone = String(user?.phone || user?.phoneNumber || user?.phoneE164 || "-").trim();
 const input = document.getElementById("supportInput");
 if (!user) {
  showCenterRoundedAlert("Customer Service is unavailable. Please try again later.", "", true);
  return;
 }
 if (input?.value.trim()) {
  showCenterRoundedAlert("Please send or clear your current message before starting a verification request.", "", true);
  return;
 }

 const message = getCurrentLang() === "my"
  ? [
   "ငွေသွင်း၊ ငွေထုတ်ဖြစ်ဖြစ်၊ အကောင့်အတည်ပြုခြင်းအတွက် လမ်းညွှန်ချက်တောင်းခံပါသည်။",
   `အကောင့်အိုင်ဒီ - ${user.accountId || "-"}`,
   `မှတ်ပုံတင်ဖုန်း - ${registeredPhone}`,
   `ဖိတ်ကြားကုဒ် - ${user.inviteCode || "-"}`
  ].join("\n")
  : [
   "I am requesting guidance for deposits, withdrawals, or account verification.",
   `Account ID: ${user.accountId || "-"}`,
   `Registered phone: ${registeredPhone}`,
   `Invite code: ${user.inviteCode || "-"}`
  ].join("\n");
 showPage("supportPage");
 startCustomerServiceChat();
 sendSupportMessage(message);
}

function renderHomeSearch(value) {
 const input = document.getElementById("homeSearch");
 const results = document.getElementById("homeSearchResults");
 if (!results) return;

 const query = String(value ?? input?.value ?? "").trim();
 results.replaceChildren();
 if (!query) {
  results.textContent = t("home_search_hint");
  return;
 }

 const accountQuery = /^(?:ID[-\s]?)?\d+$/i.test(query);
 if (accountQuery) {
  const normalizeId = (id) => String(id || "").replace(/^ID[-\s]?/i, "").replace(/\D/g, "");
  const user = getActiveUser();
  const ownId = normalizeId(user?.accountId);
  if (!user) {
   results.textContent = t("home_signin_for_account");
   return;
  }
  if (ownId && ownId === normalizeId(query)) {
   const card = document.createElement("article");
   card.className = "home-search-result";
   const detail = document.createElement("div");
   const name = document.createElement("strong");
   const id = document.createElement("div");
   name.textContent = user.name || "Member";
   id.className = "small muted";
   id.textContent = user.accountId || "";
   detail.append(name, id);
   const button = document.createElement("button");
   button.type = "button";
   button.className = "btn btn-secondary btn-sm";
   button.textContent = t("home_account_open");
   button.addEventListener("click", () => showPage("profilePage"));
   card.append(detail, button);
   results.appendChild(card);
   return;
  }
  results.textContent = t("home_account_lookup_private");
  return;
 }

 const foldedQuery = query.toLocaleLowerCase();
 const hotels = HOTELS_CATALOG.filter((hotel) =>
  [hotel.name, hotel.city, hotel.country].some((value) => String(value).toLocaleLowerCase().includes(foldedQuery))
 ).slice(0, 5);
 if (!hotels.length) {
  results.textContent = t("home_no_results");
  return;
 }

 hotels.forEach((hotel) => {
  const card = document.createElement("article");
  card.className = "home-search-result";
  const detail = document.createElement("div");
  const name = document.createElement("strong");
  const location = document.createElement("div");
  name.textContent = hotel.name;
  location.className = "small muted";
  location.textContent = `${hotel.city}, ${hotel.country}`;
  detail.append(name, location);
  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn btn-secondary btn-sm";
  button.textContent = t("view_btn");
  button.addEventListener("click", () => openHotelDetail(hotel.id));
  card.append(detail, button);
  results.appendChild(card);
 });
}

function toggleShowAllHotels() {
 showAllHotelsFlag = !showAllHotelsFlag;
 renderHotels();
}

function openHotelDetail(hotelId, promoSlot = null) {
 const hotel = HOTELS_CATALOG.find((h) => h.id === hotelId) || HOTELS_CATALOG[0];
 if (!hotel) return;
 selectedPromoBookingOffer = null;
 const activePromo = promoSlot !== null && Number.isInteger(Number(promoSlot))
  ? promoDealsData.find((item) =>
   item.slot === Number(promoSlot)
   && item.hotel.id === hotelId
   && Number(item.expiresAt) > Date.now()
  ) || null
  : null;
 const titleEl = document.getElementById("detailHotelTitle");
 const imgEl = document.getElementById("detailHotelImg");
 const metaEl = document.getElementById("detailHotelMeta");
 const reviewsEl = document.getElementById("detailHotelGoodReviews");
 const descEl = document.getElementById("detailHotelDesc");
 const bookBtn = document.getElementById("detailBookNowBtn");

 if (titleEl) titleEl.textContent = hotel.name;
 if (imgEl) {
  setHotelImageWithFallback(imgEl, hotel.img, getHotelPhotoFallbackUrl(hotel));
  imgEl.alt = getHotelPhotoAltText(hotel);
 }
 if (reviewsEl) reviewsEl.textContent = `${hotel.goodReviewCount.toLocaleString("en-US")} Good reviews`;
 if (metaEl) {
  const price = activePromo
   ? `<s>$${activePromo.oldPrice}</s> · <strong>$${activePromo.newPrice} / night</strong> · ${activePromo.discountPct}% OFF`
   : `$${hotel.price} / night`;
  metaEl.innerHTML = `${escapeHtml(hotel.city)}, ${escapeHtml(hotel.country)} · ${renderHotelStars(hotel.stars)} · ${price}`;
 }
 if (descEl) descEl.textContent = hotel.desc;
 if (bookBtn) {
  bookBtn.onclick = () => {
   if (!requireAuthenticatedUser()) return;
   const user = getActiveUser();
   selectedPromoBookingOffer = activePromo && Number(activePromo.expiresAt) > Date.now()
    ? {
     userId: user?.id || "",
     hotelId: hotel.id,
     slot: activePromo.slot,
     oldPrice: activePromo.oldPrice,
     price: activePromo.newPrice,
     discountPct: activePromo.discountPct,
     expiresAt: activePromo.expiresAt
    }
    : null;
   closeModal("hotelDetailModal");
   showPage("bookingPage");
  };
 }
 openModal("hotelDetailModal");
}

function openHotelPhotoCredits() {
 const list = document.getElementById("hotelPhotoCreditsList");
 if (!list) return;
 const entries = HOTELS_CATALOG.map((hotel) => {
  const photo = hotel.photoCredit;
  if (!photo?.url || !photo?.sourceUrl) return "";
  const licenseLink = photo.licenseUrl
   ? ` · <a href="${escapeHtml(photo.licenseUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(photo.license || "License")}</a>`
   : "";
  return `<div class="photo-credit-entry"><strong>${escapeHtml(hotel.name)}</strong><span>${escapeHtml(photo.title || "Hotel photo")} · ${escapeHtml(photo.author || "Unknown author")}</span><div><a href="${escapeHtml(photo.sourceUrl)}" target="_blank" rel="noopener noreferrer">Source</a>${licenseLink}</div></div>`;
 }).filter(Boolean);
 list.innerHTML = entries.length
  ? entries.join("")
  : `<div class="small muted">${escapeHtml(t("hotel_photo_credits_empty"))}</div>`;
 openModal("hotelPhotoCreditsModal");
}

function updateHeroBanner() {
 const hero = document.getElementById("homeHotelHeroBanner");
 const label = document.getElementById("heroHotelNameLabel");
 const reviews = document.getElementById("heroHotelGoodReviews");
 const featuredPool = HOTELS_CATALOG.slice(0, 12);
 if (!featuredPool.length) return;
 const h = featuredPool[heroSlideIndex % featuredPool.length];
 heroSlideIndex = (heroSlideIndex + 1) % featuredPool.length;
 if (hero) {
  hero.style.backgroundImage = h.img ? `url("${h.img}")` : "";
 }
 if (label) {
  label.textContent = `${h.name} · ${h.city}, ${h.country} ($${h.price}/night)`;
 }
 if (reviews) reviews.textContent = `${h.goodReviewCount.toLocaleString("en-US")} Good reviews`;
}

function pushFxTick() {
 if ((window.TB_SCOPED_FIREBASE_READY || window.TB_LEGACY_FIREBASE_SYNC_READY) && !isAdminLoggedIn) return;
 const now = Date.now();
 const prev = Number(appState.liveRate) || FX_BASE_RATE;
 const low = Number(window.FX_MIN_BAND || FX_MIN_BAND);
 const high = Number(window.FX_MAX_BAND || FX_MAX_BAND);
 let next = prev;
 let dir = "flat";
 const holdUntil = Number(appState.fxDropHoldUntil) || 0;
 let forcePersist = false;
 if (holdUntil > now) {
  next = Number(appState.fxDropHoldRate) || prev;
  dir = next < prev ? "down" : next > prev ? "up" : "flat";
 } else {
  if (holdUntil) {
   const returnRate = Number(appState.fxSpikeReturnRate);
   if (Number.isFinite(returnRate) && returnRate >= 100 && returnRate <= 50000) {
    next = prev;
    dir = "flat";
   }
   appState.fxDropHoldUntil = 0;
   appState.fxDropHoldRate = null;
   appState.fxSpikeReturnRate = null;
   forcePersist = true;
  }
  const mode = ["simulation", "custom", "auto", "trend"].includes(appState.fxMode)
   ? appState.fxMode
   : appState.fxManualOverride ? "custom" : "simulation";
  if (mode === "trend") {
   const startRate = Number(appState.fxTrendStartRate) || prev;
   const targetRate = Number(appState.fxTrendTargetRate) || prev;
   const startedAt = Number(appState.fxTrendStartedAt) || now;
   const endsAt = Number(appState.fxTrendEndsAt) || now;
   const progress = Math.max(0, Math.min(1, (now - startedAt) / Math.max(1, endsAt - startedAt)));
   const totalMove = targetRate - startRate;
   const pullback = Math.sin(progress * Math.PI * 8) * totalMove * 0.005;
   next = Number((startRate + totalMove * progress + pullback).toFixed(2));
   dir = next > prev ? "up" : next < prev ? "down" : "flat";
   if (now >= endsAt) {
    next = Number(targetRate.toFixed(2));
    const hasUsdControl = Boolean(appState.financeControl?.USD);
    appState.fxMode = hasUsdControl ? "simulation" : "custom";
    appState.fxManualOverride = !hasUsdControl;
    appState.fxTrendStartedAt = 0;
    appState.fxTrendEndsAt = 0;
    forcePersist = true;
   }
  } else if (mode === "simulation") {
   const control = appState.financeControl?.USD || {};
   const volatilityScale = { low: 0.6, medium: 1, high: 1.55 }[control.volatility] || 1;
   const step = Math.max(0.002, prev * 0.0000012 * volatilityScale);
   const slowWave = Math.sin(now / 170000);
   const pullbackWave = Math.sin(now / 41000);
   const configuredDirection = control.trend === "up" ? 1 : control.trend === "down" ? -1 : 0;
   const direction = configuredDirection || (slowWave >= 0 ? 1 : -1);
   const pullback = Math.abs(pullbackWave) > 0.88;
   const directionalMove = direction * step * (pullback ? -0.22 : 0.28);
   const waveMove = pullbackWave * step * 0.14;
   const randomMove = (Math.random() - 0.5) * step * 1.7;
   let targetMove = 0;
   if (Number(control.targetPrice) > 0) {
    const distance = (Number(control.targetPrice) - prev) / Math.max(prev, 0.0001);
    targetMove = Math.max(-step * 0.4, Math.min(step * 0.4, distance * 0.008));
   }
   const delta = Math.max(-step * 2.2, Math.min(step * 2.2, directionalMove + waveMove + randomMove + targetMove));
   next = Number(Math.max(low, Math.min(high, prev + delta)).toFixed(2));
   dir = next > prev ? "up" : next < prev ? "down" : "flat";
  }
 }

 appState.liveRate = next;
 if (next !== prev) {
  appState.fxTicks.push({ ts: now, rate: next, dir });
  if (appState.fxTicks.length > 75) appState.fxTicks.shift();
 }
 if (fxSeriesCache["1W"]?.length) {
  fxSeriesCache["1W"][fxSeriesCache["1W"].length - 1] = { ts: now, rate: next, dir };
 }
 if (fxSeriesCache["1M"]?.length) {
  fxSeriesCache["1M"][fxSeriesCache["1M"].length - 1] = { ts: now, rate: next, dir };
 }
 if (fxSeriesCache["6M"]?.length) {
  fxSeriesCache["6M"][fxSeriesCache["6M"].length - 1] = { ts: now, rate: next, dir };
 }
 if (fxSeriesCache["1Y"]?.length) {
  fxSeriesCache["1Y"][fxSeriesCache["1Y"].length - 1] = { ts: now, rate: next, dir };
 }

 updateDropHoldBanner();
 updateFxModeControls();
 if (forcePersist || now - lastFxPersistAt >= FX_PERSIST_INTERVAL_MS) {
  lastFxPersistAt = now;
  saveState();
 }
 updateFxDisplay();
 drawFxChart();
}

function updateFxDisplay() {
 const terminal = window.TB_FINANCE_TERMINAL;
 const admStat = document.getElementById("statLiveFxRate");
 const admSum = document.getElementById("adminDollarSummaryText");
 const low = Number(window.FX_MIN_BAND || FX_MIN_BAND);
 const high = Number(window.FX_MAX_BAND || FX_MAX_BAND);
 const updateAdminRateSummary = () => {
  const usdRate = Number(appState.liveRate) || FX_BASE_RATE;
  if (admStat) admStat.textContent = usdRate.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (admSum) admSum.textContent = `ဒီနေ့ဒေါ်လာ: ${formatMmk(usdRate)} · အကျဈေး: ${low} · အတက်ဈေး: ${high}`;
 };
 if (terminal) {
  terminal.updateExchangeRate?.(Number(appState.liveRate) || FX_BASE_RATE);
  terminal.update();
  updateAdminRateSummary();
  updateFxModeControls();
  return;
 }
 const asset = getFinanceChartAsset();
 const round = asset === "USD" ? null : ensureDemoMarketState()[asset];
 const points = getFinanceTrendPoints();
 const cur = asset === "USD"
  ? Number(appState.liveRate) || FX_BASE_RATE
  : getDemoMarketPrice(round);
 const firstRate = Number(points[0]?.rate) || cur;
 const pct = firstRate > 0 ? ((cur - firstRate) / firstRate) * 100 : 0;
 const isUp = pct >= 0;
 const assetLabels = { BTC: t("finance_btc"), GOLD: t("finance_gold"), USD: t("finance_usd") };
 const chartTitleKeys = {
  BTC: "finance_chart_btc",
  GOLD: "finance_chart_gold",
  USD: "finance_chart_usd"
 };

 const heroLbl = document.getElementById("todayFxRateLabel");
 const heroVal = document.getElementById("todayFxRateValue");
 const curDisp = document.getElementById("fxCurrentRateDisplay");
 const badge = document.getElementById("fxChangeBadge");
 const chartTitle = document.getElementById("fxChartTitle");
 const chartSub = document.getElementById("fxChartSub");
 const formulaEl = document.getElementById("fxFormulaReadout");
 const assetLabel = assetLabels[asset];

 if (heroLbl) heroLbl.textContent = assetLabel;
 if (heroVal) heroVal.textContent = formatFinanceQuote(cur, asset);
 if (curDisp) {
  curDisp.textContent = `${assetLabel}: ${formatFinanceQuote(cur, asset)}`;
  curDisp.className = `fx-current-rate ${isUp ? "is-up" : "is-down"}`;
 }
 if (badge) {
  badge.textContent = `${isUp ? "▲" : "▼"} ${isUp ? "+" : ""}${pct.toFixed(2)}%`;
  badge.className = `status-pill ${isUp ? "pill-online" : "pill-warn"}`;
 }
 if (chartTitle) chartTitle.textContent = t(chartTitleKeys[asset]);
 if (chartSub) chartSub.textContent = t("fx_chart_sub");
 updateAdminRateSummary();
 updateFxModeControls();
 if (formulaEl) {
  formulaEl.textContent = t("finance_market_notice");
 }
}

function updateFxModeControls(message = "") {
 const button = document.getElementById("adminFxAutoButton");
 const status = document.getElementById("adminFxModeStatus");
 const mode = ["simulation", "custom", "auto", "trend"].includes(appState.fxMode)
  ? appState.fxMode
  : appState.fxManualOverride ? "custom" : "simulation";
 if (button) {
  const active = mode === "auto";
  button.setAttribute("aria-pressed", String(active));
  button.classList.toggle("btn-primary", active);
  button.classList.toggle("btn-secondary", !active);
 }
 if (status) {
  status.textContent = message || ({
   auto: "Auto reference rate · USD/MMK",
   custom: "Custom rate active",
   trend: "Timed rate trend active",
   simulation: "Natural market movement active"
  })[mode];
 }
}

async function fetchUsdMmkRate() {
 const controller = new AbortController();
 const timeout = setTimeout(() => controller.abort(), 10000);
 try {
  const response = await fetch("https://open.er-api.com/v6/latest/USD", {
   cache: "no-store",
   headers: { Accept: "application/json" },
   signal: controller.signal
  });
  if (!response.ok) throw new Error(`Exchange-rate service returned ${response.status}.`);
  const data = await response.json();
  const rate = Number(data?.rates?.MMK);
  if (data?.result !== "success" || !Number.isFinite(rate) || rate < 100 || rate > 50000) {
   throw new Error("Exchange-rate service returned an invalid USD/MMK rate.");
  }
  return Number(rate.toFixed(2));
 } finally {
  clearTimeout(timeout);
 }
}

async function refreshAutoFxRate() {
 if (!isAdminLoggedIn || appState.fxMode !== "auto" || autoFxRequestInFlight
  || Number(appState.fxDropHoldUntil) > Date.now()) return false;
 autoFxRequestInFlight = true;
 try {
  const rate = await fetchUsdMmkRate();
  if (!isAdminLoggedIn || appState.fxMode !== "auto"
   || Number(appState.fxDropHoldUntil) > Date.now()) return false;
  const current = Number(appState.liveRate) || FX_BASE_RATE;
  if (rate === current) {
   updateFxModeControls(`Auto reference rate · ${formatMmk(rate)}`);
   return true;
  }
  const ticks = Array.isArray(appState.fxTicks) ? appState.fxTicks.slice() : [];
  ticks.push({ ts: Date.now(), rate, dir: rate > current ? "up" : "down" });
  if (ticks.length > 75) ticks.shift();
  const saved = await commitAdminFxSettings({
   liveRate: rate,
   fxTicks: ticks,
   fxMode: "auto",
   fxManualOverride: false
  }, "Auto rate updated", `USD/MMK reference rate: ${formatMmk(rate)}`, { silent: true });
  updateFxModeControls(saved
   ? `Auto reference rate · ${formatMmk(rate)}`
   : `Auto rate save failed · using saved ${formatMmk(current)}`);
  return saved;
 } catch (error) {
  console.warn("Could not refresh the USD/MMK reference rate; keeping the saved rate:", error);
  updateFxModeControls(`Auto rate unavailable · using saved ${formatMmk(Number(appState.liveRate) || FX_BASE_RATE)}`);
  return false;
 } finally {
  autoFxRequestInFlight = false;
 }
}

function startAutoFxPolling() {
 if (autoFxPollTimer) clearInterval(autoFxPollTimer);
 if (!isAdminLoggedIn || appState.fxMode !== "auto") {
  autoFxPollTimer = null;
  return;
 }
 void refreshAutoFxRate();
 autoFxPollTimer = setInterval(() => {
  void refreshAutoFxRate();
 }, 60 * 60 * 1000);
}

async function enableAutoFxRate() {
 if (!isAdminLoggedIn) {
  showCenterRoundedAlert("Auto rate unavailable", "Staff sign-in is required to change the exchange-rate mode.", true);
  return false;
 }
 const now = Date.now();
 const spikeActive = Number(appState.fxDropHoldUntil) > now;
 const savedRate = Number(spikeActive ? appState.fxSpikeReturnRate : appState.liveRate) || FX_BASE_RATE;
 const previousRate = Number(appState.liveRate) || FX_BASE_RATE;
 const ticks = Array.isArray(appState.fxTicks) ? appState.fxTicks.slice() : [];
 if (savedRate !== previousRate) {
  ticks.push({ ts: now, rate: savedRate, dir: savedRate > previousRate ? "up" : "down" });
  if (ticks.length > 75) ticks.shift();
 }
 const applied = await commitAdminFxSettings({
  liveRate: savedRate,
  fxTicks: ticks,
  fxMode: "auto",
  fxManualOverride: false,
  fxDropHoldUntil: 0,
  fxDropHoldRate: null,
  fxSpikeReturnRate: null,
  fxTrendStartRate: null,
  fxTrendTargetRate: null,
  fxTrendStartedAt: 0,
  fxTrendEndsAt: 0
 }, "Auto rate enabled", "USD/MMK will use the public reference rate; the saved rate remains in use if the feed is unavailable.", { silent: true });
 if (!applied) return false;
 return true;
}

async function applyAdminFxTrend() {
 if (!isAdminLoggedIn) {
  showCenterRoundedAlert("Rate update failed", "Staff sign-in is required to change the platform rate.", true);
  return false;
 }
 const duration = Number(document.getElementById("adminFxTrendDuration")?.value);
 const direction = document.getElementById("adminFxTrendDirection")?.value;
 if (![600000, 3600000].includes(duration) || !["up", "down"].includes(direction)) {
  showCenterRoundedAlert("Invalid rate trend", "Choose a supported duration and direction.", true);
  return false;
 }
 const now = Date.now();
 const spikeActive = Number(appState.fxDropHoldUntil) > now;
 const startRate = Number(spikeActive ? appState.fxSpikeReturnRate : appState.liveRate) || FX_BASE_RATE;
 const step = startRate * (duration === 600000 ? 0.0002 : 0.0008);
 const targetRate = Number((direction === "up"
  ? Math.min(50000, startRate + step)
  : Math.max(100, startRate - step)).toFixed(2));
 if (targetRate === startRate) {
  showCenterRoundedAlert("Rate trend unavailable", "The rate is already at its supported limit in that direction.", true);
  return false;
 }
 const ticks = Array.isArray(appState.fxTicks) ? appState.fxTicks.slice() : [];
 ticks.push({ ts: now, rate: startRate, dir: "flat" });
 if (ticks.length > 75) ticks.shift();
 const saved = await commitAdminFxSettings({
  liveRate: startRate,
  fxMode: "trend",
  fxManualOverride: false,
  fxTrendStartRate: startRate,
  fxTrendTargetRate: targetRate,
  fxTrendStartedAt: now,
  fxTrendEndsAt: now + duration,
  fxDropHoldUntil: 0,
  fxDropHoldRate: null,
  fxSpikeReturnRate: null,
  fxTicks: ticks
 }, "Timed rate trend started", `${direction === "up" ? "Up" : "Down"} trend: ${formatMmk(startRate)} → ${formatMmk(targetRate)}.`);
 if (saved) {
  updateFxModeControls();
  setTimeout(() => pushFxTick(), duration + 100);
 }
 return saved;
}

function updateScrubReadout(points, idx) {
 const readout = document.getElementById("fxScrubReadout");
 if (!readout || !Array.isArray(points) || !points.length) return;
 const safeIdx = Math.max(0, Math.min(points.length - 1, idx));
 const pt = points[safeIdx];
 const prevPt = safeIdx > 0 ? points[safeIdx - 1] : pt;
 const diff = Number((pt.rate - prevPt.rate).toFixed(2));
 const trendWord = diff > 0 ? `▲ ${t("finance_up")}` : diff < 0 ? `▼ ${t("finance_down")}` : "─";
 const dateStr = formatDateTimeLabel(pt.ts, activeFxTimeframe);
 readout.textContent = `${dateStr} · ${formatFinanceQuote(pt.rate)} · ${trendWord} (${diff >= 0 ? "+" : ""}${diff.toFixed(2)})`;
}

function drawFxChart() {
 if (window.TB_FINANCE_TERMINAL) {
  window.TB_FINANCE_TERMINAL.draw();
  return;
 }
 const financePage = document.getElementById("financeTrendPage");
 if (financePage && !financePage.classList.contains("active")) return;
 const canvas = document.getElementById("fxLiveCanvas");
 if (!canvas) return;
 const rect = canvas.getBoundingClientRect();
 if (rect.width <= 0 || rect.height <= 0) return;

 const dpr = window.devicePixelRatio || 1;
 canvas.width = Math.floor(rect.width * dpr);
 canvas.height = Math.floor(rect.height * dpr);

 const ctx = canvas.getContext("2d");
 if (!ctx) return;
 ctx.save();
 ctx.scale(dpr, dpr);

 const w = rect.width;
 const h = rect.height;
 ctx.clearRect(0, 0, w, h);

 const lowBand = Number(window.FX_MIN_BAND || FX_MIN_BAND);
 const highBand = Number(window.FX_MAX_BAND || FX_MAX_BAND);
 const asset = getFinanceChartAsset();
 const points = getFinanceTrendPoints();

 const rates = points.map((x) => Number(x.rate) || FX_BASE_RATE);
 const rateMin = Math.min(...rates);
 const rateMax = Math.max(...rates);
 const rangePadding = (rateMax - rateMin) || Math.max(1, rateMax * 0.01);
 const minR = asset === "USD" ? Math.min(lowBand, ...rates) : rateMin - rangePadding * 0.12;
 const maxR = asset === "USD" ? Math.max(highBand, ...rates) : rateMax + rangePadding * 0.12;
 const span = Math.max(1, maxR - minR);

 const padX = 14;
 const padY = 20;
 const plotW = Math.max(10, w - padX * 2);
 const plotH = Math.max(10, h - padY * 2);

 const isDark = document.body.classList.contains("dark");
 ctx.strokeStyle = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
 ctx.lineWidth = 1;
 for (let g = 0; g <= 4; g++) {
  const gy = padY + (plotH * g) / 4;
  ctx.beginPath();
  ctx.moveTo(padX, gy);
  ctx.lineTo(w - padX, gy);
  ctx.stroke();
 }

 const coords = points.map((pt, i) => {
  const x = padX + (points.length > 1 ? (i / (points.length - 1)) * plotW : 0);
  const y = padY + (1 - ((Number(pt.rate) || FX_BASE_RATE) - minR) / span) * plotH;
  return { x, y, pt };
 });

 const lastRate = Number(points[points.length - 1]?.rate) || FX_BASE_RATE;
 const prevRate = Number(points[Math.max(0, points.length - 2)]?.rate) || lastRate;
 const areaIsUp = lastRate >= prevRate;

 if (coords.length >= 2) {
  const grad = ctx.createLinearGradient(0, padY, 0, h - padY);
  if (areaIsUp) {
   grad.addColorStop(0, "rgba(47, 179, 68, 0.28)");
   grad.addColorStop(1, "rgba(47, 179, 68, 0.01)");
  } else {
   grad.addColorStop(0, "rgba(248, 81, 73, 0.28)");
   grad.addColorStop(1, "rgba(248, 81, 73, 0.01)");
  }
  ctx.beginPath();
  ctx.moveTo(coords[0].x, h - padY);
  coords.forEach((c) => ctx.lineTo(c.x, c.y));
  ctx.lineTo(coords[coords.length - 1].x, h - padY);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();
 }

 for (let i = 1; i < coords.length; i++) {
  const c1 = coords[i - 1];
  const c2 = coords[i];
  const r1 = Number(c1.pt.rate) || FX_BASE_RATE;
  const r2 = Number(c2.pt.rate) || FX_BASE_RATE;
  ctx.beginPath();
  ctx.moveTo(c1.x, c1.y);
  ctx.lineTo(c2.x, c2.y);
  ctx.strokeStyle = r2 >= r1 ? "#2fb344" : "#f85149";
  ctx.lineWidth = 2.3;
  ctx.stroke();
 }

 if (fxScrubIndex !== null && coords[fxScrubIndex]) {
  const sc = coords[fxScrubIndex];
  ctx.save();
  ctx.strokeStyle = isDark ? "rgba(231, 237, 245, 0.45)" : "rgba(28, 30, 33, 0.35)";
  ctx.setLineDash([4, 4]);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(sc.x, padY);
  ctx.lineTo(sc.x, h - padY);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.beginPath();
  ctx.arc(sc.x, sc.y, 4.5, 0, Math.PI * 2);
  ctx.fillStyle = "#1877f2";
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#ffffff";
  ctx.stroke();
  ctx.restore();
 }

 if (coords.length) {
  ctx.fillStyle = isDark ? "#9aa7b8" : "#65676b";
  ctx.font = "11px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(formatDateTimeLabel(coords[0].pt.ts, activeFxTimeframe), padX, h - 4);
  ctx.textAlign = "right";
  ctx.fillText(formatDateTimeLabel(coords[coords.length - 1].pt.ts, activeFxTimeframe), w - padX, h - 4);
 }

 ctx.restore();
}

function bindFxChartScrubEvents() {
 if (window.TB_FINANCE_TERMINAL) {
  window.TB_FINANCE_TERMINAL.bind();
  return;
 }
 const canvas = document.getElementById("fxLiveCanvas");
 if (!canvas || canvas.dataset.scrubBound === "1") return;
 canvas.dataset.scrubBound = "1";

 const updateFromClientX = (clientX) => {
  const rect = canvas.getBoundingClientRect();
  const points = getFinanceTrendPoints();
  if (!rect.width || !points.length) return;
  const padX = 14;
  const plotW = Math.max(10, rect.width - padX * 2);
  const rel = Math.max(0, Math.min(1, (clientX - rect.left - padX) / plotW));
  fxScrubIndex = Math.round(rel * (points.length - 1));
  updateScrubReadout(points, fxScrubIndex);
  drawFxChart();
 };

 canvas.addEventListener("pointerdown", (e) => {
  fxIsScrubbing = true;
  updateFromClientX(e.clientX);
 });
 canvas.addEventListener("pointermove", (e) => {
  if (fxIsScrubbing || e.pointerType === "mouse") {
   updateFromClientX(e.clientX);
  }
 });
 window.addEventListener("pointerup", () => {
  fxIsScrubbing = false;
 });
 canvas.addEventListener("pointerleave", () => {
  if (!fxIsScrubbing) {
   fxScrubIndex = null;
   const readout = document.getElementById("fxScrubReadout");
   if (readout) readout.textContent = t("fx_inspect_hint");
   drawFxChart();
  }
 });
}

function openModal(id) {
 const el = document.getElementById(id);
 if (el) el.classList.remove("hidden");
}

function closeModal(id) {
 const el = document.getElementById(id);
 if (el) el.classList.add("hidden");
 if (id === "authModal" && !document.querySelector(".page.active")) {
  showPage(isAdminPortalHostname() ? "adminPage" : "homePage");
 }
}

let operatingContractReturnFocus = null;

function getOperatingContractDate(value = new Date()) {
 const date = value instanceof Date ? value : new Date(value);
 if (Number.isNaN(date.getTime())) return "";
 const year = date.getFullYear();
 const month = String(date.getMonth() + 1).padStart(2, "0");
 const day = String(date.getDate()).padStart(2, "0");
 return `${year}-${month}-${day}`;
}

function getPendingOperatingContractConsent() {
 const raw = readLocalStorageItem(PENDING_OPERATING_CONTRACT_KEY);
 if (!raw) return null;
 try {
  const consent = JSON.parse(raw);
  if (
   consent?.version !== OPERATING_CONTRACT_VERSION ||
   typeof consent.acceptedAt !== "string" ||
   !Number.isFinite(Date.parse(consent.acceptedAt))
  ) return null;
  return consent;
 } catch (error) {
  console.warn("Could not read the pending operating-contract consent:", error);
  return null;
 }
}

function syncOperatingContractUI() {
 const user = getActiveUser();
 const consent = user
  ? user.operatingContractVersion === OPERATING_CONTRACT_VERSION && user.operatingContractAcceptedAt
   ? { acceptedAt: user.operatingContractAcceptedAt }
   : null
  : getPendingOperatingContractConsent();
 const status = consent
  ? t("operating_contract_signed_on").replace("{date}", getOperatingContractDate(consent.acceptedAt))
  : t("operating_contract_not_signed");
 ["profileOperatingContractStatus", "registerOperatingContractStatus"].forEach((id) => {
  const element = document.getElementById(id);
  if (element) element.textContent = status;
 });
}

function openOperatingContractModal() {
 const date = getOperatingContractDate();
 const user = getActiveUser();
 ["operatingContractPartyADate", "operatingContractPartyBDate"].forEach((id) => {
  const element = document.getElementById(id);
  if (element) {
   element.textContent = date;
   element.dateTime = date;
  }
 });
 const partyB = document.getElementById("operatingContractPartyB");
 if (partyB) partyB.textContent = user?.name
  ? `${user.name} — the account holder using Trip Booking.`
  : "The individual using or registering for a Trip Booking account.";
 const partyBName = document.getElementById("operatingContractPartyBName");
 if (partyBName) partyBName.textContent = user?.name || "User / Partner";
 const error = document.getElementById("operatingContractError");
 if (error) error.textContent = "";
 operatingContractReturnFocus = document.activeElement;
 openModal("operatingContractModal");
 syncOperatingContractUI();
 document.querySelector("#operatingContractModal .operating-contract-actions button")?.focus();
}

function closeOperatingContractModal() {
 closeModal("operatingContractModal");
 if (operatingContractReturnFocus?.isConnected) operatingContractReturnFocus.focus();
 operatingContractReturnFocus = null;
}

function acceptOperatingContract() {
 const acceptedAt = new Date().toISOString();
 const consent = {
  version: OPERATING_CONTRACT_VERSION,
  acceptedAt,
  acceptedDate: getOperatingContractDate()
 };
 const user = getActiveUser();
 let saved = false;
 if (user) {
  user.operatingContractAcceptedAt = consent.acceptedAt;
  user.operatingContractVersion = consent.version;
  saved = saveState();
 } else {
  saved = writeLocalStorageItem(PENDING_OPERATING_CONTRACT_KEY, JSON.stringify(consent));
 }
 if (!saved) {
  const error = document.getElementById("operatingContractError");
  if (error) error.textContent = t("operating_contract_save_failed");
  return false;
 }
 const termsCheckbox = document.getElementById("regTerms");
 if (termsCheckbox) {
  termsCheckbox.checked = true;
  clearAuthFieldError("regTermsField");
 }
 const registrationError = document.getElementById("regErr");
 if (registrationError) registrationError.textContent = "";
 closeOperatingContractModal();
 syncOperatingContractUI();
 return true;
}

document.addEventListener("keydown", (event) => {
 const modal = document.getElementById("operatingContractModal");
 if (event.key === "Escape" && modal && !modal.classList.contains("hidden")) {
  closeOperatingContractModal();
 }
});

const RESTORABLE_PAGE_IDS = new Set([
 "homePage",
 "financeTrendPage",
 "supportPage",
 "bookingPage",
 "historyPage",
 "profilePage"
]);

function restoreLastPage() {
 if (isAdminPortalHostname()) return;
 const pageId = readLocalStorageItem(STORAGE_KEYS.lastView);
 if (RESTORABLE_PAGE_IDS.has(pageId)) showPage(pageId);
}

function showPage(pageId, navBtnEl) {
 if (isAdminPortalHostname() && pageId !== "adminPage") {
  pageId = "adminPage";
  navBtnEl = null;
 }
 if (pageId === "adminPage" && !isAdminLoggedIn &&
     !(adminAuthFlowActive && pendingAdminAuthUser) && !isAdminPortalHostname()) {
  pageId = "homePage";
  navBtnEl = null;
 }
 if (getActiveUser()?.banned && !isAdminLoggedIn && !isAdminPortalHostname()) {
  pageId = "supportPage";
  navBtnEl = null;
 }
 let target = document.getElementById(pageId);
 if (!target || !target.classList.contains("page")) {
  target = document.querySelector(".page.active") ||
   document.getElementById(isAdminPortalHostname() ? "adminPage" : "homePage");
  if (!target) return;
  pageId = target.id;
  navBtnEl = null;
 }
 if (RESTORABLE_PAGE_IDS.has(pageId)) writeLocalStorageItem(STORAGE_KEYS.lastView, pageId);
 if (pageId === "homePage" && navBtnEl?.id === "homeNavButton") {
  handleHomeRefreshTap(navBtnEl);
 } else if (pageId !== "homePage") {
  homeRefreshTapCount = 0;
  clearTimeout(homeRefreshTapTimer);
 }
 document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
 target.classList.add("active");

 document.querySelectorAll(".bottom-nav button").forEach((b) => b.classList.remove("active"));
 if (navBtnEl) {
  navBtnEl.classList.add("active");
 } else {
  const navMap = { homePage: 0, financeTrendPage: 1, supportPage: 2, bookingPage: 3, historyPage: 4, profilePage: 5 };
  const btns = document.querySelectorAll(".bottom-nav button");
  if (btns[navMap[pageId]]) btns[navMap[pageId]].classList.add("active");
 }
 if (pageId === "homePage") {
  applyPromoTransform(false, 0);
 }
 if (pageId === "financeTrendPage") renderDemoMarket();
}

let homeRefreshTapCount = 0;
let homeRefreshTapTimer = null;

function handleHomeRefreshTap(button) {
 homeRefreshTapCount += 1;
 clearTimeout(homeRefreshTapTimer);
 if (homeRefreshTapCount < 3) {
  homeRefreshTapTimer = setTimeout(() => { homeRefreshTapCount = 0; }, 2500);
  return;
 }
 homeRefreshTapCount = 0;
 button.disabled = true;
 const refreshTasks = [];
 if (window.caches?.keys) {
  refreshTasks.push(window.caches.keys().then((names) =>
   Promise.all(names.filter((name) => /trip|tb-/i.test(name)).map((name) => window.caches.delete(name)))
  ));
 }
 if (navigator.serviceWorker?.getRegistrations) {
  refreshTasks.push(navigator.serviceWorker.getRegistrations().then((registrations) =>
   Promise.all(registrations.map((registration) => registration.update()))
  ));
 }
 const refresh = Promise.all(refreshTasks.map((task) => task.catch((error) => {
  console.warn("App cache refresh could not be completed:", error);
 })));
 const reload = () => window.location.reload();
 const reloadTimer = setTimeout(reload, 1500);
 refresh.then(() => {
  clearTimeout(reloadTimer);
  reload();
 });
}
;
let pendingOrderDraft = null;
let selectedPromoBookingOffer = null;
let bookingSubmissionInProgress = false;
let bookingSuccessTimer = null;
const bookingModalCloseTimers = {};
let pendingNegContext = null;
let activeAdminCsUserId = null;
let selectedAdminControlUserId = "";
let selectedAdminBankProviderId = null;
let editingAdminBankAccountId = null;
let editingProfitTierIndex = null;
let toastHideTimer = null;
let regToastHideTimer = null;
let dropHoldCountdownTimer = null;
let autoFxPollTimer = null;
let autoFxRequestInFlight = false;

function nowTimeStr() {
 const d = new Date();
 return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function recordMarketBetHistory(user, bet) {
 if (!Array.isArray(user.history)) user.history = [];
 const result = bet.status === "open"
  ? "placed"
  : bet.status === "won"
   ? `won · +${Number(bet.payout) || 0} points`
   : "lost";
 const entry = {
  id: `market-bet:${bet.id}`,
  ts: nowTimeStr(),
  text: `Practice-market order ${result}: ${bet.asset} ${bet.prediction} · ${Number(bet.stake) || 0} points`
 };
 const existingIndex = user.history.findIndex((item) => item?.id === entry.id);
 if (existingIndex !== -1) user.history.splice(existingIndex, 1);
 user.history.unshift(entry);
}

let activePlatformDialogRequest = null;
const platformDialogQueue = [];

function openPlatformDialog(request) {
 const root = document.getElementById("platformDialog");
 if (!root) {
  request.reject(new Error("Platform dialog markup is missing."));
  const next = platformDialogQueue.shift();
  if (next) setTimeout(() => openPlatformDialog(next), 0);
  return;
 }

 activePlatformDialogRequest = request;
 const options = request.options;
 const type = ["alert", "confirm", "prompt"].includes(options.type) ? options.type : "alert";
 const isPrompt = type === "prompt";
 const isAlert = type === "alert";
 const card = root.querySelector(".platform-dialog-card");
 const badge = root.querySelector("#platformDialogBadge");
 const title = root.querySelector("#platformDialogTitle");
 const message = root.querySelector("#platformDialogMessage");
 const inputWrap = root.querySelector("#platformDialogInputWrap");
 const input = root.querySelector("#platformDialogInput");
 const cancelButton = root.querySelector("#platformDialogCancel");
 const confirmButton = root.querySelector("#platformDialogConfirm");
 const dismissOnEscape = options.dismissOnEscape ?? !isAlert;
 const dismissOnBackdrop = options.dismissOnBackdrop ?? !isAlert;

 if (!card || !badge || !title || !message || !inputWrap || !input || !cancelButton || !confirmButton) {
  activePlatformDialogRequest = null;
  request.reject(new Error("Platform dialog markup is incomplete."));
  const next = platformDialogQueue.shift();
  if (next) setTimeout(() => openPlatformDialog(next), 0);
  return;
 }

 root.setAttribute("aria-hidden", "false");
 root.classList.remove("hidden");
 document.body.classList.add("platform-dialog-open");
 card.classList.toggle("is-danger", options.variant === "danger");
 card.setAttribute("role", isAlert ? "alertdialog" : "dialog");
 badge.textContent = options.badge || "";
 badge.classList.toggle("hidden", !options.badge);
 title.textContent = options.title || (
  type === "confirm" ? t("dialog_confirm_title")
   : type === "prompt" ? t("dialog_prompt_title")
    : t("dialog_notice_title")
 );
 const messageText = String(options.message ?? "");
 message.textContent = messageText;
 message.classList.toggle("hidden", !messageText);
 if (messageText) card.setAttribute("aria-describedby", "platformDialogMessage");
 else card.removeAttribute("aria-describedby");
 inputWrap.classList.toggle("hidden", !isPrompt);
 input.type = options.inputType === "number" ? "number" : "text";
 input.inputMode = options.inputMode || (options.inputType === "number" ? "decimal" : "text");
 input.value = isPrompt ? String(options.defaultValue ?? "") : "";
 input.placeholder = options.placeholder || "";
 input.setAttribute("aria-label", options.inputLabel || title.textContent);
 cancelButton.textContent = options.cancelLabel || t("btn_cancel");
 confirmButton.textContent = options.confirmLabel || (isAlert ? t("dialog_ok") : t("btn_confirm"));
 cancelButton.classList.toggle("hidden", isAlert);

 const finish = (result) => {
  if (activePlatformDialogRequest !== request) return;
  root.removeEventListener("keydown", request.onKeyDown, true);
  root.removeEventListener("click", request.onBackdropClick);
  root.classList.add("hidden");
  root.setAttribute("aria-hidden", "true");
  document.body.classList.remove("platform-dialog-open");
  activePlatformDialogRequest = null;
  request.resolve(result);
  if (request.previousFocus?.isConnected) request.previousFocus.focus();
  const next = platformDialogQueue.shift();
  if (next) setTimeout(() => openPlatformDialog(next), 0);
 };

 request.onKeyDown = (event) => {
  if (event.key === "Escape") {
   event.preventDefault();
   event.stopPropagation();
   if (dismissOnEscape) finish(isPrompt ? null : false);
   return;
  }
  if (event.key === "Tab") {
   const focusable = (isPrompt ? [input] : [])
    .concat(isAlert ? [] : [cancelButton], [confirmButton])
    .filter((element) => !element.classList.contains("hidden"));
   const index = focusable.indexOf(document.activeElement);
   if (event.shiftKey && index <= 0) {
    event.preventDefault();
    focusable[focusable.length - 1].focus();
   } else if (!event.shiftKey && index === focusable.length - 1) {
    event.preventDefault();
    focusable[0].focus();
   }
   return;
  }
  if (event.key === "Enter" && !event.isComposing && event.target !== root.querySelector("textarea")) {
   event.preventDefault();
   event.stopPropagation();
   finish(isPrompt ? input.value : isAlert ? undefined : true);
  }
 };
 request.onBackdropClick = (event) => {
  if (event.target === root && dismissOnBackdrop) finish(isPrompt ? null : false);
 };
 request.previousFocus = document.activeElement;
 root.addEventListener("keydown", request.onKeyDown, true);
 root.addEventListener("click", request.onBackdropClick);
 cancelButton.onclick = () => finish(isPrompt ? null : false);
 confirmButton.onclick = () => finish(isPrompt ? input.value : isAlert ? undefined : true);

 if (isPrompt) {
  input.focus();
  if (input.type === "text") input.select();
 } else {
  confirmButton.focus();
 }
}

function showPlatformDialog(options = {}) {
 return new Promise((resolve, reject) => {
  const request = {
   options: options && typeof options === "object" ? options : {},
   resolve,
   reject,
   previousFocus: document.activeElement
  };
  if (activePlatformDialogRequest) platformDialogQueue.push(request);
  else openPlatformDialog(request);
 });
}

function dismissPlatformDialogs() {
 const activeRequest = activePlatformDialogRequest;
 activePlatformDialogRequest = null;
 if (activeRequest) {
  const root = document.getElementById("platformDialog");
  if (root) {
   if (activeRequest.onKeyDown) root.removeEventListener("keydown", activeRequest.onKeyDown, true);
   if (activeRequest.onBackdropClick) root.removeEventListener("click", activeRequest.onBackdropClick);
  }
  const type = activeRequest.options?.type;
  activeRequest.resolve(type === "prompt" ? null : type === "confirm" ? false : undefined);
 }
 platformDialogQueue.splice(0).forEach((request) => {
  const type = request.options?.type;
  request.resolve(type === "prompt" ? null : type === "confirm" ? false : undefined);
 });
 const root = document.getElementById("platformDialog");
 if (root) {
  root.classList.add("hidden");
  root.setAttribute("aria-hidden", "true");
  const cancelButton = root.querySelector("#platformDialogCancel");
  const confirmButton = root.querySelector("#platformDialogConfirm");
  if (cancelButton) cancelButton.onclick = null;
  if (confirmButton) confirmButton.onclick = null;
 }
 document.body.classList.remove("platform-dialog-open");
}

window.showPlatformDialog = showPlatformDialog;
window.alert = (message) => showPlatformDialog({
 type: "alert",
 title: t("dialog_notice_title"),
 message: String(message ?? "")
});
window.confirm = (message, options = {}) => {
 const config = options && typeof options === "object" ? options : {};
 return showPlatformDialog({
  ...config,
  type: "confirm",
  title: config.title || t("dialog_confirm_title"),
  message: String(message ?? "")
 });
};
window.prompt = (message, defaultValue = "", options = {}) => {
 const config = options && typeof options === "object" ? options : {};
 return showPlatformDialog({
  ...config,
  type: "prompt",
  title: config.title || t("dialog_prompt_title"),
  message: String(message ?? ""),
  defaultValue
 });
};

function showCenterRoundedAlert(title, message, isWarn = false) {
 const box = document.getElementById("centerRoundedAlert");
 const tag = document.getElementById("centerRoundedStatusTag");
 const titleEl = document.getElementById("centerRoundedTitle");
 const msgEl = document.getElementById("centerRoundedMessage");
 if (!box) {
  const fallbackMessage = [title, message].filter(Boolean).join("\n");
  console.error("Alert container is missing:", fallbackMessage);
  if (typeof window.alert === "function") window.alert(fallbackMessage);
  return;
 }
 document.getElementById("centerRoundedOkButton")?.classList.remove("hidden");
 document.getElementById("centerRoundedContinueButton")?.classList.add("hidden");
 if (tag) {
  tag.textContent = isWarn ? "NOTICE" : "SUCCESS";
  tag.className = `center-rounded-badge ${isWarn ? "is-warn" : "is-ok"}`;
 }
 if (titleEl) titleEl.textContent = title || "";
 if (msgEl) msgEl.textContent = message || "";
 box.classList.remove("hidden");
}

function formatPlatformOperationError(error) {
 const code = String(error?.code || "").replace(/^functions\//, "");
 const message = String(error?.message || "").trim();
 const details = error?.details ?? error?.customData?.details;
 const detailParts = [];
 if (details && typeof details === "object") {
  if (details.stage) detailParts.push(`Stage: ${String(details.stage)}`);
  if (details.causeCode) detailParts.push(`Cause: ${String(details.causeCode)}`);
  if (details.causeMessage) detailParts.push(String(details.causeMessage));
 } else if (typeof details === "string" && details.trim()) {
  detailParts.push(details.trim());
 }
 const parts = [];
 if (code) parts.push(`[${code}]`);
 if (message && message.toLowerCase() !== code.toLowerCase()) parts.push(message);
 detailParts.forEach((part) => {
  if (!parts.includes(part) && !message.includes(part)) parts.push(part);
 });
 const formatted = parts.join("\n");
 if (formatted && formatted !== "[internal]" && formatted !== "[unknown]") return formatted;
 if (code === "internal" || code === "unknown") {
  return `${formatted || `[${code}]`}\nThe server returned no diagnostic details. Verify that the latest Cloud Function is deployed and has Realtime Database, Storage, and Authentication permissions.`;
 }
 return formatted || "Unknown error";
}

function closeCenterRoundedAlert() {
 const box = document.getElementById("centerRoundedAlert");
 if (box) box.classList.add("hidden");
}

function showRegSuccessToast(subText) {
 const toast = document.getElementById("regSuccessToast");
 const subEl = document.getElementById("regSuccessBonusText");
 if (!toast) return;
 if (subEl && subText) subEl.textContent = subText;
 toast.classList.remove("hidden");
 if (regToastHideTimer) clearTimeout(regToastHideTimer);
 regToastHideTimer = setTimeout(() => {
  toast.classList.add("hidden");
 }, 3500);
}

function showIncomingCsToast(sender, preview, timeStr) {
 const toast = document.getElementById("csIncomingToast");
 const senderEl = document.getElementById("csToastSender");
 const previewEl = document.getElementById("csToastPreview");
 const timeEl = document.getElementById("csToastTime");
 if (!toast) return;
 if (senderEl) senderEl.textContent = sender || "Support";
 if (previewEl) previewEl.textContent = preview || "";
 if (timeEl) timeEl.textContent = timeStr || nowTimeStr();
 toast.classList.remove("hidden");
 if (toastHideTimer) clearTimeout(toastHideTimer);
 toastHideTimer = setTimeout(() => {
  toast.classList.add("hidden");
 }, 4500);
 playPlatformSound("message");
 if (document.visibilityState === "hidden" && "Notification" in window && Notification.permission === "granted") {
  try {
   new Notification(sender || "Customer Service", { body: preview || "New reply" });
  } catch (error) {
   console.warn("Browser notification could not be shown:", error);
  }
 }
}

function handleCsToastClick() {
 const toast = document.getElementById("csIncomingToast");
 if (toast) toast.classList.add("hidden");
 if (isAdminLoggedIn) {
  showPage("adminPage");
  switchAdminTab("cs");
 } else {
  showPage("supportPage");
 }
}

function openAuth(mode = "login") {
 switchAuthMode(mode);
 openModal("authModal");
}

function switchAuthMode(mode) {
 if (isAdminPortalHostname()) mode = "login";
 const loginForm = document.getElementById("loginForm");
 const regForm = document.getElementById("registerForm");
 const modeTabs = document.getElementById("authModeTabs");
 const titleEl = document.getElementById("authTitle");
 const loginErr = document.getElementById("loginErr");
 const regErr = document.getElementById("regErr");
 modeTabs?.classList.toggle("hidden", isAdminPortalHostname());
 if (loginErr) loginErr.textContent = "";
 if (regErr) regErr.textContent = "";

 if (mode === "register") {
  loginForm?.classList.add("hidden");
  regForm?.classList.remove("hidden");
  if (titleEl) {
   titleEl.setAttribute("data-i18n", "btn_register");
   titleEl.textContent = t("btn_register");
  }
 } else {
  regForm?.classList.add("hidden");
  loginForm?.classList.remove("hidden");
  if (titleEl) {
   if (isAdminPortalHostname()) {
    titleEl.removeAttribute("data-i18n");
    titleEl.textContent = "Admin & Customer Service";
   } else {
    titleEl.setAttribute("data-i18n", "btn_login");
    titleEl.textContent = t("btn_login");
   }
  }
 }
}

const PUBLIC_CODE_MIGRATION_VERSION = 1;
let publicCodeMigrationPromise = null;

function generateRandomDigits(length) {
 const bytes = new Uint8Array(length);
 window.crypto.getRandomValues(bytes);
 return Array.from(bytes, (value) => String(value % 10)).join("");
}

function isPublicAccountId(value) {
 return /^ID-\d{6}$/.test(String(value || ""));
}

function isPublicInviteCode(value) {
 return /^TP-\d{4,}$/.test(String(value || ""));
}

async function reservePublicCode(namespace, code, authUid, ownerKey) {
 const db = window.TB_FIREBASE_DB;
 if (!db || !authUid || !ownerKey) {
  throw new Error("Firebase Database is unavailable for code reservation.");
 }
 const reservation = { uid: authUid, owner: String(ownerKey) };
 try {
  const result = await db.ref(`tb_public_code_reservations/${namespace}/${code}`).transaction((current) => {
   if (current === null) return reservation;
   return;
  }, null, false);
  const saved = result.snapshot && result.snapshot.val();
  return result.committed || Boolean(saved && saved.uid === reservation.uid && saved.owner === reservation.owner);
 } catch (error) {
  const wrapped = new Error(`Firebase code reservation failed. Check Realtime Database rules. ${error.message || ""}`.trim());
  wrapped.code = error.code;
  throw wrapped;
 }
}

async function reserveUniquePublicCode(namespace, prefix, initialDigits, maxDigits, authUid, ownerKey, usedCodes) {
 for (let digits = initialDigits; digits <= maxDigits; digits++) {
  for (let attempt = 0; attempt < 100; attempt++) {
   const code = `${prefix}${generateRandomDigits(digits)}`;
   if (usedCodes.has(code)) continue;
   if (await reservePublicCode(namespace, code, authUid, ownerKey)) {
    usedCodes.add(code);
    return code;
   }
  }
 }
 throw new Error(`Unable to reserve a unique ${prefix} code. Please try again.`);
}

function addLegacyInviteCode(user, code) {
 const legacyCode = String(code || "").trim();
 if (!legacyCode || legacyCode === user.inviteCode) return;
 user.legacyInviteCodes = Array.isArray(user.legacyInviteCodes) ? user.legacyInviteCodes : [];
 if (!user.legacyInviteCodes.some((item) => String(item).toUpperCase() === legacyCode.toUpperCase())) {
  user.legacyInviteCodes.push(legacyCode);
 }
}

function getUsedPublicCodes(excludeUser) {
 const accountIds = new Set();
 const inviteCodes = new Set();
 for (const user of appState.users) {
  if (user === excludeUser) continue;
  const accountId = String(user.accountId || "").trim().toUpperCase();
  const inviteCode = String(user.inviteCode || "").trim().toUpperCase();
  if (isPublicAccountId(accountId)) accountIds.add(accountId);
  if (isPublicInviteCode(inviteCode)) inviteCodes.add(inviteCode);
 }
 return { accountIds, inviteCodes };
}

async function ensurePublicCodesForUser(user, authUid, usedAccountIds, usedInviteCodes) {
 if (user.publicCodesReserved) {
  if (isPublicAccountId(user.accountId)) usedAccountIds.add(user.accountId);
  if (isPublicInviteCode(user.inviteCode)) usedInviteCodes.add(user.inviteCode);
  return;
 }
 const ownerKey = String(user.id || "");
 if (!ownerKey) throw new Error("Cannot reserve public codes without an internal user ID.");

 const previousAccountId = String(user.accountId || "").trim().toUpperCase();
 const previousInviteCode = String(user.inviteCode || "").trim().toUpperCase();

 if (isPublicAccountId(previousAccountId) && !usedAccountIds.has(previousAccountId) &&
     await reservePublicCode("accountIds", previousAccountId, authUid, ownerKey)) {
  user.accountId = previousAccountId;
  usedAccountIds.add(previousAccountId);
 } else {
  user.accountId = await reserveUniquePublicCode("accountIds", "ID-", 6, 6, authUid, ownerKey, usedAccountIds);
 }

 if (isPublicInviteCode(previousInviteCode) && !usedInviteCodes.has(previousInviteCode) &&
     await reservePublicCode("inviteCodes", previousInviteCode, authUid, ownerKey)) {
  user.inviteCode = previousInviteCode;
  usedInviteCodes.add(previousInviteCode);
 } else {
  addLegacyInviteCode(user, previousInviteCode);
  user.inviteCode = await reserveUniquePublicCode("inviteCodes", "TP-", 4, 12, authUid, ownerKey, usedInviteCodes);
 }
 addLegacyInviteCode(user, previousInviteCode);
 user.publicCodesReserved = true;
}

async function ensurePublicCodeMigration(authUid) {
 if (Number(appState.publicCodeMigrationVersion) >= PUBLIC_CODE_MIGRATION_VERSION) return;
 if (publicCodeMigrationPromise) return publicCodeMigrationPromise;

 publicCodeMigrationPromise = (async () => {
  const user = appState.users.find((item) => item.firebaseUid === authUid);
  if (user) {
   const { accountIds, inviteCodes } = getUsedPublicCodes(user);
   await ensurePublicCodesForUser(user, authUid, accountIds, inviteCodes);
  }
  appState.publicCodeMigrationVersion = PUBLIC_CODE_MIGRATION_VERSION;
 })();

 try {
  await publicCodeMigrationPromise;
 } finally {
  publicCodeMigrationPromise = null;
 }
}

const SIGNIN_ERROR_MESSAGE = "အကောင့်အချက်အလက် မှားနေပါသည်";

function getFirebaseAuthErrorMessage(error, purpose = "general") {
 const code = typeof error?.code === "string" ? error.code : "";
 if (code === "auth/user-deleted") return t("auth_account_deleted");
 if (purpose === "signin") {
  console.error("Firebase sign-in failed:", error?.code || error, error?.message || "");
 }
 if (code === "auth/too-many-requests") {
  return t("auth_too_many_attempts");
 }
 if (purpose === "signin" && [
  "auth/invalid-credential",
  "auth/invalid-login-credentials",
  "auth/user-not-found",
  "auth/wrong-password",
  "auth/invalid-email"
 ].includes(code)) {
  return SIGNIN_ERROR_MESSAGE;
 }
 if (["PERMISSION_DENIED", "permission_denied"].includes(code)) {
  return t("auth_service_unavailable");
 }
 if ([
  "auth/invalid-phone-number",
  "auth/missing-phone-number",
  "auth/invalid-verification-code",
  "auth/code-expired",
  "auth/credential-already-in-use"
 ].includes(code)) {
  return t("auth_invalid_credentials");
 }

 const messages = {
  "auth/email-already-in-use": "An account with this phone number already exists. Please sign in.",
  "auth/operation-not-allowed": t("auth_service_unavailable"),
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/weak-password": "Password must be at least 6 characters.",
  "auth/network-request-failed": t("auth_network_error")
 };
 if (messages[code]) return messages[code];
 if (purpose === "signin") return t("auth_service_unavailable");
 console.error("Firebase authentication failed:", code || "unknown");
 return t("auth_service_unavailable");
}

const INVITE_SIGNUP_BONUS = 18;
const PHONE_LOGIN_EMAIL_DOMAIN = "@phone.tripbooking.invalid";
const STAFF_LOGIN_PHONE = "+959775191427";
const STAFF_LOGIN_EMAIL = "jupiterwhat8@gmail.com";
const ADMIN_PORTAL_HOSTS = new Set([
 "admin.tripbookingapp.com",
 "tripbookingadmin.com",
 "www.tripbookingadmin.com"
]);

function isAdminPortalHostname() {
 const hostname = String(window.location.hostname || "").toLowerCase().replace(/\.$/, "");
 return ADMIN_PORTAL_HOSTS.has(hostname);
}

function configureAdminPortalExperience() {
 if (!isAdminPortalHostname()) return;
 document.body.classList.add("admin-host");
 document.title = "Admin & Customer Service | Trip Booking";
 const headerAuthButton = document.getElementById("headerAuthBtn");
 if (headerAuthButton) {
  headerAuthButton.removeAttribute("data-i18n");
  headerAuthButton.textContent = "Staff sign in";
 }
 const phoneLabel = document.querySelector('label[for="loginPhone"]');
 const phoneInput = document.getElementById("loginPhone");
 const countryCode = document.getElementById("loginCountryCode");
 const rememberRow = document.getElementById("loginRememberRow");
 if (phoneLabel) {
  phoneLabel.removeAttribute("data-i18n");
  phoneLabel.textContent = "Staff email";
 }
 if (phoneInput) {
  phoneInput.type = "email";
  phoneInput.inputMode = "email";
  phoneInput.placeholder = "Staff email address";
  phoneInput.removeAttribute("data-i18n-placeholder");
  phoneInput.value = "";
 }
 countryCode?.classList.add("hidden");
 rememberRow?.classList.add("hidden");
 showPage("adminPage");
 syncAdminVisibility();
}

function getPhoneLoginEmail(phone) {
 const digits = String(phone || "").replace(/\D/g, "");
 return digits ? `phone.${digits}${PHONE_LOGIN_EMAIL_DOMAIN}` : "";
}

function getLoginEmailForPhone(phone) {
 return normalizePhoneForAuth(phone) === STAFF_LOGIN_PHONE
  ? STAFF_LOGIN_EMAIL
  : getPhoneLoginEmail(phone);
}

function isAdminLoginUser(firebaseUser) {
 const email = String(firebaseUser?.email || "").trim().toLowerCase();
 return Boolean(firebaseUser &&
  (firebaseUser.uid === staffAuthUid || isAdminPortalHostname() || email === STAFF_LOGIN_EMAIL));
}

function getPhoneFromLoginEmail(email) {
 const normalizedEmail = String(email || "").trim().toLowerCase();
 const prefix = "phone.";
 if (!normalizedEmail.startsWith(prefix) || !normalizedEmail.endsWith(PHONE_LOGIN_EMAIL_DOMAIN)) return "";
 const digits = normalizedEmail.slice(prefix.length, -PHONE_LOGIN_EMAIL_DOMAIN.length);
 return /^[1-9]\d{7,14}$/.test(digits) ? `+${digits}` : "";
}

function getPublicFirebaseEmail(firebaseUser) {
 const email = String(firebaseUser?.email || "").trim().toLowerCase();
 return email.endsWith(PHONE_LOGIN_EMAIL_DOMAIN) ? "" : email;
}

function creditReferralBonuses(inviter, invitee, inviteeFirebaseUid) {
 const referralUid = String(inviteeFirebaseUid || "").trim();
 if (!inviter || !invitee || !referralUid || inviter === invitee || inviter.id === invitee.id ||
     String(inviter.firebaseUid || "") === referralUid) {
  throw new Error("A valid inviter and new account are required for referral credit.");
 }

 inviter.referralRewards = Array.isArray(inviter.referralRewards) ? inviter.referralRewards : [];
 const inviterAlreadyCredited = inviter.referralRewards.some((reward) =>
  String(reward.inviteeFirebaseUid || "") === referralUid
 );
 const inviteeAlreadyCredited = invitee.referralBonusApplied === true;
 if (inviterAlreadyCredited && inviteeAlreadyCredited) return false;

 if (!inviterAlreadyCredited) {
  const balance = Number(inviter.balance);
  inviter.balance = Number(((Number.isFinite(balance) ? balance : 0) + INVITE_SIGNUP_BONUS).toFixed(2));
  inviter.referralRewards.unshift({
   inviteeFirebaseUid: referralUid,
   amount: INVITE_SIGNUP_BONUS,
   createdAt: Date.now()
  });
  inviter.history = Array.isArray(inviter.history) ? inviter.history : [];
  inviter.history.unshift({ ts: nowTimeStr(), text: "Referral bonus received: $18.00." });
 }

 if (!inviteeAlreadyCredited) {
  const balance = Number(invitee.balance);
  invitee.balance = Number(((Number.isFinite(balance) ? balance : 0) + INVITE_SIGNUP_BONUS).toFixed(2));
  invitee.referralBonusApplied = true;
  invitee.history = Array.isArray(invitee.history) ? invitee.history : [];
  invitee.history.unshift({ ts: nowTimeStr(), text: "Referral signup bonus: $18.00." });
 }

 invitee.referredBy = inviter.inviteCode || invitee.referredBy || "";
 return true;
}

function getOrCreateFirebaseUserProfile(firebaseUser) {
 const email = getPublicFirebaseEmail(firebaseUser);
 let user = appState.users.find((item) =>
  item.firebaseUid === firebaseUser.uid ||
  (email && String(item.email || "").trim().toLowerCase() === email)
 );

 if (!user) {
  const authCreatedAt = Date.parse(firebaseUser.metadata?.creationTime || "");
  user = {
   id: "USR-" + String(firebaseUser.uid || Date.now().toString(36)).toUpperCase(),
   name: (firebaseUser.displayName || email.split("@")[0] || "Traveler").trim(),
   phone: normalizePhoneForAuth(firebaseUser.phoneNumber),
   phoneRegion: "",
   phoneCountryCode: "",
   email,
   firebaseUid: firebaseUser.uid,
   createdAt: Number.isFinite(authCreatedAt) ? authCreatedAt : null,
   accountId: "",
   inviteCode: "",
   referredBy: "",
   balance: 0,
   negativeAmount: 0,
   profitBox: 0,
   cycleProfit: 0,
   bookingProfitTotal: 0,
   completedOrders: 0,
   isPlacingOrder: false,
   suspended: false,
   suspendReason: "",
   banned: false,
   online: false,
   avatarDataUrl: "",
   boundBank: null,
   catchRules: [],
   history: [{ ts: nowTimeStr(), text: "Account connected with Firebase Authentication" }]
  };
  appState.users.push(user);
 }

 user.firebaseUid = firebaseUser.uid;
 const authCreatedAt = Date.parse(firebaseUser.metadata?.creationTime || "");
 if (!user.createdAt && Number.isFinite(authCreatedAt)) user.createdAt = authCreatedAt;
 if (email) user.email = email;
 if (!Number.isFinite(Number(user.demoRewardCredits))) user.demoRewardCredits = 0;
 if (!Number.isFinite(Number(user.demoMarketPoints))) user.demoMarketPoints = 1000;
 user.demoMarketBets = Array.isArray(user.demoMarketBets) ? user.demoMarketBets : [];
 removePlaintextPasswordsFromUsers([user]);
 return user;
}

async function setFirebaseUserSession(
 firebaseUser,
 recordLogin,
 requirePhoneProfile = false,
 expectedPhone = "",
 allowMappedStaffEmailPhone = false
) {
 const previousSessionUser = getActiveUser();
 if (previousSessionUser?.firebaseUid && previousSessionUser.firebaseUid !== firebaseUser.uid) {
  previousSessionUser.online = false;
  previousSessionUser.lastOfflineAt = Date.now();
  saveState();
 }
 isAdminLoggedIn = false;
 const token = await firebaseUser.getIdTokenResult(true);
 const staffClaim = token.claims.staff === true;
 staffAuthUid = staffClaim ? firebaseUser.uid : "";
 if (typeof window.TB_PREPARE_SCOPED_USER === "function") {
  await window.TB_PREPARE_SCOPED_USER(firebaseUser);
 }
 if (requirePhoneProfile) {
  const linkedProfile = (appState.users || []).find((item) => item.firebaseUid === firebaseUser.uid);
  const requestedPhone = normalizePhoneForAuth(expectedPhone);
  const expectedCountryDial = requestedPhone.startsWith("+95") ? "95" : "";
  const authPhone = normalizePhoneForAuth(firebaseUser.phoneNumber, expectedCountryDial);
  const profilePhone = normalizePhoneForAuth(linkedProfile?.phone, expectedCountryDial);
  const normalizedEmail = String(firebaseUser.email || "").trim().toLowerCase();
  const mappedStaffEmail = allowMappedStaffEmailPhone && normalizedEmail === STAFF_LOGIN_EMAIL;
  const phoneAliasMatches = normalizedEmail === getPhoneLoginEmail(requestedPhone);
  const phoneMatches = profilePhone === requestedPhone &&
   (mappedStaffEmail || (authPhone
    ? authPhone === requestedPhone
    : phoneAliasMatches));
  if (!linkedProfile || !profilePhone || !requestedPhone || !phoneMatches) {
      window.TB_DISCONNECT_SCOPED_USER?.();
      const error = new Error("The authenticated phone is not linked to this profile.");
      error.code = "auth/phone-profile-mismatch";
      throw error;
  }
 }
 const user = getOrCreateFirebaseUserProfile(firebaseUser);
 if (Number(user.completedOrders) === 0 && !user.pendingLuckyOrder && hasStaleBookingCycleData(user)) {
  resetUserBookingCycleData(user, true);
 }
 const clientDetails = getAccountClientDetails();
 user.clientType = clientDetails.clientType;
 user.clientDevice = clientDetails.clientDevice;
 if (recordLogin) removeLocalStorageItem(PENDING_OPERATING_CONTRACT_KEY);
 const profilePhone = user.phone || expectedPhone || firebaseUser.phoneNumber || "";
 if (!user.phone && profilePhone) {
  user.phone = normalizePhoneForAuth(profilePhone) || String(profilePhone).trim();
 }
 const phoneRegionDetails = getPhoneRegionDetails(profilePhone, user.phoneRegion);
 if (!window.TB_PHONE_COUNTRIES?.[user.phoneRegion]) {
  user.phoneRegion = phoneRegionDetails.region;
 }
 if (!/^\+\d+$/.test(String(user.phoneCountryCode || ""))) {
  user.phoneCountryCode = phoneRegionDetails.callingCode;
 }
 if (user.banned && !staffClaim) {
  isAdminLoggedIn = false;
  user.online = false;
  user.lastOfflineAt = Date.now();
  currentSessionUserId = user.id;
  writeLocalStorageItem(STORAGE_KEYS.session, user.id);
  appState.messages[user.id] = Array.isArray(appState.messages[user.id]) ? appState.messages[user.id] : [];
  saveState();
  if (recordLogin) {
   notifyPlatformEvent({
    id: `account-login:${firebaseUser.uid}:${Date.now()}`,
    title: "Account login",
    message: "Your account was signed in.",
    sound: "login"
   });
  }
  if (typeof window.TB_CONNECT_SCOPED_USER === "function") {
   window.TB_CONNECT_SCOPED_USER(firebaseUser);
  }
  syncAdminVisibility();
  syncAllUI();
  showPage("supportPage");
  return user;
 }

 await ensurePublicCodeMigration(firebaseUser.uid);
 const { accountIds, inviteCodes } = getUsedPublicCodes(user);
 await ensurePublicCodesForUser(user, firebaseUser.uid, accountIds, inviteCodes);
 user.online = true;
 user.lastSeenAt = Date.now();
 user.history = Array.isArray(user.history) ? user.history : [];
 if (recordLogin) user.history.unshift({ ts: nowTimeStr(), text: "Logged in" });
 currentSessionUserId = user.id;
 writeLocalStorageItem(STORAGE_KEYS.session, user.id);
 if (!appState.messages[user.id]) {
  appState.messages[user.id] = [{
   sender: "admin",
   text: `Welcome ${user.name}! How can our support team assist you today?`,
   time: nowTimeStr()
  }];
 }
 saveState();
 if (recordLogin) {
  notifyPlatformEvent({
   id: `account-login:${firebaseUser.uid}:${Date.now()}`,
   title: "Account login",
   message: "Your account was signed in.",
   sound: "login"
  });
 }
 if (typeof window.TB_CONNECT_SCOPED_USER === "function") {
  window.TB_CONNECT_SCOPED_USER(firebaseUser);
 }
 if (!staffClaim) startAccountLocationTracking(user);
 isAdminLoggedIn = staffClaim;
 syncAdminVisibility();
 syncAllUI();
 return user;
}

async function registerUser() {
 if (isAdminPortalHostname()) return;
 const errEl = document.getElementById("regErr");
 const auth = window.TB_FIREBASE_AUTH;
 if (!auth) {
  if (errEl) errEl.textContent = t("auth_service_unavailable");
  return;
 }
 const submitButton = document.getElementById("registerSubmitBtn");
 if (submitButton && submitButton.disabled) return;
 if (errEl) errEl.textContent = "";
 const name = (document.getElementById("regName")?.value || "").trim();
 const region = document.getElementById("regCountryCode")?.value || "";
 const phoneInput = document.getElementById("regPhone")?.value || "";
 const phone = normalizePhoneForCountry(region, phoneInput);
 const password = document.getElementById("regPassword")?.value || "";
 const acceptedTerms = document.getElementById("regTerms")?.checked === true;
 const contractConsent = getPendingOperatingContractConsent();
 let inviteCode = (document.getElementById("regInvite")?.value || "").trim();
 try {
  if (!inviteCode) inviteCode = (sessionStorage.getItem("tb_pending_ref_code") || "").trim();
 } catch (error) {
  console.warn("Pending referral code could not be read:", error);
 }
 const invalidFields = [];
 if (!name) invalidFields.push("regNameField");
 if (!phone) invalidFields.push("regPhoneField");
 if (password.length < 6) invalidFields.push("regPasswordField");
 if (!acceptedTerms) invalidFields.push("regTermsField");
 if (!contractConsent) invalidFields.push("regTermsField");
 invalidFields.forEach(shakeAuthField);
 if (invalidFields.length) {
  if (errEl) {
   errEl.textContent = !acceptedTerms
    ? t("auth_terms_required")
    : !contractConsent
     ? t("operating_contract_required")
     : t("auth_invalid_credentials");
  }
  document.querySelector(`#${invalidFields[0]} input, #${invalidFields[0]} select`)?.focus();
  return;
 }
 if (normalizePhoneForAuth(phone) === STAFF_LOGIN_PHONE) {
  shakeAuthField("regPhoneField");
  if (errEl) errEl.textContent = "An account with this phone number already exists. Please sign in.";
  document.getElementById("regPhone")?.focus();
  return;
 }
 if (submitButton) submitButton.disabled = true;
 firebaseRegistrationInProgress = true;
 let credential = null;
 try {
  if (window.TB_FIREBASE_AUTH_PERSISTENCE_READY) await window.TB_FIREBASE_AUTH_PERSISTENCE_READY;
  credential = await auth.createUserWithEmailAndPassword(getPhoneLoginEmail(phone), password);
  if (window.TB_PLATFORM_STATE_READY) await window.TB_PLATFORM_STATE_READY;
  const phoneRegionDetails = getPhoneRegionDetails(phone, region);
  const user = {
   id: "USR-" + String(credential.user.uid).toUpperCase(),
   name,
   phone,
   phoneRegion: phoneRegionDetails.region,
   phoneCountryCode: phoneRegionDetails.callingCode,
   email: "",
   firebaseUid: credential.user.uid,
   createdAt: Date.parse(credential.user.metadata?.creationTime || "") || Date.now(),
   accountId: "",
   inviteCode: "",
   referredBy: inviteCode.toUpperCase(),
   balance: 0,
   negativeAmount: 0,
   profitBox: 0,
   cycleProfit: 0,
   bookingProfitTotal: 0,
   completedOrders: 0,
   isPlacingOrder: false,
   suspended: false,
   suspendReason: "",
   banned: false,
   online: true,
   avatarDataUrl: "",
   boundBank: null,
   operatingContractAcceptedAt: contractConsent.acceptedAt,
   operatingContractVersion: contractConsent.version,
   catchRules: [],
   demoRewardCredits: 0,
   demoMarketPoints: 1000,
   demoMarketBets: [],
   history: [{ ts: nowTimeStr(), text: "Account registered" }]
  };
  appState.users.push(user);
  if (saveState()) removeLocalStorageItem(PENDING_OPERATING_CONTRACT_KEY);
  await setFirebaseUserSession(credential.user, false, true, phone);
  notifyPlatformEvent({
   id: `account-registration:${credential.user.uid}`,
   title: "Account registration",
   message: "Your account was registered successfully.",
   sound: "register"
  });
  closeModal("authModal");
  showPage("profilePage");
  showRegSuccessToast(inviteCode ? t("reg_referral_pending") : t("reg_success_sub"));
  playPlatformSound("register");
 } catch (error) {
  let registrationRecoveryFailed = false;
  if (credential?.user && auth.currentUser?.uid === credential.user.uid) {
   resetUserSessionOverlays();
   currentSessionUserId = null;
   isAdminLoggedIn = false;
   staffAuthUid = "";
   removeLocalStorageItem(STORAGE_KEYS.session);
   window.TB_DISCONNECT_SCOPED_USER?.();
   try {
    await auth.signOut();
   } catch (signOutError) {
    registrationRecoveryFailed = true;
    console.error("Could not clear the incomplete registration session:", signOutError?.code || "unknown");
   }
   syncAllUI();
  }
  if (errEl) {
   errEl.textContent = credential?.user
    ? registrationRecoveryFailed
     ? t("reg_session_recovery_failed")
     : t("reg_session_finish_failed")
    : getFirebaseAuthErrorMessage(error);
  }
 } finally {
  firebaseRegistrationInProgress = false;
  if (submitButton) submitButton.disabled = false;
 }
}

function normalizePhoneNumerals(value) {
 return String(value || "").replace(/[\u1040-\u1049\u0660-\u0669\u06F0-\u06F9]/g, (digit) => {
  const code = digit.charCodeAt(0);
  const base = code >= 0x1040 && code <= 0x1049 ? 0x1040
   : code >= 0x0660 && code <= 0x0669 ? 0x0660
    : 0x06f0;
  return String(code - base);
 });
}

function getPhoneRegionsForLanguages() {
 const metadata = window.TB_PHONE_COUNTRIES || {};
 const seen = new Set();
 return (window.TB_LANGUAGES || []).filter((language) => {
  const region = language.region;
  if (!region || region === "INT" || !metadata[region] || seen.has(region)) return false;
  seen.add(region);
  return true;
 });
}

function refreshPhoneCountrySelectors() {
 const selectors = [
  document.getElementById("loginCountryCode"),
  document.getElementById("regCountryCode")
 ].filter(Boolean);
 if (!selectors.length) return;
 const countries = getPhoneRegionsForLanguages();
 const languageRegion = (window.TB_LANGUAGES || [])
  .find((language) => language.code === getCurrentLang())?.region;

 selectors.forEach((select) => {
  const previousRegion = select.value;
  const preserveSelection = select.dataset.userSelected === "true" &&
   countries.some((country) => country.region === previousRegion);
  const options = document.createDocumentFragment();
  countries.forEach((country) => {
   const metadata = window.TB_PHONE_COUNTRIES[country.region];
   const option = document.createElement("option");
   option.value = country.region;
   option.textContent = `${country.flag || "🌐"} +${metadata.dial} · ${country.region}`;
   options.appendChild(option);
  });
  select.replaceChildren(options);
  select.value = preserveSelection
   ? previousRegion
   : countries.some((country) => country.region === languageRegion)
    ? languageRegion
    : "MM";
 });
}

function initializePhoneCountrySelectors() {
 document.querySelectorAll("#loginCountryCode, #regCountryCode").forEach((select) => {
  if (!select.dataset.userSelected) select.dataset.userSelected = "false";
 });
 refreshPhoneCountrySelectors();
}

function normalizePhoneForCountry(region, value) {
 const metadata = window.TB_PHONE_COUNTRIES?.[region];
 const text = normalizePhoneNumerals(String(value || "").trim());
 if (!metadata || !text || !/^\+?[\d\s().-]+$/.test(text)) return "";

 let digits = text.replace(/\D/g, "");
 const hasInternationalPrefix = text.startsWith("+") || digits.startsWith("00");
 if (digits.startsWith("00")) digits = digits.slice(2);
 if (hasInternationalPrefix) {
  const countries = Object.values(window.TB_PHONE_COUNTRIES || {})
   .filter((country) => country.dial && digits.startsWith(country.dial))
   .sort((left, right) => String(right.dial).length - String(left.dial).length);
  for (const country of countries) {
   let nationalDigits = digits.slice(country.dial.length);
   if (country.prefix &&
       nationalDigits.startsWith(country.prefix) &&
       country.lengths.includes(nationalDigits.length - country.prefix.length)) {
    nationalDigits = nationalDigits.slice(country.prefix.length);
   }
   if (country.lengths.includes(nationalDigits.length)) {
    return `+${country.dial}${nationalDigits}`;
   }
  }
  return /^[1-9]\d{7,14}$/.test(digits) ? `+${digits}` : "";
 } else if (digits.startsWith(metadata.dial) &&
            !metadata.lengths.includes(digits.length) &&
            metadata.lengths.includes(digits.length - metadata.dial.length)) {
  digits = digits.slice(metadata.dial.length);
 }

 if (metadata.prefix &&
     digits.startsWith(metadata.prefix) &&
     metadata.lengths.includes(digits.length - metadata.prefix.length)) {
  digits = digits.slice(metadata.prefix.length);
 }

 const internationalDigits = `${metadata.dial}${digits}`;
 if (!metadata.lengths.includes(digits.length) || internationalDigits.length < 8 ||
     internationalDigits.length > 15) return "";
 return `+${internationalDigits}`;
}

function normalizePhoneForAuth(value, defaultCountryDial = "") {
 const text = normalizePhoneNumerals(String(value || "").trim());
 if (!text || !/^\+?[\d\s().-]+$/.test(text)) return "";
 let digits = text.replace(/\D/g, "");
 if (text.startsWith("00")) digits = digits.slice(2);
 else if (!text.startsWith("+") && digits.startsWith("0")) digits = `95${digits.slice(1)}`;
 else if (!text.startsWith("+") && defaultCountryDial && !digits.startsWith(defaultCountryDial)) {
  digits = `${defaultCountryDial}${digits}`;
 }
 if (digits.startsWith("95") && digits.charAt(2) === "0") {
  digits = `95${digits.slice(3)}`;
 }
 return /^[1-9]\d{7,14}$/.test(digits) ? `+${digits}` : "";
}

function getPhoneRegionDetails(phone, preferredRegion = "") {
 const countries = window.TB_PHONE_COUNTRIES || {};
 const preferredCode = String(preferredRegion || "").trim().toUpperCase();
 const preferredCountry = countries[preferredCode];
 const normalizedPhone = normalizePhoneForAuth(phone, preferredCountry?.dial || "");
 if (!normalizedPhone) return { region: "", callingCode: "" };

 const digits = normalizedPhone.slice(1);
 const matches = Object.entries(countries).filter(([, country]) => {
  const dial = String(country.dial || "");
  const nationalDigits = digits.slice(dial.length);
  return dial && digits.startsWith(dial) &&
   Array.isArray(country.lengths) && country.lengths.includes(nationalDigits.length);
 });
 const preferredMatch = matches.find(([region]) => region === preferredCode);
 const longestDialLength = Math.max(0, ...matches.map(([, country]) => String(country.dial).length));
 const bestMatches = matches.filter(([, country]) => String(country.dial).length === longestDialLength);
 const matchedCountry = preferredMatch || bestMatches[0];
 if (!matchedCountry) return { region: "", callingCode: "" };

 return {
  region: preferredMatch ? preferredCode : bestMatches.length === 1 ? bestMatches[0][0] : "",
  callingCode: `+${matchedCountry[1].dial}`
 };
}

function shakeAuthField(fieldId) {
 const field = document.getElementById(fieldId);
 if (!field) return;
 field.setAttribute("aria-invalid", "true");
 field.classList.remove("auth-invalid");
 void field.offsetWidth;
 field.classList.add("auth-invalid");
}

function clearAuthFieldError(fieldId) {
 const field = document.getElementById(fieldId);
 field?.classList.remove("auth-invalid");
 field?.setAttribute("aria-invalid", "false");
 const formError = field?.closest("form")?.querySelector(".error-text");
 if (formError) formError.textContent = "";
}

function handlePhoneCountryChange(formType) {
 const fieldId = formType === "register" ? "regPhoneField" : "loginPhoneField";
 const selectId = formType === "register" ? "regCountryCode" : "loginCountryCode";
 const select = document.getElementById(selectId);
 if (select) select.dataset.userSelected = "true";
 clearAuthFieldError(fieldId);
 const error = document.getElementById(formType === "register" ? "regErr" : "loginErr");
 if (error) error.textContent = "";
}

async function completeFirebaseLogin(
 firebaseUser,
 phoneAuthenticated = false,
 expectedPhone = "",
 allowMappedStaffEmailPhone = false
) {
 await setFirebaseUserSession(
  firebaseUser,
  true,
  phoneAuthenticated,
  expectedPhone,
  allowMappedStaffEmailPhone
 );
 closeModal("authModal");
 if (isAdminLoggedIn) {
  focusAdminUsersTable();
 }
 playPlatformSound("login");
}

function focusAdminUsersTable() {
 closeModal("authModal");
 showPage("adminPage");
 syncAdminVisibility();
 renderAdminAll();
 switchAdminTab("users");
 startAutoFxPolling();
}

function updateRememberedLoginPhone(normalizedPhone = "", clearWhenUnchecked = false) {
 if (isAdminPortalHostname()) return;
 const checkbox = document.getElementById("loginRemember");
 if (!checkbox) return;
 if (!checkbox.checked && !clearWhenUnchecked) return;
 try {
  if (!checkbox.checked) {
   removeLocalStorageItem(STORAGE_KEYS.loginPhone);
   return;
  }
  const phone = normalizedPhone || normalizePhoneForCountry(
   document.getElementById("loginCountryCode")?.value || "",
   document.getElementById("loginPhone")?.value || ""
  );
  if (phone) writeLocalStorageItem(STORAGE_KEYS.loginPhone, phone);
  else removeLocalStorageItem(STORAGE_KEYS.loginPhone);
 } catch (error) {
  console.warn("Could not update the remembered login phone:", error);
 }
}

function initializeRememberedLoginPhone() {
 if (isAdminPortalHostname()) return;
 try {
  const phone = readLocalStorageItem(STORAGE_KEYS.loginPhone) || "";
  const phoneInput = document.getElementById("loginPhone");
  const checkbox = document.getElementById("loginRemember");
  if (phone && phoneInput && checkbox) {
   phoneInput.value = phone;
   checkbox.checked = true;
  }
 } catch (error) {
  console.warn("Could not restore the remembered login phone:", error);
 }
}

async function waitForScopedUserOfflineSync() {
 const offlineSync = window.TB_MARK_SCOPED_USER_OFFLINE?.();
 if (!offlineSync || typeof offlineSync.then !== "function") return;
 let timeoutId;
 try {
  await Promise.race([
   offlineSync,
   new Promise((resolve) => { timeoutId = setTimeout(resolve, 1000); })
  ]);
 } finally {
  if (timeoutId) clearTimeout(timeoutId);
 }
}

async function loginUser() {
 const adminPortal = isAdminPortalHostname();
 const region = document.getElementById("loginCountryCode")?.value || "";
 const phoneInput = document.getElementById("loginPhone")?.value || "";
 const phone = adminPortal ? "" : normalizePhoneForCountry(region, phoneInput);
 const adminEmail = adminPortal ? String(phoneInput || "").trim().toLowerCase() : "";
 const passInput = document.getElementById("loginPassword")?.value || "";
 const errEl = document.getElementById("loginErr");
 if (errEl) errEl.textContent = "";
 const invalidFields = [];
 const validAdminEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminEmail);
 if (adminPortal ? !validAdminEmail : !phone) invalidFields.push("loginPhoneField");
 if (!passInput) invalidFields.push("loginPasswordField");
 invalidFields.forEach(shakeAuthField);
 if (invalidFields.length) {
  if (errEl) errEl.textContent = SIGNIN_ERROR_MESSAGE;
  document.querySelector(`#${invalidFields[0]} input, #${invalidFields[0]} select`)?.focus();
  return;
 }

 const auth = window.TB_FIREBASE_AUTH;
 if (!auth) {
  if (errEl) errEl.textContent = t("auth_service_unavailable");
  return;
 }
 const mappedStaffEmail = !adminPortal && normalizePhoneForAuth(phone) === STAFF_LOGIN_PHONE;
 let staffAccountLogin = adminPortal || mappedStaffEmail;
 const submitButton = document.getElementById("loginSubmitBtn");
 if (submitButton?.disabled) return;
 if (submitButton) submitButton.disabled = true;
 phoneLoginInProgress = true;
 let credential = null;
 let previousSessionState = null;
 try {
  if (window.TB_FIREBASE_AUTH_PERSISTENCE_READY) await window.TB_FIREBASE_AUTH_PERSISTENCE_READY;
  const activeUser = getActiveUser();
  const activeAuthUser = auth.currentUser;
  if (activeUser?.firebaseUid && activeAuthUser?.uid === activeUser.firebaseUid) {
   const targetEmail = adminPortal ? adminEmail : getLoginEmailForPhone(phone);
   const targetProfile = !adminPortal && (appState.users || []).find((user) =>
    normalizePhoneForAuth(user.phone) === phone
   );
   const sameAccount = String(activeAuthUser.email || "").trim().toLowerCase() === targetEmail ||
    targetProfile?.firebaseUid === activeUser.firebaseUid;
   if (!sameAccount) {
    previousSessionState = {
     userId: activeUser.id,
     firebaseUid: activeUser.firebaseUid,
     online: activeUser.online,
     hadLastOfflineAt: Object.prototype.hasOwnProperty.call(activeUser, "lastOfflineAt"),
     lastOfflineAt: activeUser.lastOfflineAt
    };
    activeUser.online = false;
    activeUser.lastOfflineAt = Date.now();
    saveState();
    try {
     await waitForScopedUserOfflineSync();
    } catch (error) {
     console.warn("Could not sync the previous account's offline status:", error?.code || error);
    }
   }
  }
  credential = await auth.signInWithEmailAndPassword(
   adminPortal ? adminEmail : getLoginEmailForPhone(phone),
   passInput
  );
  const tokenResult = await credential.user.getIdTokenResult(true);
  const staffClaim = tokenResult.claims.staff === true;
  staffAuthUid = staffClaim ? credential.user.uid : "";
  staffAccountLogin = staffClaim || adminPortal || mappedStaffEmail;
  if (mappedStaffEmail && !staffClaim) {
   adminAuthFlowActive = true;
   showAdminSecondFactor(credential.user);
   updateRememberedLoginPhone(phone, true);
   return;
  }
  if (adminPortal && !staffClaim) {
   adminAuthFlowActive = true;
   showAdminSecondFactor(credential.user);
   return;
  }
  if (staffClaim) {
   adminAuthFlowActive = true;
   if (window.TB_PLATFORM_STATE_READY) await window.TB_PLATFORM_STATE_READY;
   await completeFirebaseLogin(credential.user, mappedStaffEmail, phone, mappedStaffEmail);
   if (mappedStaffEmail) updateRememberedLoginPhone(phone, true);
   adminAuthFlowActive = false;
   return;
  }
  if (window.TB_PLATFORM_STATE_READY) await window.TB_PLATFORM_STATE_READY;
  await completeFirebaseLogin(credential.user, true, phone, mappedStaffEmail);
  updateRememberedLoginPhone(phone, true);
 } catch (error) {
  if (previousSessionState && auth.currentUser?.uid === previousSessionState.firebaseUid) {
   const previousUser = (appState.users || []).find((user) => user.id === previousSessionState.userId);
   if (previousUser?.firebaseUid === previousSessionState.firebaseUid) {
    previousUser.online = previousSessionState.online;
    if (previousSessionState.hadLastOfflineAt) {
     previousUser.lastOfflineAt = previousSessionState.lastOfflineAt;
    } else {
     delete previousUser.lastOfflineAt;
    }
    saveState();
    window.TB_CONNECT_SCOPED_USER?.(auth.currentUser);
    syncAllUI();
   }
  }
  if (staffAccountLogin) adminAuthFlowActive = false;
  if (staffAccountLogin && handleAdminPermissionDenied(error)) return;
  if (credential?.user && error?.code === "auth/phone-profile-mismatch") {
   isAdminLoggedIn = false;
   currentSessionUserId = null;
   removeLocalStorageItem(STORAGE_KEYS.session);
   window.TB_DISCONNECT_SCOPED_USER?.();
   syncAdminVisibility();
   if (credential?.user && auth.currentUser?.uid === credential.user.uid) {
    try {
     await auth.signOut();
    } catch (signOutError) {
     console.error("Could not end an unlinked phone session:", signOutError?.code || "unknown");
    }
   }
  }
  if (errEl) errEl.textContent = getFirebaseAuthErrorMessage(error, "signin");
 } finally {
  phoneLoginInProgress = false;
  if (submitButton) submitButton.disabled = false;
 }
}

async function logoutUser() {
 const u = getActiveUser();
 const auth = window.TB_FIREBASE_AUTH;
 stopAccountLocationTracking();
 if (u) {
  u.online = false;
  u.lastOfflineAt = Date.now();
  saveState();
  try {
   await waitForScopedUserOfflineSync();
  } catch (error) {
   console.warn("Could not sync account offline status:", error?.code || error);
  }
 }
 if (auth && auth.currentUser) {
  try {
   await auth.signOut();
  } catch (error) {
   console.error("Firebase sign-out failed:", error);
   showCenterRoundedAlert("Sign out failed. Please try again.");
   return;
  }
 }
 resetUserSessionOverlays();
 currentSessionUserId = null;
 isAdminLoggedIn = false;
 staffAuthUid = "";
 pendingAdminAuthUser = null;
 adminAuthFlowActive = false;
 removeLocalStorageItem(STORAGE_KEYS.session);
 saveState();
 syncAllUI();
 if (isAdminPortalHostname()) {
  showPage("adminPage");
  openAuth("login");
 }
}

function resetUserSessionOverlays() {
 userSessionGeneration += 1;
 if (bookingSuccessTimer !== null) clearTimeout(bookingSuccessTimer);
 bookingSuccessTimer = null;
 Object.keys(bookingModalCloseTimers).forEach((id) => {
  clearTimeout(bookingModalCloseTimers[id]);
  delete bookingModalCloseTimers[id];
 });
 if (toastHideTimer !== null) clearTimeout(toastHideTimer);
 if (regToastHideTimer !== null) clearTimeout(regToastHideTimer);
 if (platformToastTimer !== null) clearTimeout(platformToastTimer);
 toastHideTimer = null;
 regToastHideTimer = null;
 platformToastTimer = null;
 pendingOrderDraft = null;
 selectedPromoBookingOffer = null;
 bookingSubmissionInProgress = false;
 resetBookingReviewSelection();
 dismissPlatformDialogs();
 closeChatImageLightbox();
 const eventToast = document.getElementById("appEventToast");
 if (eventToast) {
  eventToast.classList.add("hidden");
  eventToast.querySelector("strong")?.replaceChildren();
  eventToast.querySelector("span")?.replaceChildren();
  eventToast.onclick = null;
 }
 document.querySelectorAll(
  ".modal-backdrop, .center-rounded-alert, .platform-dialog-backdrop, .chat-image-lightbox, .chat-image-context-menu, #regSuccessToast, #csIncomingToast, #platformToast, #appEventToast"
 ).forEach((element) => {
  element.classList.add("hidden");
  element.classList.remove("is-closing");
 });
 document.body.classList.remove("chat-image-viewer-open", "platform-dialog-open");
 const processing = document.getElementById("bookingProcessingState");
 if (processing) {
  processing.style.display = "none";
  processing.textContent = "";
 }
 const error = document.getElementById("centerOrderErr");
 if (error) error.textContent = "";
}

function getTierProfitForBalance(bal, orderNum = 1, alreadyEarned = 0) {
 const tiers = Array.isArray(appState.profitTiers) ? appState.profitTiers.slice() : [];
 tiers.sort((a, b) => Number(a.principal) - Number(b.principal));
 let selected = tiers[0] || { principal: 100, profit30: 25 };
 for (const item of tiers) {
  if (Number(bal) >= Number(item.principal)) {
   selected = item;
  }
 }
 const total30 = Number(selected.profit30 || 0);
 const step = Math.max(1, Math.min(30, Number(orderNum) || 1));
 const earnedSoFar = Number(alreadyEarned) || 0;
 const remainingTarget = Number(Math.max(0, total30 - earnedSoFar).toFixed(2));

 if (step >= 30) {
  return { tier: selected, perOrder: remainingTarget, total30 };
 }

 const ordersLeft = 31 - step;
 const avgLeft = remainingTarget / ordersLeft;
 const jitterFactor = 0.25 + (((step * 37 + Math.round((Number(bal) || 0) * 13)) % 150) / 100);
 let amount = Number((avgLeft * jitterFactor).toFixed(2));
 const maxSafe = Number(Math.max(0.01, remainingTarget - 0.01 * (ordersLeft - 1)).toFixed(2));
 amount = Math.max(0.01, Math.min(amount, maxSafe));

 return { tier: selected, perOrder: amount, total30 };
}
const STAR_COMMENT_BANK = {
  1: [
    "Room was not ready at check-in and AC needed attention.",
    "Noisy corridor at night and slow front desk response.",
    "Bathroom fixtures had wear and lighting felt dim.",
    "Check-in took longer than expected with limited room options."
  ],
  2: [
    "Basic room setup, though housekeeping missed a few details.",
    "Location works for transit, but breakfast variety was limited.",
    "Wi-Fi dropped intermittently and elevator wait times were long.",
    "Fair price for a quick stop, but maintenance needs work."
  ],
  3: [
    "Comfortable bed and clean linens; solid stay with minor room details.",
    "Convenient central spot with friendly reception, busy at peak hours.",
    "Decent breakfast and calm room once settled in.",
    "Good value stay overall with a few small touches to improve."
  ],
  4: [
    "Spacious room, helpful staff, and smooth check-in experience.",
    "Clean modern interior with great dining nearby and quiet nights.",
    "Strong service quality and relaxing pool area after city travel.",
    "Very pleasant stay with prompt room support whenever needed."
  ],
  5: [
    "Outstanding suite, attentive hospitality, and effortless check-in.",
    "Spotless room, scenic view, and top-tier service throughout the stay.",
    "Memorable luxury stay with calm ambiance and fast assistance.",
    "Everything exceeded expectations from arrival to checkout."
  ]
};

const bookingCycle = window.bookingCycle || {
  orderCount: 0,
  maxOrders: 30,
  isLocked: false,
  usedProfits: [],
  selectedStar: 5,
  selectedComment: STAR_COMMENT_BANK[5][0],
  currentOrder: null
};
window.bookingCycle = bookingCycle;

function pickUniqueProfit(orderNum) {
  let val = Number((24.5 + ((orderNum * 11) % 27) + (((orderNum * 17) % 89) + 10) / 100).toFixed(2));
  while (bookingCycle.usedProfits.includes(val)) {
    val = Number((val + 0.43).toFixed(2));
  }
  bookingCycle.usedProfits.push(val);
  return val;
}

function getBookingLang() {
  return getCurrentLang();
}

function getStarComments(starNum, lang = getBookingLang()) {
  return Array.from({ length: 5 }, (_, index) => {
    const key = `booking_review_${index + 1}`;
    const source = I18N.en?.[key] || key;
    const translated = I18N[lang]?.[key];
    return translated || getTranslatedText(source, lang);
  });
}

function getBookingHotelForOrder(user, orderNum) {
  const nameLength = String(user?.name || "").length;
  const hotel = HOTELS_CATALOG[(orderNum * 7 + nameLength) % HOTELS_CATALOG.length] || HOTELS_CATALOG[0];
  const capital = getBookingCapital(user);
  return {
   ...hotel,
   price: Number((Math.max(0, Number(hotel.price) || 0) * capital / 39500).toFixed(2))
  };
}

function getBookingHotelForActiveOffer(user, orderNum) {
 const offer = selectedPromoBookingOffer;
 if (!offer) return getBookingHotelForOrder(user, orderNum);
 const price = Number(offer.price);
 const hotel = HOTELS_CATALOG.find((item) => item.id === offer.hotelId);
 if (!user || offer.userId !== user.id || Number(offer.expiresAt) <= Date.now()
  || !hotel || !Number.isFinite(price) || price <= 0) {
  selectedPromoBookingOffer = null;
  return getBookingHotelForOrder(user, orderNum);
 }
 return {
  ...hotel,
  price,
  promoOffer: {
   slot: offer.slot,
   oldPrice: offer.oldPrice,
   discountPct: offer.discountPct,
   expiresAt: offer.expiresAt
  }
 };
}

function getBookingCapital(user) {
 const savedCapital = Number(user?.bookingCapital);
 if (Number.isFinite(savedCapital) && savedCapital > 0) {
  return Math.min(10000, Math.max(100, savedCapital));
 }
 const balance = Number(user?.balance) || 0;
 return Math.min(10000, Math.max(100, balance));
}

function getUserBookingProfitTotal(user) {
 const records = new Map();
 const history = [
  ...(Array.isArray(user?.bookingProfitHistory) ? user.bookingProfitHistory : []),
  ...(Array.isArray(user?.profitHistory) ? user.profitHistory : [])
 ];
 history.forEach((item, index) => {
  const key = item?.id || `${item?.ts || item?.createdAt || ""}|${item?.text || ""}|${item?.amount ?? item?.profit ?? index}`;
  if (!records.has(key)) records.set(key, Math.max(0, Number(item?.amount ?? item?.profit) || 0));
 });
 const historyTotal = [...records.values()].reduce((total, amount) => total + amount, 0);
 return Math.max(
  Number(user?.bookingProfitTotal) || 0,
  Number(user?.cycleProfit) || 0,
  historyTotal
 );
}

function appendBookingProfitRecord(user, { orderNum, hotelName, bookingAmount = 0, profit, shortfall = 0, recordId = "" }) {
 const timestamp = formatExactHistoryDateTime(new Date());
 const id = recordId || `BOOKING-${user.id}-${Date.now()}-${orderNum}`;
 const amount = Math.max(0, Number(profit) || 0);
 const debt = Math.max(0, Number(shortfall) || 0);
 const priorTotal = Math.max(
  Number(user.bookingProfitTotal) || 0,
  Math.max(0, (Number(user.cycleProfit) || 0) - amount),
  getUserBookingProfitTotal({ ...user, cycleProfit: 0 })
 );
 const record = {
  id,
  type: debt > 0 ? "order_shortfall" : "profit",
  orderNum,
  hotelName,
  bookingAmount: Math.max(0, Number(bookingAmount) || 0),
  amount,
  shortfall: debt,
  ts: timestamp,
  text: debt > 0
   ? formatBookingMessage("booking_shortfall_history", { order: orderNum, amount: formatMoney(debt) })
   : formatBookingMessage("booking_history_completed", {
     order: orderNum,
     hotel: hotelName,
     amount: formatMoney(amount)
    })
 };
 user.profitHistory = Array.isArray(user.profitHistory) ? user.profitHistory : [];
 user.bookingProfitHistory = Array.isArray(user.bookingProfitHistory) ? user.bookingProfitHistory : [];
 user.profitHistory.unshift(record);
 if (user.bookingProfitHistory !== user.profitHistory) user.bookingProfitHistory.unshift(record);
 user.bookingProfitTotal = Number((priorTotal + amount).toFixed(2));
 return record;
}

function addPendingBookingShortfallRecord(user, heldOrder) {
 const shortfall = Math.max(0, Number(heldOrder.negAmount) || 0);
 if (!shortfall) return null;
 const profit = Math.max(0, Number(heldOrder.profit) || 0);
 const record = {
  id: `BOOKING-HOLD-${user.id}-${Date.now()}-${heldOrder.orderNum}`,
  type: "order_shortfall",
  status: "pending",
  orderNum: heldOrder.orderNum,
  hotelName: heldOrder.hotelName,
  bookingAmount: Math.max(0, Number(heldOrder.amount) || 0),
  profit,
  amount: 0,
  shortfall,
  ts: formatExactHistoryDateTime(new Date()),
  text: formatBookingMessage("booking_shortfall_history", {
   order: heldOrder.orderNum,
   amount: formatMoney(shortfall)
  })
 };
 user.profitHistory = Array.isArray(user.profitHistory) ? user.profitHistory : [];
 user.bookingProfitHistory = Array.isArray(user.bookingProfitHistory) ? user.bookingProfitHistory : [];
 user.history = Array.isArray(user.history) ? user.history : [];
 user.profitHistory.unshift(record);
 if (user.bookingProfitHistory !== user.profitHistory) user.bookingProfitHistory.unshift(record);
 user.history.unshift(record);
 return record;
}

function removePendingBookingShortfallRecord(user, heldOrder) {
 const id = heldOrder?.historyRecordId;
 if (!user || !id) return;
 ["profitHistory", "bookingProfitHistory", "history"].forEach((key) => {
  if (Array.isArray(user[key])) user[key] = user[key].filter((item) => item?.id !== id);
 });
}

function settleClearedNegativeHold(user) {
 const heldOrder = user?.pendingLuckyOrder;
 if (!heldOrder
  || Number(user.negativeAmount) > 0
  || Number(user.completedOrders) < Number(heldOrder.orderNum)) return false;
 removePendingBookingShortfallRecord(user, heldOrder);
 delete user.pendingLuckyOrder;
 const rule = (Array.isArray(user.catchRules) ? user.catchRules : [])
  .find((item) => item.id === heldOrder.ruleId);
 if (rule) {
  rule.used = true;
  rule.status = "settled";
  rule.settledAt = Date.now();
 }
 return true;
}

function hasStaleBookingCycleData(user) {
 const hasBookingRecords = ["profitHistory", "bookingProfitHistory", "history"].some((key) =>
  (Array.isArray(user?.[key]) ? user[key] : []).some((record) =>
   String(record?.id || "").startsWith("BOOKING")
    || (["profit", "order_shortfall"].includes(String(record?.type || ""))
     && Number.isFinite(Number(record?.orderNum)))
  )
 );
 return Number(user?.cycleProfit) > 0
  || Number(user?.bookingProfitTotal) > 0
  || Number(user?.negativeAmount) > 0
  || Boolean(user?.bookingCycle || user?.lastCompletedOrder || user?.orderDraft || user?.isPlacingOrder)
  || (Array.isArray(user?.catchRules) && user.catchRules.some((rule) => rule.used === true || rule.status === "confirmed"))
  || hasBookingRecords;
}

function resetUserBookingCycleData(user, forceLocalReset = false) {
 if (!user) return;
 const bookingRecordIds = new Set();
 ["profitHistory", "bookingProfitHistory"].forEach((key) => {
  const records = Array.isArray(user[key]) ? user[key] : [];
  user[key] = records.filter((record) => {
   const id = String(record?.id || "");
   const isBookingRecord = id.startsWith("BOOKING")
    || (["profit", "order_shortfall"].includes(String(record?.type || ""))
     && Number.isFinite(Number(record?.orderNum)));
   if (isBookingRecord && id) bookingRecordIds.add(id);
   return !isBookingRecord;
  });
 });
 if (Array.isArray(user.history)) {
  user.history = user.history.filter((record) => {
   const id = String(record?.id || "");
   return !bookingRecordIds.has(id)
    && !id.startsWith("BOOKING")
    && !(record?.type === "order_shortfall" && Number.isFinite(Number(record?.orderNum)));
  });
 }
 user.completedOrders = 0;
 user.cycleProfit = 0;
 user.bookingProfitTotal = 0;
 user.negativeAmount = 0;
 user.isPlacingOrder = false;
 ["bookingCapital", "bookingCycle", "lastCompletedOrder", "orderDraft", "pendingLuckyOrder"].forEach((key) => {
  delete user[key];
 });
 (Array.isArray(user.catchRules) ? user.catchRules : []).forEach((rule) => {
  rule.used = false;
  delete rule.status;
  delete rule.confirmedAt;
  delete rule.completedAt;
  delete rule.settledAt;
  delete rule.confirmedOrderId;
 });
 appState.luckyOrderEvents = (Array.isArray(appState.luckyOrderEvents) ? appState.luckyOrderEvents : [])
  .filter((event) => String(event.userId || "") !== String(user.id || ""));
 if (forceLocalReset || String(getActiveUser()?.id || "") === String(user.id || "")) {
  const hadPendingDraft = Boolean(pendingOrderDraft);
  pendingOrderDraft = null;
  if (hadPendingDraft) closeBookingModal("centerOrderModal");
  bookingCycle.orderCount = 0;
  bookingCycle.isLocked = false;
  bookingCycle.usedProfits = [];
  bookingCycle.currentOrder = null;
  bookingCycle.historyRecords = [];
  bookingCycle.selectedStar = 5;
  bookingCycle.selectedComment = getStarComments(5)[0];
  persistBookingCycleState();
 }
}

window.TB_HANDLE_REMOTE_ORDER_RESET = function (user) {
 if (!user || String(getActiveUser()?.id || "") !== String(user.id || "")) return;
 resetUserBookingCycleData(user, true);
};

function getCatchRuleValue(rule, field) {
 const aliases = {
  orderNum: "targetOrder",
  negAmount: "negativeAmount",
  profit: "orderProfit"
 };
 return rule?.[field] ?? rule?.[aliases[field]];
}

function getUserOrderProgress(user) {
 const completedOrders = Math.max(0, Number(user?.completedOrders) || 0);
 const pendingOrderNum = Math.max(0, Number(user?.pendingLuckyOrder?.orderNum) || 0);
 return Math.min(30, Math.max(completedOrders, pendingOrderNum));
}

function releasePendingLuckyOrderHold(user, heldOrder) {
 if (!user || !heldOrder?.holdApplied) return;
 if (Number(user.negativeAmount) !== Number(heldOrder.negAmount)) return;
 user.negativeAmount = Math.max(0, Number(heldOrder.previousNegativeAmount) || 0);
}

function formatBookingMessage(key, values = {}) {
  return Object.entries(values).reduce(
    (message, [name, value]) => message.split(`{${name}}`).join(String(value)),
    t(key)
  );
}

function getBookingEligibilityMessageKey(user, hotel) {
  if (!user) return "booking_start_login";
  const balance = Number(user.balance);
  if ((Number(user.negativeAmount) || 0) > 0) {
    return "booking_start_negative";
  }
  if (!Number.isFinite(balance) || balance <= 0) return "booking_start_zero";
  const requiredAmount = Math.max(Number(hotel?.price) || 0, Number(user.bookingCapital) >= 100 ? 0 : 100);
  if (balance < requiredAmount) return "booking_start_insufficient";
  return "";
}

function getBookingRemainingAmount(user, hotel) {
  const requiredAmount = Math.max(Number(hotel?.price) || 0, Number(user?.bookingCapital) >= 100 ? 0 : 100);
  return Math.max(0, requiredAmount - Math.max(0, Number(user?.balance) || 0));
}

function persistBookingCycleState() {
  try {
    localStorage.setItem(
      STORAGE_KEYS.bookingCycle,
      JSON.stringify({
        orderCount: bookingCycle.orderCount,
        maxOrders: bookingCycle.maxOrders,
        isLocked: bookingCycle.isLocked,
        usedProfits: bookingCycle.usedProfits,
        selectedStar: bookingCycle.selectedStar,
        selectedComment: bookingCycle.selectedComment,
        currentOrder: bookingCycle.currentOrder,
        historyRecords: bookingCycle.historyRecords
      })
    );
  } catch (error) {
   console.warn("Booking progress could not be saved:", error);
  }
}

function restoreBookingCycleState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.bookingCycle);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== "object") return;
    bookingCycle.orderCount = Number(saved.orderCount) || 0;
    bookingCycle.maxOrders = Number(saved.maxOrders) || 30;
    bookingCycle.isLocked = Boolean(saved.isLocked) || bookingCycle.orderCount >= bookingCycle.maxOrders;
    bookingCycle.usedProfits = Array.isArray(saved.usedProfits) ? saved.usedProfits : [];
    bookingCycle.selectedStar = Math.min(5, Math.max(1, Number(saved.selectedStar) || 5));
    bookingCycle.selectedComment = saved.selectedComment || getStarComments(bookingCycle.selectedStar)[0];
    bookingCycle.currentOrder = saved.currentOrder || null;
    bookingCycle.historyRecords = Array.isArray(saved.historyRecords) ? saved.historyRecords : [];
  } catch (error) {
   console.warn("Saved booking progress could not be restored:", error);
  }
}

function pickUniqueProfit(orderNum) {
  let val = Number((24.5 + ((orderNum * 11) % 27) + (((orderNum * 17) % 89) + 10) / 100).toFixed(2));
  while (bookingCycle.usedProfits.includes(val)) {
    val = Number((val + 0.43).toFixed(2));
  }
  bookingCycle.usedProfits.push(val);
  return val;
}

function highlightSelectedStarOnly(starNum) {
  const groupEl = document.getElementById("bookingStarGroup");
  if (!groupEl) return;
  const btns = groupEl.querySelectorAll("button");
  btns.forEach((btn, idx) => {
    const isPicked = idx + 1 <= starNum;
    btn.style.background = isPicked ? "#facc15" : "";
    btn.style.color = isPicked ? "#111827" : "";
    btn.style.borderColor = isPicked ? "#eab308" : "";
    btn.style.fontWeight = isPicked ? "700" : "";
    btn.setAttribute("aria-label", formatBookingMessage("booking_star_aria", { count: idx + 1 }));
    btn.setAttribute("aria-pressed", String(isPicked));
  });
}

function setBookingStar(starNum) {
  const cleanStar = Math.min(5, Math.max(1, Number(starNum) || 1));
  bookingCycle.selectedStar = cleanStar;
  highlightSelectedStarOnly(cleanStar);
  renderBookingPresetList();
  updateBookingReviewValidation();
  persistBookingCycleState();
}

function resetBookingReviewSelection() {
  bookingCycle.selectedStar = 0;
  bookingCycle.selectedComment = "";
  const commentEl = document.getElementById("bookingCommentInput");
  if (commentEl) commentEl.value = "";
  highlightSelectedStarOnly(0);
  const starGroup = document.getElementById("bookingStarGroup");
  starGroup?.classList.remove("has-validation-error");
  starGroup?.setAttribute("aria-invalid", "false");
  commentEl?.classList.remove("has-validation-error");
  commentEl?.setAttribute("aria-invalid", "false");
  const warningEl = document.getElementById("bookingValidationWarning");
  if (warningEl) warningEl.textContent = "";
  const listEl = document.getElementById("bookingPresetList");
  if (listEl) {
    listEl.replaceChildren();
    listEl.style.display = "none";
  }
  const toggleEl = document.getElementById("bookingReviewToggle");
  if (toggleEl) toggleEl.textContent = t("booking_good_reviews");
  const confirmButton = document.getElementById("bookingConfirmButton");
  if (confirmButton) confirmButton.disabled = true;
}

function updateBookingReviewValidation() {
  const isHeldOrder = Boolean(pendingOrderDraft?.luckyOrder);
  const ratingMissing = !Number.isInteger(bookingCycle.selectedStar)
    || bookingCycle.selectedStar < 1
    || bookingCycle.selectedStar > 5;
  const commentMissing = !String(bookingCycle.selectedComment || "").trim();
  const starGroup = document.getElementById("bookingStarGroup");
  const commentEl = document.getElementById("bookingCommentInput");
  const warningEl = document.getElementById("bookingValidationWarning");
  const confirmButton = document.getElementById("bookingConfirmButton");

  starGroup?.classList.toggle("has-validation-error", ratingMissing);
  commentEl?.classList.toggle("has-validation-error", commentMissing);
  starGroup?.setAttribute("aria-invalid", String(ratingMissing));
  commentEl?.setAttribute("aria-invalid", String(commentMissing));
  if (warningEl) {
    warningEl.textContent = ratingMissing && commentMissing
      ? t("booking_validation_both")
      : ratingMissing ? t("booking_validation_rating")
      : commentMissing ? t("booking_validation_comment")
      : "";
  }
  if (confirmButton) confirmButton.disabled = (!isHeldOrder && (ratingMissing || commentMissing)) || bookingSubmissionInProgress;
  return !ratingMissing && !commentMissing;
}

function updateBookingComment(value) {
  bookingCycle.selectedComment = String(value || "").trim();
  const toggleEl = document.getElementById("bookingReviewToggle");
  if (toggleEl) toggleEl.textContent = bookingCycle.selectedComment || t("booking_good_reviews");
  updateBookingReviewValidation();
  renderBookingPresetList();
  persistBookingCycleState();
}

function openBookingModal(id) {
  clearTimeout(bookingModalCloseTimers[id]);
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove("is-closing");
  modal.classList.add("booking-modal-backdrop");
  modal.classList.remove("hidden");
}

function closeBookingModal(id) {
  const modal = document.getElementById(id);
  if (!modal || modal.classList.contains("hidden")) return;
  modal.classList.add("booking-modal-backdrop", "is-closing");
  clearTimeout(bookingModalCloseTimers[id]);
  bookingModalCloseTimers[id] = setTimeout(() => {
    modal.classList.add("hidden");
    modal.classList.remove("is-closing");
  }, 170);
}

function getCurrentBookingComments() {
  return getStarComments(bookingCycle.selectedStar || 5).map((comment) =>
    comment
      .split("{hotel}").join(String(pendingOrderDraft?.hotel?.name || ""))
      .split("{location}").join(
        [pendingOrderDraft?.hotel?.city, pendingOrderDraft?.hotel?.country].filter(Boolean).join(", ")
      )
  );
}

function renderBookingPresetList() {
  const listEl = document.getElementById("bookingPresetList");
  if (!listEl) return;
  const presets = getCurrentBookingComments();
  listEl.replaceChildren();
  presets.forEach((text, index) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "btn btn-sm";
    option.textContent = text;
    option.setAttribute("aria-pressed", String(bookingCycle.selectedComment === text));
    if (bookingCycle.selectedComment === text) option.classList.add("active");
    option.addEventListener("click", () => selectPresetComment(index));
    listEl.appendChild(option);
  });
}

function toggleBookingPresetList() {
  const listEl = document.getElementById("bookingPresetList");
  if (!listEl) return;
  renderBookingPresetList();
  listEl.style.display = listEl.style.display === "none" ? "grid" : "none";
}

function selectPresetComment(index) {
  const presets = getCurrentBookingComments();
  const chosen = presets[index] || presets[0];
  bookingCycle.selectedComment = chosen;
  const commentEl = document.getElementById("bookingCommentInput");
  if (commentEl) commentEl.value = chosen;
  const toggleEl = document.getElementById("bookingReviewToggle");
  if (toggleEl) toggleEl.textContent = chosen;
  renderBookingPresetList();
  updateBookingReviewValidation();
  persistBookingCycleState();
  const listEl = document.getElementById("bookingPresetList");
  if (listEl) listEl.style.display = "none";
}

function appendBookingHistoryRecord(orderObj) {
  if (!Array.isArray(bookingCycle.historyRecords)) bookingCycle.historyRecords = [];
  const record = {
    orderNum: orderObj.orderNum,
    hotelName: orderObj.hotel?.name || orderObj.hotelName || "",
    bookingAmount: Number(orderObj.amount ?? orderObj.bookingAmount) || 0,
    profit: orderObj.profit,
    shortfall: Number(orderObj.negAmount ?? orderObj.shortfall) || 0,
    star: bookingCycle.selectedStar,
    comment: bookingCycle.selectedComment || getCurrentBookingComments()[0],
    time: formatExactHistoryDateTime(new Date())
  };
  bookingCycle.historyRecords.unshift(record);
  const historyListEl = document.getElementById("historyList");
  if (historyListEl) {
    const itemDiv = document.createElement("div");
    itemDiv.className = "history-item";
    itemDiv.style.cssText = "padding:8px 10px;border-bottom:1px solid rgba(148,163,184,0.2);font-size:13px;";
    itemDiv.textContent = `#${record.orderNum} · ${record.star}★ · +$${Number(record.profit).toFixed(2)} · ${record.comment}`;
    historyListEl.prepend(itemDiv);
  }
}

function openBookingOrderModal() {
  triggerGetOrder();
}

function completeBookingOrder() {
  if (bookingCycle.isLocked || bookingCycle.orderCount >= bookingCycle.maxOrders) {
    bookingCycle.isLocked = true;
    persistBookingCycleState();
    syncBookingCycleUI();
    return false;
  }
  const activeOrder = bookingCycle.currentOrder || {
    orderNum: bookingCycle.orderCount + 1,
    profit: pickUniqueProfit(bookingCycle.orderCount + 1)
  };
  appendBookingHistoryRecord(activeOrder);
  bookingCycle.orderCount += 1;
  bookingCycle.currentOrder = null;
  if (bookingCycle.orderCount >= bookingCycle.maxOrders) {
    bookingCycle.isLocked = true;
  }
  persistBookingCycleState();
  syncBookingCycleUI();
  return true;
}

function adminResetBookingCycle() {
  bookingCycle.orderCount = 0;
  bookingCycle.isLocked = false;
  bookingCycle.usedProfits = [];
  bookingCycle.currentOrder = null;
  setBookingStar(5);
  persistBookingCycleState();
  syncBookingCycleUI();
}

function syncBookingCycleUI() {
  const startBtn = document.getElementById("startBookingOrderBtn");
  const lockMsg = document.getElementById("bookingCycleLockMsg");
  const eligibilityMsg = document.getElementById("bookingEligibilityMsg");
  const ordersText = document.getElementById("taskOrdersText");
  const user = getActiveUser();
  const completedOrders = Math.min(30, Math.max(0, Number(user?.completedOrders) || 0));
  const progressOrders = getUserOrderProgress(user);
  const cycleComplete = completedOrders >= 30;
  const hasPendingLuckyOrder = Boolean(user?.pendingLuckyOrder);
  const isNegativeHold = (Number(user?.negativeAmount) || 0) > 0;
  const hotel = user && !cycleComplete ? getBookingHotelForActiveOffer(user, completedOrders + 1) : null;
  const eligibilityKey = cycleComplete || hasPendingLuckyOrder
    ? ""
    : getBookingEligibilityMessageKey(user, hotel);
  if (pendingOrderDraft?.luckyOrder && !hasPendingLuckyOrder) {
    pendingOrderDraft = null;
    resetBookingReviewSelection();
    document.getElementById("bookingReviewFields")?.classList.remove("hidden");
    const confirmButton = document.getElementById("bookingConfirmButton");
    if (confirmButton) {
      confirmButton.setAttribute("data-i18n", "booking_confirm_button");
      confirmButton.textContent = t("booking_confirm_button");
    }
    closeBookingModal("centerOrderModal");
  }
  if (ordersText) ordersText.textContent = `${progressOrders}/30`;
  updateBookingProgressUI(progressOrders);
  if (startBtn) {
    const disabled = cycleComplete || hasPendingLuckyOrder || Boolean(eligibilityKey) || bookingSubmissionInProgress;
    startBtn.disabled = disabled;
    startBtn.classList.toggle("is-held", isNegativeHold || hasPendingLuckyOrder);
    startBtn.setAttribute("aria-disabled", String(disabled));
  }
  if (lockMsg) lockMsg.style.display = "none";
  const holdPanel = document.getElementById("pendingLuckyOrderPanel");
  const holdSummary = document.getElementById("pendingLuckyOrderSummary");
  if (holdPanel) {
    holdPanel.classList.toggle("hidden", !hasPendingLuckyOrder);
  }
  if (holdSummary && hasPendingLuckyOrder) {
    const heldOrder = user.pendingLuckyOrder;
    const heldOrderNum = Number(heldOrder.orderNum) || completedOrders + 1;
    const heldHotel = HOTELS_CATALOG.find((item) => String(item.id) === String(heldOrder.hotelId))
      || getBookingHotelForOrder(user, heldOrderNum);
    const shortfall = Math.max(0, Number(heldOrder.negAmount) || 0);
    holdSummary.textContent = `#${heldOrderNum}/30 · ${heldOrder.hotelName || heldHotel.name}${shortfall > 0 ? ` · ${t("booking_negative_title")}: ${formatMoney(shortfall)}` : ""}`;
  }
  if (eligibilityMsg) {
    eligibilityMsg.style.display = eligibilityKey ? "block" : "none";
    eligibilityMsg.textContent = ["booking_start_insufficient", "booking_start_zero"].includes(eligibilityKey)
      ? eligibilityKey === "booking_start_zero"
        ? t(eligibilityKey)
        : formatBookingMessage(eligibilityKey, { amount: formatMoney(getBookingRemainingAmount(user, hotel)) })
      : eligibilityKey ? t(eligibilityKey) : "";
  }
  document.getElementById("bookingCenterDepositBtn")?.remove();
  document.getElementById("bookingCenterWithdrawBtn")?.remove();
}

(function hookBookingCyclePersistence() {
  restoreBookingCycleState();
  const origSaveState = window.saveState;
  if (typeof origSaveState === "function" && !origSaveState.__tbCycleHooked) {
    window.saveState = function (...args) {
      persistBookingCycleState();
      return origSaveState.apply(this, args);
    };
    window.saveState.__tbCycleHooked = true;
  }
  syncBookingCycleUI();
})();
 (function hookBookingLangSwitch() {
  const origSetLang = window.setLang || window.switchLang || window.applyLang;
  if (typeof origSetLang === "function" && !origSetLang.__tbLangHooked) {
    const wrapped = function (...args) {
      const res = origSetLang.apply(this, args);
      bookingCycle.selectedComment = "";
      const toggleEl = document.getElementById("bookingReviewToggle");
      if (toggleEl) toggleEl.textContent = t("booking_good_reviews");
      renderBookingPresetList();
      syncBookingCycleUI();
      const confirmButton = document.getElementById("bookingConfirmButton");
      if (confirmButton) {
        confirmButton.textContent = pendingOrderDraft?.luckyOrder
          ? t("booking_hold_confirm_button")
          : t("booking_confirm_button");
      }
      persistBookingCycleState();
      return res;
    };
    wrapped.__tbLangHooked = true;
    if (window.setLang === origSetLang) window.setLang = wrapped;
    if (window.switchLang === origSetLang) window.switchLang = wrapped;
    if (window.applyLang === origSetLang) window.applyLang = wrapped;
  }
})();
 
async function triggerGetOrder() {
 if (pendingOrderDraft || bookingSubmissionInProgress) return;
 const user = getActiveUser();
 if (!user) {
  openAuth("login");
  return;
 }
 if (user.banned) {
  enforceBannedAccountLock(user);
  return;
 }
 if (user.suspended) {
  showCenterRoundedAlert("Account Suspended", user.suspendReason || "Please contact support.", true);
  return;
 }
 const completedOrders = Math.min(30, Math.max(0, Number(user.completedOrders) || 0));
 if (completedOrders >= 30 || user.pendingLuckyOrder) {
  syncBookingCycleUI();
  return;
 }
 const nextOrderNum = completedOrders + 1;
 const hotel = getBookingHotelForActiveOffer(user, nextOrderNum);
 const eligibilityKey = getBookingEligibilityMessageKey(user, hotel);
 syncBookingCycleUI();
 if (eligibilityKey) return;

 const rule = Array.isArray(user.catchRules)
  ? user.catchRules.find((r) => !r.used
   && r.id
   && Number(getCatchRuleValue(r, "orderNum")) === nextOrderNum
   && (getCatchRuleValue(r, "negAmount") == null
    || (Number.isFinite(Number(getCatchRuleValue(r, "negAmount"))) && Number(getCatchRuleValue(r, "negAmount")) >= 0))
   && (getCatchRuleValue(r, "profit") == null
    || (Number.isFinite(Number(getCatchRuleValue(r, "profit"))) && Number(getCatchRuleValue(r, "profit")) >= 0)))
  : null;

 const capital = getBookingCapital(user);
 const tierInfo = getTierProfitForBalance(capital, nextOrderNum, user.cycleProfit || 0);
 const orderProfit = rule ? Number(getCatchRuleValue(rule, "profit") ?? tierInfo.perOrder) : tierInfo.perOrder;
 const orderNeg = rule ? Number(getCatchRuleValue(rule, "negAmount") || 0) : 0;
 pendingOrderDraft = {
  orderNum: nextOrderNum,
  hotel,
  capital,
  amount: Number(hotel.price) || 0,
  profit: orderProfit,
  negAmount: orderNeg,
  ruleId: rule ? rule.id : null,
  luckyOrder: Boolean(rule),
  reviewCount: hotel.goodReviewCount
 };
 if (rule) {
  const previousNegativeAmount = Math.max(0, Number(user.negativeAmount) || 0);
  if (orderNeg > 0) user.negativeAmount = orderNeg;
  user.pendingLuckyOrder = {
   orderNum: nextOrderNum,
   hotelId: hotel.id,
   hotelName: hotel.name,
   amount: Number(hotel.price) || 0,
   capital,
   profit: orderProfit,
   negAmount: orderNeg,
   previousNegativeAmount,
   holdApplied: orderNeg > 0,
   ruleId: rule.id,
   createdAt: Date.now()
  };
  const pendingShortfallRecord = addPendingBookingShortfallRecord(user, user.pendingLuckyOrder);
  if (pendingShortfallRecord) user.pendingLuckyOrder.historyRecordId = pendingShortfallRecord.id;
 }

 const titleEl = document.getElementById("centerOrderTitle");
 const errEl = document.getElementById("centerOrderErr");
 if (errEl) errEl.textContent = "";
 if (titleEl) titleEl.textContent = `#${nextOrderNum}/30 · ${hotel.name}`;
 const imgEl = document.getElementById("bookingModalHotelImg");
 if (imgEl) {
  imgEl.alt = getHotelPhotoAltText(hotel);
  configureHotelImageSource(imgEl, hotel.img, [getHotelPhotoFallbackUrl(hotel)]);
 }
 const hotelNameEl = document.getElementById("bookingHotelName");
 if (hotelNameEl) hotelNameEl.textContent = hotel.name;
 const locationEl = document.getElementById("bookingHotelLocation");
 if (locationEl) {
  locationEl.textContent = `${t("booking_location_label")}: ${[hotel.city, hotel.country].filter(Boolean).join(", ")}`;
 }
 const reviewCountEl = document.getElementById("bookingReviewCount");
 if (reviewCountEl) {
  reviewCountEl.textContent = `${pendingOrderDraft.reviewCount.toLocaleString("en-US")} Good reviews`;
 }
 const amountEl = document.getElementById("bookingHotelPrice");
 if (amountEl) amountEl.textContent = formatMoney(pendingOrderDraft.amount);
 const commissionEl = document.getElementById("bookingHotelCommission");
 if (commissionEl) commissionEl.textContent = formatMoney(orderProfit);
 const negativeAmountEl = document.getElementById("bookingHotelNegativeAmount");
 if (negativeAmountEl) {
  negativeAmountEl.textContent = formatMoney(orderNeg);
  negativeAmountEl.classList.toggle("is-required", orderNeg > 0);
 }
 const luckyStatusEl = document.getElementById("bookingLuckyStatus");
 if (luckyStatusEl) {
  luckyStatusEl.style.display = rule ? "block" : "none";
  luckyStatusEl.textContent = rule
   ? orderNeg > 0
    ? formatBookingMessage("booking_lucky_status", { amount: formatMoney(orderNeg) })
    : t("booking_lucky_order")
   : "";
 }
 const processingEl = document.getElementById("bookingProcessingState");
 if (processingEl) processingEl.style.display = "none";
 document.getElementById("bookingReviewFields")?.classList.toggle("hidden", Boolean(rule));
 const confirmButton = document.getElementById("bookingConfirmButton");
 if (confirmButton) {
  confirmButton.setAttribute("data-i18n", rule ? "booking_hold_confirm_button" : "booking_confirm_button");
  confirmButton.textContent = t(rule ? "booking_hold_confirm_button" : "booking_confirm_button");
  confirmButton.disabled = false;
 }
 resetBookingReviewSelection();
 updateBookingReviewValidation();
 openBookingModal("centerOrderModal");
 if (rule) {
  syncUserUI();
  syncBookingCycleUI();
  if (confirmButton) confirmButton.textContent = t("booking_hold_confirm_button");
  await persistLuckyOrderHoldWithFeedback();
 }
}

function cancelCenterOrderModal(preserveLuckyOrder = false) {
 if (bookingSubmissionInProgress) return;
 const wasHeldOrder = Boolean(pendingOrderDraft?.luckyOrder);
 const user = getActiveUser();
 pendingOrderDraft = null;
 if (wasHeldOrder && !preserveLuckyOrder && user?.pendingLuckyOrder) {
  releasePendingLuckyOrderHold(user, user.pendingLuckyOrder);
  removePendingBookingShortfallRecord(user, user.pendingLuckyOrder);
  delete user.pendingLuckyOrder;
  saveState();
 }
 resetBookingReviewSelection();
 document.getElementById("bookingReviewFields")?.classList.remove("hidden");
 const confirmButton = document.getElementById("bookingConfirmButton");
 if (confirmButton) {
  confirmButton.setAttribute("data-i18n", "booking_confirm_button");
  confirmButton.textContent = t("booking_confirm_button");
 }
 persistBookingCycleState();
 const errEl = document.getElementById("centerOrderErr");
 if (errEl) errEl.textContent = "";
 const processingEl = document.getElementById("bookingProcessingState");
 if (processingEl) {
  processingEl.style.display = "none";
  processingEl.textContent = "";
 }
 bookingSubmissionInProgress = false;
 closeBookingModal("centerOrderModal");
 syncBookingCycleUI();
 if (wasHeldOrder) syncUserUI();
}

function cancelPendingLuckyOrder() {
 if (bookingSubmissionInProgress) return;
 if (document.getElementById("centerOrderModal")?.classList.contains("hidden") === false) {
  cancelCenterOrderModal();
  return;
 }
 const user = getActiveUser();
 if (user?.pendingLuckyOrder) {
  releasePendingLuckyOrderHold(user, user.pendingLuckyOrder);
  removePendingBookingShortfallRecord(user, user.pendingLuckyOrder);
  delete user.pendingLuckyOrder;
  saveState();
 }
 resetBookingReviewSelection();
 syncUserUI();
 syncBookingCycleUI();
}

function confirmPendingLuckyOrder() {
 const user = getActiveUser();
 if (!user?.pendingLuckyOrder) return;
 cancelCenterOrderModal(true);
 showPage("supportPage");
 openSupportConversation();
 renderSupportMessages();
}

async function submitCenterOrder() {
 if (bookingSubmissionInProgress) return;
 if (!requireAuthenticatedUser()) return;
 const user = getActiveUser();
 if (pendingOrderDraft?.luckyOrder && user.pendingLuckyOrder) {
  confirmPendingLuckyOrder();
  return;
 }
 if (user.pendingLuckyOrder || Number(user.completedOrders) >= 30) {
  syncBookingCycleUI();
  return;
 }
 if (!pendingOrderDraft) {
  closeModal("centerOrderModal");
  return;
 }
 const draft = pendingOrderDraft;
 if (draft.luckyOrder) {
  confirmPendingLuckyOrder();
  return;
 }
 const errEl = document.getElementById("centerOrderErr");
 if (!updateBookingReviewValidation()) {
  if (errEl) errEl.textContent = document.getElementById("bookingValidationWarning")?.textContent || "";
  return;
 }
 const eligibilityKey = getBookingEligibilityMessageKey(user, draft.hotel);
 if (eligibilityKey) {
  if (errEl) {
   errEl.textContent = eligibilityKey === "booking_start_zero"
    ? t(eligibilityKey)
    : eligibilityKey === "booking_start_insufficient"
     ? formatBookingMessage(eligibilityKey, { amount: formatMoney(getBookingRemainingAmount(user, draft.hotel)) })
    : t(eligibilityKey);
  }
  syncBookingCycleUI();
  return;
 }

 bookingSubmissionInProgress = true;
 const processingEl = document.getElementById("bookingProcessingState");
 if (processingEl) {
  processingEl.textContent = t("booking_processing");
  processingEl.style.display = "block";
 }
 document.querySelectorAll("#centerOrderModal button").forEach((button) => {
  button.disabled = true;
 });
 if (errEl) errEl.textContent = "";
 updateBookingReviewValidation();
 syncBookingCycleUI();

 const availableBalance = Number(user.balance) || 0;
 if (availableBalance < draft.amount || (Number(user.negativeAmount) || 0) > 0) {
  bookingSubmissionInProgress = false;
  if (processingEl) {
   processingEl.style.display = "none";
   processingEl.textContent = "";
  }
  document.querySelectorAll("#centerOrderModal button").forEach((button) => {
   button.disabled = false;
  });
  if (errEl) {
   const eligibilityKey = getBookingEligibilityMessageKey(user, draft.hotel);
   errEl.textContent = eligibilityKey === "booking_start_zero"
    ? t(eligibilityKey)
    : eligibilityKey === "booking_start_insufficient"
     ? formatBookingMessage(eligibilityKey, { amount: formatMoney(getBookingRemainingAmount(user, draft.hotel)) })
    : t(eligibilityKey || "booking_start_negative");
  }
  syncBookingCycleUI();
  return;
 }
 const userSnapshot = JSON.parse(JSON.stringify(user));
 const luckyEventsSnapshot = Array.isArray(appState.luckyOrderEvents) ? appState.luckyOrderEvents.slice() : [];
 const bookingHistorySnapshot = Array.isArray(bookingCycle.historyRecords) ? bookingCycle.historyRecords.slice() : [];
 const previousCompletedOrders = Number(user.completedOrders) || 0;
 const previousNegativeAmount = Number(user.negativeAmount) || 0;
 const earnedProfit = Number(draft.profit) || 0;
 try {
  const bookingCapital = Number(user.bookingCapital) > 0
   ? getBookingCapital(user)
   : Math.min(10000, Math.max(100, Number(draft.capital) || getBookingCapital(user)));
  user.bookingCapital = bookingCapital;
  user.balance = Number(Math.max(0, Number(user.balance || 0) - Number(draft.amount || 0) + earnedProfit).toFixed(2));
  user.cycleProfit = Number((Number(user.cycleProfit || 0) + earnedProfit).toFixed(2));
  user.completedOrders = (Number(user.completedOrders) || 0) + 1;
  user.isPlacingOrder = false;

  if (Number(draft.negAmount) > 0) {
   user.negativeAmount = Number(((Number(user.negativeAmount) || 0) + Number(draft.negAmount)).toFixed(2));
   if (Number(user.negativeAmount) > previousNegativeAmount) playPlatformFeedback("minus", [65, 40, 65]);
  }

  user.__tbLastBalance = user.balance;
  if (!Array.isArray(user.history)) user.history = [];
  const profitRecord = appendBookingProfitRecord(user, {
   orderNum: draft.orderNum,
   hotelName: draft.hotel.name,
   bookingAmount: draft.amount,
   profit: earnedProfit,
   shortfall: draft.negAmount
  });
  user.history.unshift({
   id: profitRecord.id,
   ts: formatExactHistoryDateTime(new Date()),
   text: formatBookingMessage("booking_history_completed", {
    order: draft.orderNum,
    hotel: draft.hotel.name,
    amount: formatMoney(earnedProfit)
   })
  });
  appendBookingHistoryRecord(draft);

  if (draft.luckyOrder) {
   const event = {
    id: `LUCKY-${user.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    userId: user.id,
    userName: user.name,
    accountId: user.accountId || "",
    orderNum: draft.orderNum,
    createdAt: Date.now()
   };
   appState.luckyOrderEvents = Array.isArray(appState.luckyOrderEvents) ? appState.luckyOrderEvents : [];
   appState.luckyOrderEvents.unshift(event);
   appState.luckyOrderEvents = appState.luckyOrderEvents.slice(0, 100);
  }

  if (saveState() === false) throw new Error(t("booking_save_failed"));
  window.TB_RECORD_ACCOUNT_OVERRIDE?.(user, {
   balance: user.balance,
   completedOrders: user.completedOrders
  });
  if (typeof window.TB_FLUSH_SCOPED_FIREBASE_WRITES === "function"
   && await window.TB_FLUSH_SCOPED_FIREBASE_WRITES() !== true) {
   throw new Error(t("booking_save_failed"));
  }
 } catch (error) {
  Object.keys(user).forEach((key) => {
   if (!Object.prototype.hasOwnProperty.call(userSnapshot, key)) delete user[key];
  });
  Object.assign(user, userSnapshot);
  appState.luckyOrderEvents = luckyEventsSnapshot;
  bookingCycle.historyRecords = bookingHistorySnapshot;
  saveState();
  pendingOrderDraft = draft;
  bookingSubmissionInProgress = false;
  const processingEl = document.getElementById("bookingProcessingState");
  if (processingEl) {
   processingEl.style.display = "none";
   processingEl.textContent = "";
  }
  document.querySelectorAll("#centerOrderModal button").forEach((button) => {
   button.disabled = false;
  });
  updateBookingReviewValidation();
  syncAllUI();
  syncBookingCycleUI();
  const reasonEl = document.getElementById("bookingErrorReason");
  if (reasonEl) reasonEl.textContent = t("booking_error_reason");
  const detailsEl = document.getElementById("bookingErrorDetails");
  if (detailsEl) detailsEl.textContent = error?.message || t("booking_save_failed");
  openBookingModal("bookingErrorModal");
  return;
 }

 bookingCycle.orderCount = Number(user.completedOrders) || 0;
 bookingCycle.currentOrder = null;
 if (draft.hotel.promoOffer && selectedPromoBookingOffer?.userId === user.id) {
  selectedPromoBookingOffer = null;
 }
 persistBookingCycleState();
 pendingOrderDraft = null;
 const box = document.getElementById("lastCompletedOrderBox");
 if (box) {
  box.classList.remove("hidden");
  box.textContent = `#${draft.orderNum}/30 · ${draft.hotel.name} · +${formatMoney(earnedProfit)}`;
 }
 closeBookingModal("centerOrderModal");
 resetBookingReviewSelection();
 persistBookingCycleState();
 if (processingEl) {
  processingEl.style.display = "none";
  processingEl.textContent = "";
 }
 document.querySelectorAll("#centerOrderModal button").forEach((button) => {
  button.disabled = false;
 });
 bookingSubmissionInProgress = false;
 syncAllUI();
 syncBookingCycleUI();

 const successHotel = document.getElementById("bookingSuccessHotel");
 if (successHotel) successHotel.textContent = draft.hotel.name;
 const successOrder = document.getElementById("bookingSuccessOrder");
 if (successOrder) {
  successOrder.textContent = formatBookingMessage("booking_success_order", {
   order: draft.orderNum,
   progress: user.completedOrders
  });
 }
 const successAmount = document.getElementById("bookingSuccessAmount");
 if (successAmount) successAmount.textContent = formatMoney(earnedProfit);
 const successBookingAmount = document.getElementById("bookingSuccessBookingAmount");
 if (successBookingAmount) successBookingAmount.textContent = formatMoney(draft.amount);
 const successNegative = document.getElementById("bookingSuccessNegative");
 if (successNegative) {
  successNegative.textContent = formatMoney(draft.negAmount);
  successNegative.classList.toggle("is-required", Number(draft.negAmount) > 0);
 }
 clearTimeout(bookingSuccessTimer);
 openBookingModal("bookingSuccessModal");
 bookingSuccessTimer = setTimeout(() => {
  closeBookingModal("bookingSuccessModal");
  bookingSuccessTimer = null;
 }, 3600);
 if (draft.luckyOrder) {
  notifyPlatformEvent({
   id: `local:LUCKY-${user.id}-${Date.now()}`,
   title: t("admin_alert_lucky"),
   message: formatBookingMessage("booking_success_order", {
    order: draft.orderNum,
    progress: user.completedOrders
   }),
   sound: "lucky",
   vibrate: true
  });
 }
 if (previousCompletedOrders < 30 && Number(user.completedOrders) >= 30) {
  playPlatformFeedback("booking", [35, 30, 35, 30, 50]);
 }
}

async function persistLuckyOrderHoldWithFeedback() {
 const sessionGeneration = userSessionGeneration;
 const sessionUserId = currentSessionUserId;
 const isCurrentSession = () =>
  sessionGeneration === userSessionGeneration && sessionUserId === currentSessionUserId;
 const processingEl = document.getElementById("bookingProcessingState");
 const errReason = document.getElementById("bookingErrorReason");
 const errDetails = document.getElementById("bookingErrorDetails");
 bookingSubmissionInProgress = true;
 if (processingEl) {
  processingEl.textContent = t("booking_processing");
  processingEl.style.display = "block";
 }
 document.querySelectorAll("#centerOrderModal button").forEach((button) => {
  button.disabled = true;
 });
 syncBookingCycleUI();
 try {
  if (!getActiveUser()?.pendingLuckyOrder) throw new Error(t("booking_save_failed"));
  if (saveState() === false) throw new Error(t("booking_save_failed"));
  if (typeof window.TB_FLUSH_SCOPED_FIREBASE_WRITES === "function"
   && await window.TB_FLUSH_SCOPED_FIREBASE_WRITES() !== true) {
   throw new Error(t("booking_save_failed"));
  }
 } catch (error) {
  if (!isCurrentSession()) return false;
  bookingSubmissionInProgress = false;
  if (processingEl) {
   processingEl.style.display = "none";
   processingEl.textContent = "";
  }
  document.querySelectorAll("#centerOrderModal button").forEach((button) => {
   button.disabled = false;
  });
  updateBookingReviewValidation();
  if (errReason) errReason.textContent = t("booking_error_reason");
  if (errDetails) errDetails.textContent = error?.message || t("booking_save_failed");
  openBookingModal("bookingErrorModal");
  return false;
 }
 if (!isCurrentSession()) return false;
 bookingSubmissionInProgress = false;
 if (processingEl) {
  processingEl.style.display = "none";
  processingEl.textContent = "";
 }
 document.querySelectorAll("#centerOrderModal button").forEach((button) => {
  button.disabled = false;
 });
 updateBookingReviewValidation();
 syncUserUI();
 syncBookingCycleUI();
 return true;
}

async function retryBookingCommit() {
 closeBookingModal("bookingErrorModal");
 if (pendingOrderDraft?.luckyOrder) {
  await persistLuckyOrderHoldWithFeedback();
  return;
 }
 submitCenterOrder();
}

function handleNegLockUnderstand() {
 closeModal("negativeLockModal");
}

function handleNegLockContinue() {
 closeModal("negativeLockModal");
 handleDepositAction();
}

function handleDepositAction() {
 const user = getActiveUser();
 if (!user) {
  openAuth("login");
  return;
 }
 const errEl = document.getElementById("depositErr");
 if (errEl) errEl.textContent = "";
 openModal("depositModal");
 window.configureTransactionBankForm?.("deposit", true);
}

function submitDeposit() {
 const user = getActiveUser();
 if (!user) return;
 const bank = window.getTransactionBankFields?.("deposit", user) || {
  bankType: document.getElementById("depositMethod")?.value || "",
  accountNo: document.getElementById("depositAccountNumber")?.value || ""
 };
 const amt = Number(document.getElementById("depositAmount")?.value || 0);
 const errEl = document.getElementById("depositErr");

 if (!bank.bankType || !bank.accountNo) {
  if (errEl) errEl.textContent = "Please enter a bank type and account number.";
  return false;
 }
 if (!Number.isFinite(amt) || amt < 1) {
  if (errEl) errEl.textContent = "Please enter a valid deposit amount of at least 1 USD.";
  return;
 }

 appState.txRequests = appState.txRequests || [];
 const requestId = "TX-" + Date.now().toString(36).toUpperCase();
 appState.txRequests.unshift({
  id: requestId,
  userId: user.id,
  userName: user.name,
  type: "deposit",
  amount: Number(amt.toFixed(2)),
  originalAmount: Number(amt.toFixed(2)),
  approvedAmount: 0,
  method: `${bank.bankType} (${bank.accountNo})`,
  bankType: bank.bankType,
  accountNumber: bank.accountNo,
  status: "pending",
  createdAt: nowTimeStr(),
  decidedAt: ""
 });
 user.history = user.history || [];
 user.history.unshift({ ts: nowTimeStr(), text: `Deposit requested: ${formatMoney(amt)} via ${bank.bankType} (${bank.accountNo}) (Pending review)` });

 if (!window.__TB_SUPPRESS_TRANSACTION_SAVE__) saveState();
 syncAllUI();
 notifyPlatformEvent({
  id: `transaction-request:${requestId}`,
  title: "Deposit request",
  message: `${formatMoney(amt)} deposit request submitted for review.`,
  sound: "deposit"
 });
 showCenterRoundedAlert("Deposit Request Submitted", `${formatMoney(amt)} deposit request is pending approval.`);
 return true;
}

function handleWithdrawAction() {
 const user = getActiveUser();
 if (!user) {
  openAuth("login");
  return;
 }
 const errEl = document.getElementById("withdrawErr");
 if (errEl) errEl.textContent = "";
 openModal("withdrawModal");
 window.configureTransactionBankForm?.("withdraw", true);
}

async function submitWithdraw() {
 const user = getActiveUser();
 if (!user) return false;
 const amt = Number(document.getElementById("withdrawAmount")?.value || 0);
 const bank = window.getTransactionBankFields?.("withdraw", user) || {
  bankType: document.getElementById("withdrawBankType")?.value || "",
  accountNo: document.getElementById("withdrawAccountNumber")?.value || ""
 };
 const errEl = document.getElementById("withdrawErr");

 if (!bank.bankType || !bank.accountNo) {
  if (errEl) errEl.textContent = "Please enter a bank type and account number.";
  return false;
 }
 if ((Number(user.negativeAmount) || 0) > 0) {
  if (errEl) errEl.textContent = "Clear negative balance before withdrawing.";
  return false;
 }
 const activeOrders = Number(user.completedOrders) || 0;
 if (activeOrders < 30) {
  if (errEl) errEl.textContent = `Complete all 30/30 orders before withdrawing (${activeOrders}/30 completed).`;
  return false;
 }
 if (!Number.isFinite(amt) || amt < 1 || amt > (Number(user.balance) || 0)) {
  if (errEl) errEl.textContent = "Invalid or insufficient balance.";
  return false;
 }

 appState.txRequests = appState.txRequests || [];
 const requestId = "TX-" + Date.now().toString(36).toUpperCase();
 appState.txRequests.unshift({
  id: requestId,
  userId: user.id,
  userName: user.name,
  type: "withdraw",
  amount: Number(amt.toFixed(2)),
  originalAmount: Number(amt.toFixed(2)),
  approvedAmount: 0,
  method: `${bank.bankType} (${bank.accountNo})`,
  bankType: bank.bankType,
  accountNumber: bank.accountNo,
  status: "pending",
  createdAt: nowTimeStr(),
  decidedAt: ""
 });
 user.history = user.history || [];
 user.history.unshift({ ts: nowTimeStr(), text: `Withdraw requested: ${formatMoney(amt)} -> ${bank.bankType} (${bank.accountNo}) (Pending review)` });

 if (!window.__TB_SUPPRESS_TRANSACTION_SAVE__) saveState();
 closeModal("withdrawModal");
 syncAllUI();
 notifyPlatformEvent({
  id: `transaction-request:${requestId}`,
  title: "Withdrawal request",
  message: `${formatMoney(amt)} withdrawal request submitted for review.`,
  sound: "withdraw"
 });
 showCenterRoundedAlert("Withdrawal Submitted", `${formatMoney(amt)} withdrawal request recorded.`);
 return true;
}

function openBindBankModal() {
 const user = getActiveUser();
 if (!user) {
  openAuth("login");
  return;
 }
 const errEl = document.getElementById("bindBankErr");
 if (errEl) errEl.textContent = "";
 if (user.boundBank) {
  const bN = document.getElementById("bindBankName");
  const aN = document.getElementById("bindAccountName");
  const aNum = document.getElementById("bindAccountNumber");
  if (bN) bN.value = user.boundBank.bankName || "";
  if (aN) aN.value = user.boundBank.accountName || "";
  if (aNum) aNum.value = user.boundBank.accountNumber || "";
 }
 openModal("bindBankModal");
}

function submitBindBank() {
 const user = getActiveUser();
 if (!user) return;
 const bankName = (document.getElementById("bindBankName")?.value || "").trim();
 const accountName = (document.getElementById("bindAccountName")?.value || "").trim();
 const accountNumber = (document.getElementById("bindAccountNumber")?.value || "").trim();
 const errEl = document.getElementById("bindBankErr");

 if (!bankName || !accountName || !accountNumber) {
  if (errEl) errEl.textContent = "Please fill all bank details.";
  return;
 }
 user.boundBank = { bankName, accountName, accountNumber };
 user.history = user.history || [];
 user.history.unshift({ ts: nowTimeStr(), text: `Bound ${bankName} (${accountNumber})` });
 saveState();
 closeModal("bindBankModal");
 syncAllUI();
 showCenterRoundedAlert("Bank Bound", `${bankName} account saved.`);
}

const MAX_SOURCE_IMAGE_BYTES = 15 * 1024 * 1024;
const MAX_STORED_IMAGE_BYTES = 1024 * 1024;

function isSupportedChatImageSource(value) {
 return typeof value === "string"
  && (/^data:image\/[a-z0-9.+-]+;base64,/i.test(value) || /^https:\/\//i.test(value));
}

function normalizeChatMessage(message) {
 if (!message || typeof message !== "object" || Array.isArray(message)) return null;
 const normalized = { ...message };
 const storagePath = normalized.photoStoragePath
  || normalized.imageStoragePath
  || [normalized.image, normalized.imageUrl].find((value) =>
   typeof value === "string" && /^users\/[^/]+\/chat\/.+/.test(value)
  );
 if (typeof storagePath === "string" && storagePath) {
  normalized.photoStoragePath = storagePath;
 }
 const imageCandidates = [
  normalized.photoDataUrl,
  normalized.imageData,
  normalized.imageUrl,
  normalized.image,
  normalized.photoUrl
 ];
 const rawImageData = typeof normalized.imageData === "string"
  && /^[a-z0-9+/]+={0,2}$/i.test(normalized.imageData)
  ? `data:image/webp;base64,${normalized.imageData}`
  : "";
 const imageSource = imageCandidates.find(isSupportedChatImageSource) || rawImageData;
 if (imageSource) {
  if (imageSource.startsWith("data:image/")) normalized.photoDataUrl = imageSource;
  else normalized.imageUrl = imageSource;
 }
 if (normalized.photoDataUrl || normalized.imageUrl || normalized.photoStoragePath || normalized.type === "image") {
  normalized.type = "image";
 }
 return normalized;
}

function normalizeChatMessages(messages) {
 const list = Array.isArray(messages)
  ? messages
  : messages && typeof messages === "object"
   ? Object.keys(messages).sort((a, b) => Number(a) - Number(b)).map((key) => messages[key])
   : [];
 return list.map(normalizeChatMessage).filter(Boolean);
}

function getChatMessageImageSource(message) {
 const normalized = normalizeChatMessage(message);
 return normalized?.photoDataUrl || normalized?.imageUrl || "";
}

function renderChatMessageImage(message) {
 const normalized = normalizeChatMessage(message);
 const alt = escapeHtml(t("chat_image_alt"));
 if (normalized?.photoStoragePath && !getChatMessageImageSource(normalized)) {
  return `<img data-storage-path="${escapeHtml(normalized.photoStoragePath)}" class="chat-photo-img" alt="${alt}" tabindex="0" role="button" />`;
 }
 const imageSource = getChatMessageImageSource(normalized);
 if (imageSource) {
  return `<img src="${escapeHtml(imageSource)}" class="chat-photo-img" alt="${alt}" tabindex="0" role="button" />`;
 }
 return normalized?.type === "image" ? `<div>${escapeHtml(t("chat_photo_message"))}</div>` : "";
}

window.normalizeChatMessage = normalizeChatMessage;
window.normalizeChatMessages = normalizeChatMessages;

async function compressUploadImage(file, maxDimension = 1600, quality = 0.84) {
 if (!file || !/^image\//i.test(file.type || "")) {
  throw new Error("image_processing_failed");
 }
 if (file.size > MAX_SOURCE_IMAGE_BYTES) throw new Error("image_too_large");

 let image;
 let objectUrl = "";
 try {
  if (typeof createImageBitmap === "function") {
   image = await createImageBitmap(file);
  } else {
   objectUrl = URL.createObjectURL(file);
   image = await new Promise((resolve, reject) => {
    const element = new Image();
    element.onload = () => resolve(element);
    element.onerror = () => reject(new Error("image_processing_failed"));
    element.src = objectUrl;
   });
  }

  const scale = Math.min(1, maxDimension / Math.max(image.width, image.height));
  let width = Math.max(1, Math.round(image.width * scale));
  let height = Math.max(1, Math.round(image.height * scale));
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) throw new Error("image_processing_failed");
  for (let attempt = 0; attempt < 8; attempt++) {
   canvas.width = width;
   canvas.height = height;
   context.clearRect(0, 0, width, height);
   context.drawImage(image, 0, 0, width, height);
   const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/webp", Math.max(0.45, quality - attempt * 0.06)));
   if (!blob) throw new Error("image_processing_failed");
   if (blob.size <= MAX_STORED_IMAGE_BYTES) return blob;
   width = Math.max(1, Math.round(width * 0.8));
   height = Math.max(1, Math.round(height * 0.8));
  }
  throw new Error("image_too_large");
 } catch (error) {
  if (error?.message === "image_too_large" || error?.message === "image_processing_failed") throw error;
  throw new Error("image_processing_failed");
 } finally {
  if (typeof image?.close === "function") image.close();
  if (objectUrl) URL.revokeObjectURL(objectUrl);
 }
}

function firebaseStorage() {
 return window.TB_FIREBASE_STORAGE || null;
}

async function uploadPrivateImage(uid, folder, blob) {
 const storage = firebaseStorage();
 if (!storage || !uid || !blob) throw new Error("image_upload_failed");
 const fileName = `${Date.now()}-${makePlatformEventId("IMG").replace(/[^a-zA-Z0-9-]/g, "")}.webp`;
 const path = `users/${uid}/${folder}/${fileName}`;
 await storage.ref(path).put(blob, { contentType: blob.type || "image/webp" });
 return path;
}

function renderStoredImages(root = document) {
 const storage = firebaseStorage();
 if (!storage) return;
 root.querySelectorAll("img[data-storage-path]").forEach((image) => {
  const path = image.dataset.storagePath;
  if (!path || image.dataset.storageLoading === "1" || image.dataset.storageLoaded === path) return;
  image.dataset.storageLoading = "1";
  storage.ref(path).getDownloadURL().then((url) => {
   if (image.isConnected && image.dataset.storagePath === path) {
    image.src = url;
    image.dataset.storageLoaded = path;
    delete image.dataset.previewUserId;
   }
  }).catch((error) => {
   console.error("Could not load a private image:", error);
   if (image.isConnected) image.alt = t("image_load_failed");
  }).finally(() => {
   delete image.dataset.storageLoading;
  });
 });
}

function displayImageUploadError(error, fallbackKey = "image_processing_failed") {
 const key = ["image_too_large", "image_processing_failed", "image_upload_failed"].includes(error?.message)
  ? error.message
  : fallbackKey;
 showCenterRoundedAlert(t("image_upload_title"), t(key), true);
}

function blobToDataUrl(blob) {
 return new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(String(reader.result || ""));
  reader.onerror = () => reject(new Error("image_processing_failed"));
  reader.readAsDataURL(blob);
 });
}

async function handleProfilePhotoUpload(event) {
 const input = event?.target;
 const user = getActiveUser();
 const file = input?.files?.[0];
 if (!user || !file) return;
 const avatarImage = document.getElementById("profileAvatarImg");
 const avatarPlaceholder = document.getElementById("profileAvatar");
 const previewUrl = URL.createObjectURL(file);
 const previousAvatarDataUrl = user.avatarDataUrl;
 const previousAvatarStoragePath = user.avatarStoragePath;
 let persistedPreview = false;
 if (avatarImage && avatarPlaceholder) {
  avatarImage.src = previewUrl;
  avatarImage.dataset.previewUserId = String(user.id);
  avatarImage.classList.remove("hidden");
  avatarPlaceholder.classList.add("hidden");
 }
 try {
  const blob = await compressUploadImage(file, 640);
  if (getActiveUser() !== user || !avatarImage?.isConnected || avatarImage.src !== previewUrl) return;
  const dataUrl = await blobToDataUrl(blob);
  if (getActiveUser() !== user || avatarImage.src !== previewUrl) return;
  user.avatarDataUrl = dataUrl;
  delete user.avatarStoragePath;
  if (saveState() === false) throw new Error("image_upload_failed");
  persistedPreview = true;
  syncUserUI();

  if (user.firebaseUid) {
   try {
    const storagePath = await uploadPrivateImage(user.firebaseUid, "profile", blob);
    if (getActiveUser() === user && user.avatarDataUrl === dataUrl) {
     user.avatarStoragePath = storagePath;
     delete user.avatarDataUrl;
     if (saveState() === false) {
      user.avatarDataUrl = dataUrl;
      delete user.avatarStoragePath;
      throw new Error("image_upload_failed");
     }
     syncUserUI();
    }
   } catch (error) {
    displayImageUploadError(error, "image_upload_failed");
   }
  }
 } catch (error) {
  if (!persistedPreview && getActiveUser() === user) {
   if (previousAvatarDataUrl) user.avatarDataUrl = previousAvatarDataUrl;
   else delete user.avatarDataUrl;
   if (previousAvatarStoragePath) user.avatarStoragePath = previousAvatarStoragePath;
   else delete user.avatarStoragePath;
   syncUserUI();
  }
  displayImageUploadError(error, "image_processing_failed");
 } finally {
  URL.revokeObjectURL(previewUrl);
  if (input) input.value = "";
 }
}

async function copyInviteCode() {
 const user = getActiveUser();
 if (!user) return;
 try {
  if (typeof navigator.clipboard?.writeText !== "function") {
   throw new Error("Clipboard access is unavailable in this browser.");
  }
  await navigator.clipboard.writeText(user.inviteCode || "");
 } catch (error) {
  showCenterRoundedAlert("Copy failed", formatPlatformOperationError(error), true);
  return false;
 }
 showCenterRoundedAlert("Copied", `Invite code ${user.inviteCode} copied.`);
 return true;
}

async function copyPlatformLink() {
 const linkText = document.getElementById("platformShareLinkText")?.textContent || window.location.href;
 try {
  if (typeof navigator.clipboard?.writeText !== "function") {
   throw new Error("Clipboard access is unavailable in this browser.");
  }
  await navigator.clipboard.writeText(linkText);
 } catch (error) {
  showCenterRoundedAlert("Copy failed", formatPlatformOperationError(error), true);
  return false;
 }
 showCenterRoundedAlert("Copied", "Platform link copied.");
 return true;
}

function isNativeAppContext() {
 const capacitor = window.Capacitor;
 if (typeof capacitor?.isNativePlatform === "function" && capacitor.isNativePlatform()) return true;
 if (capacitor?.getPlatform?.() && capacitor.getPlatform() !== "web") return true;
 if (window.navigator?.standalone === true
  || window.matchMedia?.("(display-mode: standalone)")?.matches === true) return true;
 const userAgent = window.navigator?.userAgent || "";
 const iosEmbeddedWebView = /iPad|iPhone|iPod/i.test(userAgent)
  && !/(Safari|CriOS|FxiOS|EdgiOS|OPiOS)/i.test(userAgent);
 return window.location.protocol === "capacitor:"
  || /\bwv\b/i.test(userAgent)
  || iosEmbeddedWebView;
}

function isIosDevice() {
 const userAgent = window.navigator?.userAgent || "";
 const platform = window.navigator?.platform || "";
 return /iPad|iPhone|iPod/i.test(userAgent)
  || (platform === "MacIntel" && Number(window.navigator?.maxTouchPoints) > 1);
}

function isAndroidDevice() {
 return window.Capacitor?.getPlatform?.() === "android"
  || /Android/i.test(window.navigator?.userAgent || "");
}

function updateProfileAppDownloadVisibility() {
 const action = document.querySelector(".profile-download-action");
 if (action) action.classList.toggle("hidden", isNativeAppContext());
 const iosGuidance = document.getElementById("iosInstallGuidance");
 if (iosGuidance) iosGuidance.classList.toggle("hidden", !isIosDevice() || isNativeAppContext());
}

function registerApkDownloadFailureListener(nativeInstaller) {
 if (window.__tbApkDownloadFailureListenerRegistered
  || typeof nativeInstaller?.addListener !== "function") return;
 window.__tbApkDownloadFailureListenerRegistered = true;
 nativeInstaller.addListener("apkDownloadFailed", (event) => {
  showCenterRoundedAlert(
   t("app_download_unavailable_title"),
   event?.message || t("app_download_unavailable_message"),
   true
  );
 }).catch((error) => console.warn("Could not listen for APK download errors:", error));
}

function downloadPlatformApp() {
 if (isNativeAppContext()) return false;
 if (isIosDevice()) {
  void showPlatformDialog({
   type: "alert",
   title: t("ios_install_title"),
   message: t("ios_install_message")
  });
  return true;
 }
 const capacitor = window.Capacitor;
 const nativeInstaller = capacitor?.Plugins?.ApkInstaller;
 if (typeof nativeInstaller?.downloadAndInstall === "function") {
  registerApkDownloadFailureListener(nativeInstaller);
  nativeInstaller.downloadAndInstall()
   .then((result) => {
    if (result?.status === "download_started") {
     showPlatformToast("Download started", "Android will open the installer when the APK is ready.");
    }
   })
   .catch((error) => {
    showCenterRoundedAlert(
     t("app_download_unavailable_title"),
     error?.message || t("app_download_unavailable_message"),
     true
    );
   });
  return true;
 }

 const link = document.createElement("a");
 const downloadOrigin = window.location.protocol === "file:"
  || window.location.protocol === "capacitor:"
  || !window.location.origin
  || window.location.origin === "null"
  ? "https://tripbookingapp.com"
  : window.location.origin;
 link.href = new URL("/tripbook.apk", downloadOrigin).href;
 link.download = "tripbook.apk";
 link.rel = "noopener";
 document.body.appendChild(link);
 link.click();
 link.remove();
 return true;
}

const PLATFORM_GITHUB_REPOSITORY = "marywhat073-cyber/trip-booking-platform";
const PLATFORM_UPDATE_CHECK_INTERVAL_MS = 30 * 60 * 1000;
let latestPlatformUpdate = null;
let platformUpdateCheckPromise = null;
let lastPlatformUpdateCheckAt = 0;

function comparePlatformVersions(left, right) {
 const parse = (value) => {
  const match = String(value || "").trim().replace(/^v/i, "").match(/^(\d+)\.(\d+)\.(\d+)(?:[-+].*)?$/);
  return match ? match.slice(1).map(Number) : null;
 };
 const a = parse(left);
 const b = parse(right);
 if (!a || !b) return 0;
 for (let index = 0; index < 3; index += 1) {
  if (a[index] !== b[index]) return a[index] > b[index] ? 1 : -1;
 }
 return 0;
}

function isTrustedGitHubApkUrl(value, assetName) {
 try {
  const url = new URL(value);
  const expectedPrefix = `/${PLATFORM_GITHUB_REPOSITORY}/releases/download/`;
  return url.protocol === "https:"
   && url.hostname === "github.com"
   && !url.search
   && !url.hash
   && url.pathname.startsWith(expectedPrefix)
   && url.pathname.endsWith(`/${assetName}`);
 } catch {
  return false;
 }
}

function renderPlatformUpdateBanner() {
 const banner = document.getElementById("appUpdateBanner");
 const message = document.getElementById("appUpdateMessage");
 if (!banner || !message) return;
 const dismissedVersion = readLocalStorageItem("tb_dismissed_app_update") || "";
 if (!latestPlatformUpdate || dismissedVersion === latestPlatformUpdate.version) {
  banner.classList.add("hidden");
  return;
 }
 message.textContent = t("update_available").replace("{version}", latestPlatformUpdate.version);
 banner.classList.remove("hidden");
}

async function checkForPlatformUpdate(force = false) {
 if (platformUpdateCheckPromise) return platformUpdateCheckPromise;
 if (!force && Date.now() - lastPlatformUpdateCheckAt < PLATFORM_UPDATE_CHECK_INTERVAL_MS) {
  return Boolean(latestPlatformUpdate);
 }
 lastPlatformUpdateCheckAt = Date.now();
 platformUpdateCheckPromise = (async () => {
  const localResponse = await fetch(new URL("app-version.json", document.baseURI), { cache: "no-store" });
  if (!localResponse.ok) throw new Error(`Local version metadata returned HTTP ${localResponse.status}.`);
  const localMetadata = await localResponse.json();
  const repository = String(localMetadata.githubRepository || "");
  const expectedEndpoint = `https://api.github.com/repos/${PLATFORM_GITHUB_REPOSITORY}/releases?per_page=100`;
  if (repository !== PLATFORM_GITHUB_REPOSITORY
   || localMetadata.githubReleaseApiUrl !== expectedEndpoint
   || !/^\d+\.\d+\.\d+/.test(String(localMetadata.version || ""))) {
   throw new Error("Local app version metadata is invalid.");
  }

  const endpoint = localMetadata.githubReleaseApiUrl;
  const controller = typeof AbortController === "function" ? new AbortController() : null;
  const timeout = controller ? setTimeout(() => controller.abort(), 8000) : null;
  let response;
  try {
   response = await fetch(endpoint, {
    cache: "no-store",
    headers: { Accept: "application/vnd.github+json" },
    ...(controller ? { signal: controller.signal } : {})
   });
  } finally {
   if (timeout !== null) clearTimeout(timeout);
  }
  if (response.status === 404) {
   latestPlatformUpdate = null;
   renderPlatformUpdateBanner();
   return false;
  }
  if (!response.ok) throw new Error(`GitHub release check returned HTTP ${response.status}.`);
  const releases = await response.json();
  if (!Array.isArray(releases)) throw new Error("GitHub returned an invalid releases list.");
  const release = releases.find((item) => !item?.draft && !item?.prerelease);
  if (!release) {
   latestPlatformUpdate = null;
   renderPlatformUpdateBanner();
   return false;
  }
  const version = String(release.tag_name || "").replace(/^v/i, "");
  if (!/^\d+\.\d+\.\d+/.test(version) || comparePlatformVersions(version, localMetadata.version) <= 0) {
   latestPlatformUpdate = null;
   renderPlatformUpdateBanner();
   return false;
  }
  const assetName = String(localMetadata.apkAssetName || "tripbook.apk");
  const apkAsset = Array.isArray(release.assets)
   ? release.assets.find((asset) => asset?.name === assetName
    && isTrustedGitHubApkUrl(asset.browser_download_url, assetName))
   : null;
  latestPlatformUpdate = {
   version,
   releaseUrl: `https://github.com/${PLATFORM_GITHUB_REPOSITORY}/releases/latest`,
   apkUrl: apkAsset ? apkAsset.browser_download_url : ""
  };
  renderPlatformUpdateBanner();
  return true;
 })().catch((error) => {
  console.warn("GitHub app update check could not complete:", error?.message || error);
  return false;
 }).finally(() => {
  platformUpdateCheckPromise = null;
 });
 return platformUpdateCheckPromise;
}

function dismissPlatformUpdate() {
 if (latestPlatformUpdate) {
  writeLocalStorageItem("tb_dismissed_app_update", latestPlatformUpdate.version);
 }
 renderPlatformUpdateBanner();
}

async function updatePlatformApp() {
 if (!latestPlatformUpdate) {
  await checkForPlatformUpdate(true);
 }
 const update = latestPlatformUpdate;
 if (!update) return false;

 if (isIosDevice() || window.Capacitor?.getPlatform?.() === "ios") {
  const shouldReload = await showPlatformDialog({
   type: "confirm",
   title: t("ios_install_title"),
   message: t("ios_install_message"),
   confirmLabel: t("update_now")
  });
  if (shouldReload) {
   const url = new URL(window.location.href);
   url.searchParams.set("_tb_update", update.version);
   window.location.replace(url.href);
  }
  return Boolean(shouldReload);
 }

 if (isAndroidDevice()) {
  if (!update.apkUrl) {
   const openRelease = await showPlatformDialog({
    type: "confirm",
    title: t("app_download_unavailable_title"),
    message: t("update_apk_missing"),
    confirmLabel: t("update_open_release")
   });
   if (openRelease) window.location.assign(update.releaseUrl);
   return false;
  }
  const nativeInstaller = window.Capacitor?.Plugins?.ApkInstaller;
  if (typeof nativeInstaller?.downloadAndInstall !== "function") {
   window.location.assign(update.apkUrl);
   return true;
  }
  registerApkDownloadFailureListener(nativeInstaller);
  try {
   const result = await nativeInstaller.downloadAndInstall({ url: update.apkUrl });
   if (result?.status === "download_started") {
    showPlatformToast(t("update_now"), `Downloading Trip Booking ${update.version}. Android will ask you to confirm installation.`);
   }
   return true;
  } catch (error) {
   console.error("Android app update could not start:", error?.message || error);
   showCenterRoundedAlert(t("app_download_unavailable_title"), error?.message || t("update_failed"), true);
   return false;
  }
 }

 if (isAndroidDevice() && update.apkUrl) {
  window.location.assign(update.apkUrl);
  return true;
 }
 const url = new URL(window.location.href);
 url.searchParams.set("_tb_update", update.version);
 window.location.replace(url.href);
 return true;
}

window.checkForPlatformUpdate = checkForPlatformUpdate;
window.updatePlatformApp = updatePlatformApp;
window.dismissPlatformUpdate = dismissPlatformUpdate;

function syncChatMessage(user, message) {
 const append = window.TB_APPEND_SCOPED_CHAT_MESSAGE;
 const uid = String(user?.firebaseUid || "");
 if (!uid || typeof append !== "function") return;
 Promise.resolve()
  .then(() => append(uid, message))
  .catch((error) => {
   console.warn("Customer Service message sync failed:", error?.code || error);
   showPlatformToast("Message saved locally", "Cloud sync needs attention.");
  });
}

function appendChatMessageLocally(user, message) {
 if (!user?.id || !message?.id) return false;
 appState.messages = appState.messages || {};
 const thread = Array.isArray(appState.messages[user.id]) ? appState.messages[user.id] : [];
 if (thread.some((item) => item?.id === message.id)) return false;
 appState.messages[user.id] = thread;
 thread.push(message);
 if (saveState() === false) {
  thread.pop();
  showCenterRoundedAlert("Message not saved", "Could not save the message on this device.", true);
  return false;
 }
 syncChatMessage(user, message);
 return true;
}

function sendSupportMessage(messageText = "") {
 const user = getActiveUser();
 if (!user) {
  openAuth("login");
  return;
 }
 if (user.banned) enforceBannedAccountLock(user);
 const input = document.getElementById("supportInput");
 const text = String(messageText || input?.value || "").trim();
 if (!text) return;

 const message = { id: makePlatformEventId("MSG"), sender: "user", text, time: nowTimeStr() };
 if (!appendChatMessageLocally(user, message)) return;
 if (input) {
  input.value = "";
  input.style.height = "auto";
 }
 renderSupportMessages();
 if (isAdminLoggedIn) renderAdminCsMessages();
 if (isAdminLoggedIn) {
  notifyPlatformEvent({
   id: `admin-message:${message.id}`,
   title: "New Customer Service message",
   message: `${user.name}: ${text.slice(0, 100)}`,
   sound: "message",
   onClick: () => {
    activeAdminCsUserId = user.id;
    showPage("adminPage");
    switchAdminTab("cs");
    renderAdminCsAll();
   }
  });
 }
}

function renderSupportMessages() {
 const box = document.getElementById("supportMessages");
 if (!box) return;
 const user = getActiveUser();
 if (!user) {
  box.innerHTML = `<div class="small muted" style="text-align:center;margin:auto">${escapeHtml(t("cs_login_prompt"))}</div>`;
  return;
 }
 const list = normalizeChatMessages(appState.messages[user.id] || []);
 box.innerHTML = list.map((m) => `
  <div class="chat-msg ${m.sender === "admin" ? "admin" : "user"}">
   ${renderChatMessageImage(m)}
   ${m.text ? `<div>${escapeHtml(m.text)}</div>` : ""}
   <div class="chat-meta">${escapeHtml(m.time || "")}</div>
  </div>
 `).join("");
 renderStoredImages(box);
 box.scrollTop = box.scrollHeight;
}

let activeChatImage = null;
let chatImageLongPressTimer = 0;
let ignoreNextChatImageClick = false;

async function openChatImageLightbox(image) {
 const lightbox = document.getElementById("chatImageLightbox");
 const preview = document.getElementById("chatImageLightboxImage");
 if (!lightbox || !preview || !image) return;
 activeChatImage = null;
 let src = image.currentSrc || image.src;
 if (!src && image.dataset.storagePath) {
  const storage = firebaseStorage();
  if (!storage) {
   showPlatformToast(t("chat_image_alt"), t("image_load_failed"));
   return;
  }
  try {
   src = await storage.ref(image.dataset.storagePath).getDownloadURL();
  } catch (error) {
   console.error("Could not load a private chat image:", error);
   showPlatformToast(t("chat_image_alt"), t("image_load_failed"));
   return;
  }
 }
 if (!src) {
  showPlatformToast(t("chat_image_alt"), t("image_load_failed"));
  return;
 }
 activeChatImage = image;
 preview.onerror = () => {
  showPlatformToast(t("chat_image_alt"), t("image_load_failed"));
  closeChatImageLightbox();
 };
 preview.src = src;
 lightbox.classList.remove("hidden");
 document.body.classList.add("chat-image-viewer-open");
}

function closeChatImageLightbox(event) {
 event?.stopPropagation();
 document.getElementById("chatImageLightbox")?.classList.add("hidden");
 const preview = document.getElementById("chatImageLightboxImage");
 if (preview) {
  preview.onerror = null;
  preview.removeAttribute("src");
 }
 document.body.classList.remove("chat-image-viewer-open");
 activeChatImage = null;
}

function hideChatImageContextMenu() {
 document.getElementById("chatImageContextMenu")?.classList.add("hidden");
 if (document.getElementById("chatImageLightbox")?.classList.contains("hidden")) {
  activeChatImage = null;
 }
}

function showChatImageContextMenu(image, x, y) {
 const menu = document.getElementById("chatImageContextMenu");
 if (!menu || !image) return;
 activeChatImage = image;
 menu.classList.remove("hidden");
 const rect = menu.getBoundingClientRect();
 menu.style.left = `${Math.max(8, Math.min(x, window.innerWidth - rect.width - 8))}px`;
 menu.style.top = `${Math.max(8, Math.min(y, window.innerHeight - rect.height - 8))}px`;
}

async function saveChatImage() {
 const image = activeChatImage;
 if (!image?.src) return;
 const src = image.currentSrc || image.src;
 try {
  const response = await fetch(src);
  if (!response.ok) throw new Error(`Image download returned ${response.status}`);
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  const extension = blob.type === "image/png" ? "png" : blob.type === "image/jpeg" ? "jpg" : "webp";
  link.download = `trip-chat-image-${Date.now()}.${extension}`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 30000);
  showPlatformToast(t("chat_image_save"), t("chat_image_saved_message"));
 } catch (error) {
  console.warn("Could not save chat image:", error);
  window.open(src, "_blank", "noopener");
  showPlatformToast(t("chat_image_save_failed_title"), t("chat_image_save_fallback"));
 }
 hideChatImageContextMenu();
}

async function copyChatImage() {
 const image = activeChatImage;
 if (!image?.src) return;
 try {
  if (!navigator.clipboard?.write || typeof ClipboardItem !== "function") {
   throw new Error("Image clipboard access is not supported in this browser.");
  }
  const response = await fetch(image.currentSrc || image.src);
  if (!response.ok) throw new Error(`Image download returned ${response.status}`);
  const source = await response.blob();
  const bitmap = await createImageBitmap(source);
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  canvas.getContext("2d").drawImage(bitmap, 0, 0);
  bitmap.close();
  const png = await new Promise((resolve, reject) => {
   canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("Could not prepare image for clipboard.")), "image/png");
  });
  await navigator.clipboard.write([new ClipboardItem({ "image/png": png })]);
  showPlatformToast(t("chat_image_copy"), t("chat_image_copied"));
 } catch (error) {
  console.warn("Could not copy chat image:", error);
  showPlatformToast(t("chat_image_copy_failed_title"), t("chat_image_copy_fallback"));
 }
 hideChatImageContextMenu();
}

document.addEventListener("click", (event) => {
 const image = event.target.closest?.(".chat-photo-img");
 if (image) {
  if (ignoreNextChatImageClick) {
   ignoreNextChatImageClick = false;
   return;
  }
  hideChatImageContextMenu();
  openChatImageLightbox(image);
  return;
 }
 if (!event.target.closest?.("#chatImageContextMenu")) hideChatImageContextMenu();
});
document.addEventListener("contextmenu", (event) => {
 const image = event.target.closest?.(".chat-photo-img");
 if (!image) return;
 event.preventDefault();
 showChatImageContextMenu(image, event.clientX, event.clientY);
});
document.addEventListener("pointerdown", (event) => {
 const image = event.target.closest?.(".chat-photo-img");
 if (!image || event.pointerType !== "touch") return;
 clearTimeout(chatImageLongPressTimer);
 chatImageLongPressTimer = window.setTimeout(() => {
  ignoreNextChatImageClick = true;
  showChatImageContextMenu(image, event.clientX, event.clientY);
  window.setTimeout(() => { ignoreNextChatImageClick = false; }, 1200);
 }, 600);
});
["pointerup", "pointercancel", "pointermove"].forEach((type) => {
 document.addEventListener(type, () => clearTimeout(chatImageLongPressTimer), { passive: true });
});
document.addEventListener("keydown", (event) => {
 if (event.key === "Escape") {
  closeChatImageLightbox();
  hideChatImageContextMenu();
 }
 if ((event.key === "Enter" || event.key === " ") && event.target.matches?.(".chat-photo-img")) {
  event.preventDefault();
  openChatImageLightbox(event.target);
 }
});
document.addEventListener("click", (event) => {
 const button = event.target.closest?.("[data-admin-message-action]");
 if (!button) return;
 const action = button.dataset.adminMessageAction;
 const messageId = button.dataset.messageId;
 if (action === "edit") editAdminCsMessage(messageId);
 if (action === "delete") deleteAdminCsMessage(messageId);
});

function openSupportConversation() {
 document.getElementById("supportChatStart")?.classList.add("hidden");
 document.getElementById("supportMessages")?.classList.remove("hidden");
 document.getElementById("supportComposer")?.classList.remove("hidden");
}

function startCustomerServiceChat() {
 const user = getActiveUser();
 if (!user) {
  openAuth("login");
  return;
 }

 const messages = appState.messages[user.id] || (appState.messages[user.id] = []);
 if (messages.length === 0 && !user.banned) {
  messages.push({
   id: `support-welcome:${user.id}`,
   sender: "admin",
   text: t("cs_welcome_greeting"),
   time: nowTimeStr()
  });
  saveState();
 }

 openSupportConversation();
 renderSupportMessages();
}

function handleComposerKeydown(e, role) {
 if (e.isComposing || e.key !== "Enter" || e.shiftKey) return;
 e.preventDefault();
 if (role === "user") sendSupportMessage();
 else sendAdminCsMessage();
}

function handleComposerTyping(_role, textareaEl) {
 if (!textareaEl) return;
 textareaEl.style.height = "auto";
 textareaEl.style.height = Math.min(120, textareaEl.scrollHeight) + "px";
}

function openSupportFromSuspension() {
 showPage("supportPage");
}

function toggleBankPicker(role) {
 const boxId = role === "admin" ? "adminBankPickerBox" : "userBankPickerBox";
 const box = document.getElementById(boxId);
 if (!box) return;
 if (!box.classList.contains("hidden")) {
  box.classList.add("hidden");
  return;
 }
 const accounts = appState.adminBankAccounts || [];
 if (!accounts.length) {
  box.innerHTML = `<div class="small muted">No bank accounts configured yet.</div>`;
 } else {
  box.innerHTML = accounts.map((acc) => `
   <div class="bank-picker-item">
    <div>
     <strong>${escapeHtml(acc.providerName)}</strong> (${escapeHtml(acc.category)})<br/>
     <span class="small muted">${escapeHtml(acc.holderName)} · ${escapeHtml(acc.accountNumber)}</span>
    </div>
    <button type="button" class="btn btn-primary btn-xs" onclick="insertBankCardToChat('${role}', '${acc.id}')">Send</button>
   </div>
  `).join("");
 }
 box.classList.remove("hidden");
}

function insertBankCardToChat(role, accId) {
 const acc = (appState.adminBankAccounts || []).find((a) => a.id === accId);
 if (!acc) return;
 const msgText = `[Bank Account] ${acc.providerName} (${acc.category}) — ${acc.holderName} | ${acc.accountNumber}`;
 if (role === "admin") {
  if (!activeAdminCsUserId) {
   showCenterRoundedAlert("Customer Service", "Select an existing customer conversation first.", true);
   return;
  }
  const targetUserId = String(activeAdminCsUserId);
  if (!appendAdminCsMessageToUser(targetUserId, msgText)) return;
  document.getElementById("adminBankPickerBox")?.classList.add("hidden");
  renderAdminCsMessages();
 } else {
  const user = getActiveUser();
  if (!user) return;
  const message = { id: makePlatformEventId("MSG"), sender: "user", text: msgText, time: nowTimeStr() };
  if (!appendChatMessageLocally(user, message)) return;
  document.getElementById("userBankPickerBox")?.classList.add("hidden");
  if (typeof window.syncAllUI === "function") window.syncAllUI();
  renderSupportMessages();
  }
}

async function createChatPhotoMessage(role, file) {
 const blob = await compressUploadImage(file, 1024, 0.78);
 return {
  id: makePlatformEventId("MSG"),
  sender: role === "admin" ? "admin" : "user",
  text: "",
  type: "image",
  photoDataUrl: await blobToDataUrl(blob),
  time: nowTimeStr()
 };
}

function setChatPhotoUploadState(role, uploading) {
 const isAdmin = role === "admin";
 const input = document.getElementById(isAdmin ? "adminCsPhotoInput" : "supportPhotoInput");
 const status = document.getElementById(isAdmin ? "adminCsPhotoStatus" : "supportPhotoStatus");
 const composer = isAdmin
  ? document.getElementById("adminCsInput")?.closest(".admin-cs-composer")
  : document.getElementById("supportComposer");
 const attachButton = document.querySelector(isAdmin ? ".admin-cs-photo-button" : "#supportComposer .support-attach-button");
 if (status) {
  status.textContent = uploading ? t("chat_image_sending") : "";
  status.classList.toggle("hidden", !uploading);
 }
 if (input) {
  input.disabled = uploading;
  if (uploading) input.dataset.uploading = "1";
  else delete input.dataset.uploading;
 }
 if (attachButton) attachButton.disabled = uploading;
 if (composer) {
  if (uploading) composer.setAttribute("aria-busy", "true");
  else composer.removeAttribute("aria-busy");
 }
}

async function persistChatPhotoMessage(user, role, file) {
 const previousMessages = normalizeChatMessages(appState.messages[user.id] || []);
 const message = await createChatPhotoMessage(role, file);
 appState.messages[user.id] = [...previousMessages, message];
 if (saveState() === false) {
  appState.messages[user.id] = previousMessages;
  throw new Error("image_upload_failed");
 }

 let writePromise;
 try {
  writePromise = user.firebaseUid && typeof window.TB_APPEND_SCOPED_CHAT_MESSAGE === "function"
   ? window.TB_APPEND_SCOPED_CHAT_MESSAGE(user.firebaseUid, message)
   : typeof window.TB_FLUSH_SCOPED_FIREBASE_WRITES === "function"
    ? window.TB_FLUSH_SCOPED_FIREBASE_WRITES()
    : Promise.resolve();
 } catch (error) {
  writePromise = Promise.reject(error);
 }

 let timeoutId;
 const timeout = new Promise((_, reject) => {
  timeoutId = window.setTimeout(() => reject(new Error("image_upload_failed")), 10000);
 });
 Promise.race([Promise.resolve(writePromise), timeout])
  .catch((error) => {
   console.error("Could not sync chat photo message:", error);
   showPlatformToast(t("image_upload_title"), t("image_upload_failed"));
  })
  .finally(() => window.clearTimeout(timeoutId));

 return message;
}

async function handleChatPhotoUpload(event, role) {
 const input = event?.target;
 const file = input?.files?.[0];
 if (input?.dataset.uploading === "1") return;
 if (!file) {
  if (input) input.value = "";
  return;
 }
 if (role === "user" && !requireAuthenticatedUser()) {
  input.value = "";
  return;
 }
 if (role === "admin" && !isAdminLoggedIn) {
  input.value = "";
  return;
 }
 const user = role === "admin"
  ? appState.users.find((item) => item.id === activeAdminCsUserId)
  : getActiveUser();
 if (!user) {
  input.value = "";
  displayImageUploadError(new Error("image_upload_failed"), "image_upload_failed");
  return;
 }
 setChatPhotoUploadState(role, true);
 try {
  const message = await persistChatPhotoMessage(user, role, file);
  if (typeof window.syncAllUI === "function") window.syncAllUI();
  if (role === "admin") {
   renderAdminCsMessages();
   if (currentSessionUserId === user.id) renderSupportMessages();
  } else {
   renderSupportMessages();
   if (isAdminLoggedIn) {
    renderAdminCsList();
    if (activeAdminCsUserId === user.id) renderAdminCsMessages();
    notifyPlatformEvent({
     id: `admin-message:${message.id}`,
     title: "New Customer Service message",
     message: `${user.name}: ${t("chat_photo_message")}`,
     sound: "message",
     onClick: () => {
      activeAdminCsUserId = user.id;
      showPage("adminPage");
      switchAdminTab("cs");
      renderAdminCsAll();
     }
    });
   }
  }
 } catch (error) {
  displayImageUploadError(error, "image_upload_failed");
 } finally {
  if (input) input.value = "";
  setChatPhotoUploadState(role, false);
 }
}

async function handleSupportPhotoUpload(event) {
 const input = event?.target;
 const file = input?.files?.[0];
 if (input?.dataset.uploading === "1") return;
 if (!file) return;
 if (!requireAuthenticatedUser()) {
  input.value = "";
  return;
 }
 if (document.getElementById("supportComposer")?.classList.contains("hidden")) {
  input.value = "";
  return;
 }
 const user = getActiveUser();
 if (!user) {
  input.value = "";
  return;
 }
 setChatPhotoUploadState("user", true);
 try {
  const message = await persistChatPhotoMessage(user, "user", file);
  renderSupportMessages();
  if (isAdminLoggedIn) {
   renderAdminCsList();
   if (activeAdminCsUserId === user.id) renderAdminCsMessages();
   notifyPlatformEvent({
    id: `admin-message:${message.id}`,
    title: "New Customer Service message",
    message: `${user.name}: ${t("chat_photo_message")}`,
    sound: "message",
    onClick: () => {
     activeAdminCsUserId = user.id;
     showPage("adminPage");
     switchAdminTab("cs");
     renderAdminCsAll();
    }
   });
  }
 } catch (error) {
  displayImageUploadError(error, "image_upload_failed");
 } finally {
  if (input) input.value = "";
  setChatPhotoUploadState("user", false);
 }
}

function syncAdminVisibility() {
  const entryGate = document.getElementById("adminEntryGate");
  const verificationBox = document.getElementById("adminVerificationBox");
  const entryLoginButton = document.getElementById("adminEntryLoginButton");
  const consoleEl = document.getElementById("adminConsole");
  const awaitingSecondFactor = !isAdminLoggedIn && adminAuthFlowActive && Boolean(pendingAdminAuthUser);
  const showEntryGate = !isAdminLoggedIn && (awaitingSecondFactor || isAdminPortalHostname());
  entryGate?.classList.toggle("hidden", !showEntryGate);
  verificationBox?.classList.toggle("hidden", !awaitingSecondFactor);
  entryLoginButton?.classList.toggle("hidden", !isAdminPortalHostname() || awaitingSecondFactor || isAdminLoggedIn);
  consoleEl?.classList.toggle("hidden", !isAdminLoggedIn);
}
function showAdminSecondFactor(firebaseUser) {
 isAdminLoggedIn = false;
 window.TB_DISCONNECT_SCOPED_USER?.();
 pendingAdminAuthUser = firebaseUser;
 adminAuthFlowActive = true;
 const entryMessage = document.getElementById("adminEntryMessage");
 if (entryMessage) entryMessage.textContent = "Enter the staff authorization code to continue.";//
 const pinInput = document.getElementById("adminPinInput");
 if (pinInput) {
  pinInput.value = "";
  pinInput.focus();
 }
 clearAdminPinError();
 closeModal("authModal");
 showPage("adminPage");
 syncAdminVisibility();
}

function handleAdminPermissionDenied(error) {
 const code = String(error?.code || "").toLowerCase().replace(/_/g, "-");
 const message = String(error?.message || "").toLowerCase();
 const permissionDenied = code === "permission-denied" ||
  code.endsWith("/permission-denied") ||
  message.includes("permission_denied") ||
  message.includes("permission-denied");
 const firebaseUser = window.TB_FIREBASE_AUTH?.currentUser;
 if (!permissionDenied || !firebaseUser || !isAdminLoginUser(firebaseUser)) return false;
 showAdminSecondFactor(firebaseUser);
 return true;
}

function clearAdminPinError() {
 const errEl = document.getElementById("adminPinErr");
 if (errEl) errEl.textContent = "";
}

async function verifyAdminAccessCode() {
 const auth = window.TB_FIREBASE_AUTH;
 const firebaseUser = pendingAdminAuthUser || auth?.currentUser;
 const pinInput = document.getElementById("adminPinInput");
 const errEl = document.getElementById("adminPinErr");
 if (errEl) errEl.textContent = "";
 if (!firebaseUser || !isAdminLoginUser(firebaseUser) || auth?.currentUser?.uid !== firebaseUser.uid) {
  if (errEl) errEl.textContent = "Sign in with the authorized staff account first.";
  return;
 }
 try {
  await setFirebaseUserSession(firebaseUser, false);
  pendingAdminAuthUser = null;
  adminAuthFlowActive = false;
  if (pinInput) pinInput.value = "";
  syncAdminVisibility();
  focusAdminUsersTable();
 } catch (error) {
  console.error("Admin session activation failed:", error?.code || error);
  if (errEl) errEl.textContent = error?.message || "Admin session activation failed. Please try again.";
 } finally {
  if (pinInput) pinInput.value = "";
 }
}

async function cancelAdminLogin() {
 const auth = window.TB_FIREBASE_AUTH;
 try {
  if (auth?.currentUser) await auth.signOut();
 } catch (error) {
  console.error("Could not cancel the admin sign-in:", error?.code || error);
  const errEl = document.getElementById("adminPinErr");
  if (errEl) errEl.textContent = t("auth_service_unavailable");
  return;
 }
 pendingAdminAuthUser = null;
 adminAuthFlowActive = false;
 isAdminLoggedIn = false;
 staffAuthUid = "";
 currentSessionUserId = null;
 removeLocalStorageItem(STORAGE_KEYS.session);
 clearAdminPinError();
 syncAdminVisibility();
 if (isAdminPortalHostname()) {
  showPage("adminPage");
  openAuth("login");
 } else {
  showPage("homePage");
 }
}

async function logoutAdmin() {
 const auth = window.TB_FIREBASE_AUTH;
 const user = getActiveUser();
 stopAccountLocationTracking();
 if (user) {
  user.online = false;
  user.lastOfflineAt = Date.now();
  saveState();
  try {
   await waitForScopedUserOfflineSync();
  } catch (error) {
   console.warn("Could not sync staff offline status:", error?.code || error);
  }
 }
 try {
  if (auth?.currentUser) await auth.signOut();
 } catch (error) {
  console.error("Staff sign-out failed:", error);
  if (user) {
   user.online = true;
   saveState();
   window.TB_CONNECT_SCOPED_USER?.(auth.currentUser);
  }
  showCenterRoundedAlert("Sign out failed. Please try again.", "", true);
  return;
 }
 resetUserSessionOverlays();
 currentSessionUserId = null;
 activeAdminCsUserId = null;
 try {
  removeLocalStorageItem(STORAGE_KEYS.session);
 } catch (error) {
  console.warn("Could not clear the staff session:", error);
 }
 isAdminLoggedIn = false;
 staffAuthUid = "";
 startAutoFxPolling();
 pendingAdminAuthUser = null;
 adminAuthFlowActive = false;
 syncAdminVisibility();
 if (isAdminPortalHostname()) {
  showPage("adminPage");
  openAuth("login");
 } else {
  showPage("homePage");
 }
}

function switchAdminTab(tabName) {
 const tabs = ["users", "control", "cs", "banks", "tiers", "transactions"];
 tabs.forEach((k) => {
  const cap = k.charAt(0).toUpperCase() + k.slice(1);
  document.getElementById(`adminTab${cap}`)?.classList.toggle("btn-primary", k === tabName);
  document.getElementById(`adminTab${cap}`)?.classList.toggle("btn-secondary", k !== tabName);
  document.getElementById(`admin${cap}Tab`)?.classList.toggle("hidden", k !== tabName);
 });
 if (tabName === "users") renderAdminUsers();
 if (tabName === "control") renderAdminControl();
 if (tabName === "cs") renderAdminCsAll();
 if (tabName === "banks") renderAdminBanksTab();
 if (tabName === "tiers") renderProfitTiersTable();
 if (tabName === "transactions") renderAdminTransactions();
}

function exitAdminControl() {
 switchAdminTab("users");
 showPage("adminPage");
}

function renderAdminTransactions() {
 const tbody = document.getElementById("adminTransactionsRows");
 if (!tbody) return;
 if (tbody.dataset.eventsBound !== "true") {
  tbody.dataset.eventsBound = "true";
  tbody.addEventListener("click", (event) => {
   const button = event.target.closest("[data-transaction-action]");
   if (!button) return;
   void decideAdminTransaction(button.dataset.transactionId, button.dataset.decision);
  });
 }
 const filter = document.getElementById("adminTransactionFilter")?.value || "all";
 const requests = (Array.isArray(appState.txRequests) ? appState.txRequests : [])
  .filter((request) => filter === "all" || request.type === filter);
 if (!requests.length) {
  tbody.innerHTML = `<tr><td colspan="6" class="muted">${escapeHtml(t("adm_transaction_empty"))}</td></tr>`;
  return;
 }
 tbody.innerHTML = requests.map((request) => {
  const user = (appState.users || []).find((item) => item.id === request.userId);
  const type = request.type === "withdraw" ? "withdraw" : "deposit";
  const statusKey = request.status === "approved" ? "history_status_approved"
   : request.status === "rejected" ? "history_status_rejected"
   : "history_status_pending";
  const pending = String(request.status || "pending").toLowerCase() === "pending";
  return `<tr>
   <td><strong>${escapeHtml(String(user?.name || request.userName || request.userId || "Account"))}</strong><br/><span class="small muted">${escapeHtml(String(user?.accountId || request.userId || ""))}</span></td>
   <td>${escapeHtml(t(`history_type_${type}`))}</td>
   <td>${formatMoney(request.amount)}</td>
   <td>${escapeHtml(String(request.method || request.bankType || "—"))}</td>
   <td>${escapeHtml(t(statusKey))}</td>
   <td class="admin-transaction-actions">${pending
    ? `<button type="button" class="btn btn-success btn-xs" data-transaction-action data-transaction-id="${escapeHtml(String(request.id))}" data-decision="approved">${escapeHtml(t("adm_transaction_approve"))}</button>
       <button type="button" class="btn btn-danger btn-xs" data-transaction-action data-transaction-id="${escapeHtml(String(request.id))}" data-decision="rejected">${escapeHtml(t("adm_transaction_reject"))}</button>`
    : "—"}</td>
  </tr>`;
 }).join("");
}

async function decideAdminTransaction(transactionId, decision) {
 if (!isAdminLoggedIn || !["approved", "rejected"].includes(decision)) return;
 const request = (appState.txRequests || []).find((item) => item.id === transactionId);
 if (!request || !["deposit", "withdraw"].includes(request.type)
  || String(request.status || "pending").toLowerCase() !== "pending") return;
 const user = (appState.users || []).find((item) => item.id === request.userId);
 if (!user) {
  showCenterRoundedAlert("Transaction update failed", "The account for this request could not be found.", true);
  return;
 }
 const amount = Number(request.amount);
 if (!Number.isFinite(amount) || amount <= 0) {
  showCenterRoundedAlert("Transaction update failed", "The request amount is invalid.", true);
  return;
 }
 if (decision === "approved" && request.type === "withdraw") {
  if ((Number(user.negativeAmount) || 0) > 0 || amount > (Number(user.balance) || 0)) {
   showCenterRoundedAlert("Withdrawal cannot be approved", "The account has a shortfall or insufficient wallet balance.", true);
   return;
  }
 }

 const previousUser = JSON.parse(JSON.stringify(user));
 const previousRequest = JSON.parse(JSON.stringify(request));
 const previousBalance = Number(user.balance) || 0;
 try {
  const previousDepositTotal = getApprovedDepositTotal(user.id);
  request.status = decision;
  request.decidedAt = nowTimeStr();
  if (decision === "approved" && request.type === "deposit") {
   request.approvedAmount = amount;
   user.balance = Number(((Number(user.balance) || 0) + amount).toFixed(2));
   user.depositHistory = Array.isArray(user.depositHistory) ? user.depositHistory : [];
   user.depositHistory.unshift({ ...request, type: "deposit" });
   creditDepositBonuses(user, previousDepositTotal, getApprovedDepositTotal(user.id));
  } else if (decision === "approved" && request.type === "withdraw") {
   request.approvedAmount = amount;
   user.balance = Number(Math.max(0, (Number(user.balance) || 0) - amount).toFixed(2));
   user.withdrawHistory = Array.isArray(user.withdrawHistory) ? user.withdrawHistory : [];
   user.withdrawHistory.unshift({ ...request, type: "withdraw" });
  }
  user.history = Array.isArray(user.history) ? user.history : [];
  user.history.unshift({
   id: request.id,
   type: request.type,
   status: decision,
   amount,
   method: request.method,
   ts: request.decidedAt,
   text: `${request.type === "withdraw" ? "Withdrawal" : "Deposit"} ${decision}: ${formatMoney(amount)}`
  });
  if (Number(user.balance) !== previousBalance) user.__tbLastBalance = Number(user.balance) || 0;
  if (saveState() === false) throw new Error(t("booking_save_failed"));
  if (Number(user.balance) !== previousBalance) {
   window.TB_RECORD_ADMIN_BALANCE_OVERRIDE?.(user, user.balance);
  }
  syncAllUI();
  void syncFirebaseWritesInBackground("Transaction update");
  showPlatformToast(t(`history_status_${decision}`), `${t(`history_type_${request.type}`)} · ${formatMoney(amount)}`);
 } catch (error) {
  Object.keys(user).forEach((key) => { if (!Object.prototype.hasOwnProperty.call(previousUser, key)) delete user[key]; });
  Object.assign(user, previousUser);
  Object.assign(request, previousRequest);
  saveState();
  syncAllUI();
  if (handleAdminPermissionDenied(error)) return;
  showCenterRoundedAlert("Transaction update failed", error?.message || t("booking_save_failed"), true);
 }
}

function toggleAdminDollarEditor() {
 const box = document.getElementById("adminDollarEditorBox");
 const curInp = document.getElementById("dollarCurrentInput");
 const lowInp = document.getElementById("dollarLowInput");
 const highInp = document.getElementById("dollarHighInput");
 if (curInp) curInp.value = String(Number(appState.liveRate) || FX_BASE_RATE);
 if (lowInp) lowInp.value = String(Number(window.FX_MIN_BAND || FX_MIN_BAND));
 if (highInp) highInp.value = String(Number(window.FX_MAX_BAND || FX_MAX_BAND));
 box?.classList.toggle("hidden");
}

async function commitAdminFxSettings(nextValues, successTitle, successMessage, options = {}) {
  if (!isAdminLoggedIn) {
    showCenterRoundedAlert("Rate update failed", "Staff sign-in is required to update the platform rate.", true);
    return false;
  }

  const previous = {
    liveRate: appState.liveRate,
    fxMinBand: appState.fxMinBand,
    fxMaxBand: appState.fxMaxBand,
    fxTicks: Array.isArray(appState.fxTicks) ? appState.fxTicks.slice() : [],
    fxDropHoldUntil: appState.fxDropHoldUntil,
    fxDropHoldRate: appState.fxDropHoldRate,
    fxManualOverride: appState.fxManualOverride,
    fxMode: appState.fxMode,
    fxTrendStartRate: appState.fxTrendStartRate,
    fxTrendTargetRate: appState.fxTrendTargetRate,
    fxTrendStartedAt: appState.fxTrendStartedAt,
    fxTrendEndsAt: appState.fxTrendEndsAt,
    fxSpikeReturnRate: appState.fxSpikeReturnRate,
    windowMinBand: Number(window.FX_MIN_BAND || FX_MIN_BAND),
    windowMaxBand: Number(window.FX_MAX_BAND || FX_MAX_BAND)
  };

  const refreshRateUI = () => {
    refreshFxSeriesCache();
    updateDropHoldBanner();
    if (typeof window.syncAllUI === "function") window.syncAllUI();
    else {
     updateFxDisplay();
     drawFxChart();
    }
  };

  try {
    Object.assign(appState, nextValues);
    appState.liveRate = Number(Number(appState.liveRate).toFixed(2));
    appState.fxMinBand = Number(Number(appState.fxMinBand).toFixed(2));
    appState.fxMaxBand = Number(Number(appState.fxMaxBand).toFixed(2));
    window.FX_MIN_BAND = appState.fxMinBand;
    window.FX_MAX_BAND = appState.fxMaxBand;
    refreshRateUI();
    if (saveState() === false) throw new Error(t("booking_save_failed"));
    const flush = window.TB_SCOPED_FIREBASE_READY
     ? window.TB_FLUSH_SCOPED_FIREBASE_WRITES
     : window.TB_FLUSH_LEGACY_FIREBASE_WRITES;
    if (typeof flush !== "function") {
     throw new Error("Firebase platform synchronization is unavailable.");
    }
    if (await flush() !== true) {
     throw new Error("Firebase platform synchronization is not connected.");
    }
    lastFxPersistAt = Date.now();
    refreshRateUI();
    startAutoFxPolling();
    if (!options.silent) showCenterRoundedAlert(successTitle, successMessage);
    return true;
  } catch (error) {
    appState.liveRate = previous.liveRate;
    appState.fxMinBand = previous.fxMinBand;
    appState.fxMaxBand = previous.fxMaxBand;
    appState.fxTicks = previous.fxTicks;
    appState.fxDropHoldUntil = previous.fxDropHoldUntil;
    appState.fxDropHoldRate = previous.fxDropHoldRate;
    appState.fxManualOverride = previous.fxManualOverride;
    appState.fxMode = previous.fxMode;
    appState.fxTrendStartRate = previous.fxTrendStartRate;
    appState.fxTrendTargetRate = previous.fxTrendTargetRate;
    appState.fxTrendStartedAt = previous.fxTrendStartedAt;
    appState.fxTrendEndsAt = previous.fxTrendEndsAt;
    appState.fxSpikeReturnRate = previous.fxSpikeReturnRate;
    window.FX_MIN_BAND = previous.windowMinBand;
    window.FX_MAX_BAND = previous.windowMaxBand;
    const rollbackSaved = saveState();
    try {
     refreshRateUI();
    } catch (uiError) {
     console.error("Could not refresh the exchange-rate display after rollback:", uiError);
    }
    let rollbackSyncFailed = false;
    const rollbackFlush = window.TB_SCOPED_FIREBASE_READY
     ? window.TB_FLUSH_SCOPED_FIREBASE_WRITES
     : window.TB_FLUSH_LEGACY_FIREBASE_WRITES;
    if (rollbackSaved !== false && typeof rollbackFlush === "function") {
     try {
      rollbackSyncFailed = await rollbackFlush() !== true;
     } catch (syncError) {
      rollbackSyncFailed = true;
      console.error("Could not synchronize the exchange-rate rollback:", syncError);
     }
    } else {
     rollbackSyncFailed = true;
    }
    if (handleAdminPermissionDenied(error)) return false;
    if (options.silent) {
     console.error("Could not save the exchange-rate setting:", error);
     return false;
    }
    const errorMessage = formatPlatformOperationError(error);
    const rollbackMessage = rollbackSyncFailed
     ? "\nThe previous rate could not be confirmed on Firebase; check the live platform state before retrying."
     : "";
    showCenterRoundedAlert("Rate update failed", `${errorMessage}${rollbackMessage}`, true);
    return false;
  }
}

async function commitDollarBandInputs(successTitle) {
  const lowInp = document.getElementById("dollarLowInput");
  const highInp = document.getElementById("dollarHighInput");
  const curInp = document.getElementById("dollarCurrentInput");
  if (!lowInp || !highInp || !curInp) {
    showCenterRoundedAlert("Rate update failed", "One or more exchange-rate controls are missing from the page.", true);
    return false;
  }
  const lowVal = Number(lowInp.value);
  const highVal = Number(highInp.value);
  const rate = Number(curInp.value);
  if (!Number.isFinite(lowVal) || lowVal < 100 || lowVal >= 50000
    || !Number.isFinite(highVal) || highVal <= lowVal || highVal > 50000
    || !Number.isFinite(rate) || rate < 100 || rate > 50000) {
    showCenterRoundedAlert("Invalid rate settings", "Enter a valid rate from 100 to 50,000 and a valid minimum/maximum band.", true);
    return false;
  }
  const previousRate = Number(appState.liveRate) || FX_BASE_RATE;
  const roundedRate = Number(rate.toFixed(2));
  const now = Date.now();
  const hasUsdControl = Boolean(appState.financeControl?.USD);
  const duration = roundedRate === previousRate ? 0 : getSmoothFxTrendDuration(previousRate, roundedRate);
  const ticks = Array.isArray(appState.fxTicks) ? appState.fxTicks.slice() : [];
  ticks.push({ ts: now, rate: previousRate, dir: "flat" });
  if (ticks.length > 75) ticks.shift();
  return commitAdminFxSettings({
    liveRate: previousRate,
    fxMinBand: Number(lowVal.toFixed(2)),
    fxMaxBand: Number(highVal.toFixed(2)),
    fxTicks: ticks,
    fxDropHoldUntil: 0,
    fxDropHoldRate: null,
    fxManualOverride: !hasUsdControl && duration === 0,
    fxMode: duration ? "trend" : hasUsdControl ? "simulation" : "custom",
    fxTrendStartRate: duration ? previousRate : null,
    fxTrendTargetRate: duration ? roundedRate : null,
    fxTrendStartedAt: duration ? now : 0,
    fxTrendEndsAt: duration ? now + duration : 0,
    fxSpikeReturnRate: null
  }, successTitle, `USD/MMK will move gradually to ${formatMmk(roundedRate)} · Band: ${lowVal.toFixed(2)}–${highVal.toFixed(2)}`);
}

function settleDollarBand() {
  return commitDollarBandInputs("Settle Updated");
}

async function confirmDollarBand() {
  const updated = await commitDollarBandInputs("Rate Confirmed");
  if (updated) document.getElementById("adminDollarEditorBox")?.classList.add("hidden");
}

async function adminUpdateLiveRate() {
  const inp = document.getElementById("adminFxRateInput");
  if (!inp) {
    showCenterRoundedAlert("Rate update failed", "The exchange-rate input is missing from the page.", true);
    return false;
  }
  const val = Number(inp?.value);
  if (!val || Number.isNaN(val) || val < 100 || val > 50000) {
    showCenterRoundedAlert("Invalid Rate", "Please enter a valid rate between 100 and 50000.", true);
    return false;
  }
  const roundedRate = Number(val.toFixed(2));
  const previousRate = Number(appState.liveRate) || FX_BASE_RATE;
  const now = Date.now();
  const hasUsdControl = Boolean(appState.financeControl?.USD);
  const duration = roundedRate === previousRate
   ? 0
   : getSmoothFxTrendDuration(previousRate, roundedRate);
  const ticks = Array.isArray(appState.fxTicks) ? appState.fxTicks.slice() : [];
  ticks.push({
    ts: now,
    rate: previousRate,
    dir: "flat"
  });
  if (ticks.length > 75) ticks.shift();
  const updated = await commitAdminFxSettings({
    liveRate: previousRate,
    fxTicks: ticks,
    fxDropHoldUntil: 0,
    fxDropHoldRate: null,
    fxManualOverride: !hasUsdControl && duration === 0,
    fxMode: duration ? "trend" : hasUsdControl ? "simulation" : "custom",
    fxTrendStartRate: duration ? previousRate : null,
    fxTrendTargetRate: duration ? roundedRate : null,
    fxTrendStartedAt: duration ? now : 0,
    fxTrendEndsAt: duration ? now + duration : 0,
    fxSpikeReturnRate: null
  }, "Rate Updated", `USD/MMK will move gradually to ${formatMmk(roundedRate)}.`);
  if (updated) inp.value = "";
  return updated;
}

async function triggerOneMinuteDropHold(direction = "down") {
 if (!["up", "down"].includes(direction)) return false;
 const now = Date.now();
 const currentRate = Number(appState.liveRate) || FX_BASE_RATE;
 const change = Math.max(0.02, currentRate * 0.0002);
 const targetRate = Number((direction === "up"
  ? Math.min(50000, currentRate + change)
  : Math.max(100, currentRate - change)).toFixed(2));
 if (targetRate === currentRate) {
  showCenterRoundedAlert("Rate trend unavailable", "The rate is already at its supported limit in that direction.", true);
  return false;
 }
 const ticks = Array.isArray(appState.fxTicks) ? appState.fxTicks.slice() : [];
 ticks.push({ ts: now, rate: currentRate, dir: "flat" });
 if (ticks.length > 75) ticks.shift();
 return commitAdminFxSettings({
  liveRate: currentRate,
  fxTicks: ticks,
  fxDropHoldUntil: 0,
  fxDropHoldRate: null,
  fxSpikeReturnRate: null,
  fxMode: "trend",
  fxManualOverride: false,
  fxTrendStartRate: currentRate,
  fxTrendTargetRate: targetRate,
  fxTrendStartedAt: now,
  fxTrendEndsAt: now + 60 * 1000
 }, `1-minute ${direction} trend started`, `USD/MMK will move gradually from ${formatMmk(currentRate)} to ${formatMmk(targetRate)}.`);
}

function updateDropHoldBanner() {
 const statusEl = document.getElementById("adminDropHoldStatus");
 if (!statusEl) return;
 const remMs = (Number(appState.fxDropHoldUntil) || 0) - Date.now();
 if (remMs > 0) {
  const sec = Math.ceil(remMs / 1000);
  const r = Number(appState.fxDropHoldRate || appState.liveRate).toFixed(2);
  statusEl.classList.remove("hidden");
  const direction = Number(appState.fxDropHoldRate) >= Number(appState.fxSpikeReturnRate) ? "ထိုးတက်" : "ထိုးကျ";
  statusEl.textContent = `၁ မိနစ် ${direction} လုပ်ဆောင်နေသည် · ကျန်ချိန် ${sec}s · ဈေးနှုန်း ${r} MMK`;
 } else {
  statusEl.classList.add("hidden");
  statusEl.textContent = "";
 }
}

async function handleReeschAdmin() {
 if (!isAdminLoggedIn) return;
 const authUser = window.TB_FIREBASE_AUTH?.currentUser;
 try {
  if (window.TB_SCOPED_FIREBASE_READY && authUser
   && typeof window.TB_PREPARE_SCOPED_USER === "function") {
   const tokenResult = await authUser.getIdTokenResult(true);
   if (tokenResult.claims.staff !== true) {
    throw new Error("The current sign-in token does not have the staff claim.");
   }
   const flush = window.TB_FLUSH_SCOPED_FIREBASE_WRITES;
   if (typeof flush !== "function" || await flush() !== true) {
    throw new Error("Pending admin changes could not be synchronized before refresh.");
   }
   await window.TB_PREPARE_SCOPED_USER(authUser);
  }
  if (!appState.users.some((user) => user.id === activeAdminCsUserId)) {
   activeAdminCsUserId = "";
  }
  syncAllUI();
  focusAdminUsersTable();
  showPlatformToast("Refreshed", "Admin table data synchronized.");
 } catch (error) {
  if (handleAdminPermissionDenied(error)) return;
  showCenterRoundedAlert("Refresh failed", formatPlatformOperationError(error), true);
 }
}

async function saveAllAdminChanges() {
 if (!isAdminLoggedIn) return;
 const snapshot = JSON.parse(JSON.stringify(appState.users || []));
 const updates = [];
 for (const user of appState.users || []) {
  const balanceInput = document.getElementById(`admBal_${user.id}`);
  const shortInput = document.getElementById(`admBox_${user.id}`);
  if (!balanceInput || !shortInput) continue;
  const balance = Number(balanceInput.value);
  const short = Number(shortInput.value);
  if (!String(balanceInput.value).trim() || !String(shortInput.value).trim()
   || !Number.isFinite(balance) || !Number.isFinite(short) || balance < 0 || short < 0) {
   showCenterRoundedAlert("Invalid account values", "Balance and shortfall must be non-negative numbers.", true);
   return;
  }
  const originalBalance = Number(balanceInput.dataset.originalBalance);
  updates.push({
   user,
   balance,
   short,
   balanceChanged: !Number.isFinite(originalBalance) || balance !== originalBalance
  });
 }
 updates.forEach(({ user, balance, short, balanceChanged }) => {
  user.balance = Number(balance.toFixed(2));
  user.__tbLastBalance = user.balance;
  user.negativeAmount = Number(short.toFixed(2));
  if (user.pendingLuckyOrder) {
   user.pendingLuckyOrder.negAmount = user.negativeAmount;
   updatePendingOrderShortfallRecord(user, user.pendingLuckyOrder);
  }
 });
 if (saveState() === false) {
  appState.users = snapshot;
  showCenterRoundedAlert("Save failed", t("booking_save_failed"), true);
  return;
 }
 updates.forEach(({ user, balanceChanged }) => {
  if (balanceChanged) window.TB_RECORD_ADMIN_BALANCE_OVERRIDE?.(user, user.balance);
 });
 syncAllUI();
 showPlatformToast("Saving", "Synchronizing account changes.");
 void syncFirebaseWritesInBackground("All account changes");
}
function renderAdminStats() {
 const totalEl = document.getElementById("statTotalUsers");
 const onlineEl = document.getElementById("statOnlineUsers");
 const placingEl = document.getElementById("statPlacingUsers");
 const badgeEl = document.getElementById("adminUsersCountBadge");
 const bannerEl = document.getElementById("adminLiveOrderBanner");

 const users = appState.users || [];
 const onlineUsers = users.filter((u) => !!u.online);
 const placingUsers = users.filter((u) => !!u.isPlacingOrder);

 if (totalEl) totalEl.textContent = String(users.length);
 if (onlineEl) onlineEl.textContent = String(onlineUsers.length);
 if (placingEl) placingEl.textContent = String(placingUsers.length);
 if (badgeEl) badgeEl.textContent = `${users.length} Users`;

 if (bannerEl) {
  if (placingUsers.length > 0) {
   bannerEl.classList.remove("hidden");
   bannerEl.textContent = `Placing Order: ${placingUsers.map((u) => u.name).join(", ")}`;
  } else {
   bannerEl.classList.add("hidden");
  }
 }
}

function isUserVerified(user) {
 const status = String(user?.verificationStatus || "").toLowerCase();
 return status ? status === "verified" : user?.verified === true;
}

function setAdminUserVerificationFilter(value) {
 const filter = document.getElementById("adminUserVerificationFilter");
 if (!filter) return;
 filter.value = value === "verified" ? "verified" : "all";
 renderAdminUsers();
}

function updateAdminUserBalance(userId, value) {
 if (!isAdminLoggedIn) return;
 const user = (appState.users || []).find((item) => item.id === userId);
 if (!String(value).trim()) {
  showCenterRoundedAlert("Invalid balance", "Enter a balance amount before saving.", true);
  return false;
 }
 const balance = Number(value);
 if (!user || !Number.isFinite(balance) || balance < 0) {
  showCenterRoundedAlert("Invalid balance", "Balance must be a non-negative number.", true);
  return false;
 }
 const normalizedBalance = Number(balance.toFixed(2));
 if (Number(user.balance) === normalizedBalance) return true;
 user.balance = normalizedBalance;
 user.__tbLastBalance = normalizedBalance;
 window.TB_RECORD_ADMIN_BALANCE_OVERRIDE?.(user, normalizedBalance);
 if (saveState() === false) {
  syncAllUI();
  showCenterRoundedAlert("Balance updated in memory", "The browser could not persist this balance locally. Keep this page open and check available storage.", true);
  return false;
 }
 syncAllUI();
 showPlatformToast("Balance updated", `${user.name}'s balance is now ${formatMoney(normalizedBalance)}.`);
 void syncFirebaseWritesInBackground(`Balance update for ${user.name}`);
 return true;
}

function renderAdminUsers() {
 const tbody = document.getElementById("adminUsersRows");
 if (!tbody) return;

 const q = (document.getElementById("adminUserSearch")?.value || "").trim().toLowerCase();
 const flt = document.getElementById("adminUserFilter")?.value || "all";
 const verificationFilter = document.getElementById("adminUserVerificationFilter")?.value || "all";
 const verifiedQuickFilter = document.getElementById("adminUsersVerifiedQuickFilter");
 if (verifiedQuickFilter) {
  const active = verificationFilter === "verified";
  verifiedQuickFilter.classList.toggle("btn-primary", active);
  verifiedQuickFilter.classList.toggle("btn-secondary", !active);
  verifiedQuickFilter.setAttribute("aria-pressed", String(active));
 }

 let users = (appState.users || []).slice();
 if (q) {
  users = users.filter((u) =>
   (u.name || "").toLowerCase().includes(q) ||
   (u.phone || "").toLowerCase().includes(q) ||
   (u.email || "").toLowerCase().includes(q)
  );
 }
 if (flt === "online") users = users.filter((u) => !!u.online);
 if (flt === "live_order") users = users.filter((u) => !!u.isPlacingOrder);
 if (flt === "negative") users = users.filter((u) => (Number(u.negativeAmount) || 0) > 0 || !!u.suspended);
 if (flt === "banned") users = users.filter((u) => !!u.banned);
 if (verificationFilter === "verified") users = users.filter(isUserVerified);
 if (verificationFilter === "unverified") users = users.filter((u) => !isUserVerified(u));

 if (!users.length) {
  tbody.innerHTML = `<tr><td colspan="5" class="muted" style="text-align:center">No matching users.</td></tr>`;
  return;
 }

 tbody.innerHTML = users.map((u) => {
  const verified = isUserVerified(u);
  const progressOrders = getUserOrderProgress(u);
  return `
   <tr>
    <td>
     <strong>${escapeHtml(u.name)}</strong>
     ${verified ? `<span class="status-pill admin-verified-pill">${escapeHtml(t("admin_verified_badge"))}</span>` : ""}<br/>
     <span class="small muted">${escapeHtml(u.phone || u.email || "")}</span>
     <span class="status-pill ${u.online ? "pill-online" : "pill-offline"}">${u.online ? "Online" : "Offline"}</span>
     ${u.banned ? `<span class="status-pill pill-warn">Banned</span>` : ""}
    </td>
    <td><input id="admBal_${u.id}" type="number" step="0.01" class="mini-input" data-original-balance="${Number(u.balance || 0).toFixed(2)}" value="${Number(u.balance || 0).toFixed(2)}" onchange="updateAdminUserBalance('${u.id}', this.value)" /></td>
    <td><input id="admBox_${u.id}" type="number" step="0.01" class="mini-input" value="${Number(u.negativeAmount || 0).toFixed(2)}" /></td>
    <td>
     <span class="small">${progressOrders}/30</span>
     <div class="admin-booking-progress"><span style="width:${(progressOrders / 30) * 100}%"></span></div>
    </td>
    <td>
     <div class="admin-user-actions">
      <button type="button" class="btn btn-primary btn-xs" onclick="adminSaveUserRow('${u.id}')">Save</button>
      <details class="admin-user-menu">
       <summary class="btn btn-secondary btn-xs" aria-label="More account actions">More</summary>
       <div class="admin-user-menu-items">
        <button type="button" class="btn btn-danger btn-xs" onclick="adminToggleBanUser('${u.id}')">${u.banned ? "Unban" : "Ban"}</button>
        <button type="button" class="btn btn-success btn-xs" onclick="adminSetUserVerified('${u.id}', true)">${escapeHtml(t("btn_verify_user"))}</button>
        <button type="button" class="btn btn-warning btn-xs" onclick="adminSetUserVerified('${u.id}', false)">${escapeHtml(t("btn_revoke_verification"))}</button>
        <button type="button" class="btn btn-secondary btn-xs" onclick="adminResetUserOrders('${u.id}')">${escapeHtml(t("btn_reset_orders"))}</button>
        <button type="button" class="btn btn-danger btn-xs" onclick="adminDeleteUser('${u.id}')">${escapeHtml(t("btn_delete_user"))}</button>
       </div>
      </details>
     </div>
    </td>
   </tr>
  `;
 }).join("");
}

async function adminSaveUserRow(userId) {
 if (!isAdminLoggedIn) return;
 const u = appState.users.find((x) => x.id === userId);
 if (!u) return;
 const bal = Number(document.getElementById(`admBal_${userId}`)?.value);
 const box = Number(document.getElementById(`admBox_${userId}`)?.value);
 if (!String(document.getElementById(`admBal_${userId}`)?.value || "").trim()
  || !String(document.getElementById(`admBox_${userId}`)?.value || "").trim()
  || !Number.isFinite(bal) || !Number.isFinite(box) || bal < 0 || box < 0) {
  showCenterRoundedAlert("Invalid account values", "Balance and negative amount must be non-negative numbers.", true);
  return;
 }
 const previous = JSON.parse(JSON.stringify(u));
 u.balance = Number(bal.toFixed(2));
 u.__tbLastBalance = u.balance;
 u.negativeAmount = Number(box.toFixed(2));
 if (u.pendingLuckyOrder) {
  u.pendingLuckyOrder.negAmount = u.negativeAmount;
  u.pendingLuckyOrder.holdApplied = u.negativeAmount > 0;
  if (!settleClearedNegativeHold(u)) updatePendingOrderShortfallRecord(u, u.pendingLuckyOrder);
 }
 try {
  if (saveState() === false) throw new Error(t("booking_save_failed"));
  window.TB_RECORD_ACCOUNT_OVERRIDE?.(u, { balance: u.balance, negativeAmount: u.negativeAmount });
  if (typeof window.TB_FLUSH_SCOPED_FIREBASE_WRITES === "function"
   && await window.TB_FLUSH_SCOPED_FIREBASE_WRITES() !== true) {
   throw new Error(t("booking_save_failed"));
  }
  syncAllUI();
  renderAdminControl();
  showPlatformToast("Saving", `Synchronizing ${u.name}.`);
 } catch (error) {
  Object.keys(u).forEach((key) => { if (!Object.prototype.hasOwnProperty.call(previous, key)) delete u[key]; });
  Object.assign(u, previous);
  saveState();
  syncAllUI();
  if (handleAdminPermissionDenied(error)) return;
  showCenterRoundedAlert("Account update failed", error?.message || t("booking_save_failed"), true);
 }
}

async function adminSetUserVerified(userId, verified) {
 if (!isAdminLoggedIn) return;
 const user = (appState.users || []).find((item) => item.id === userId);
 if (!user) return;

 const previous = {
  verified: user.verified,
  verificationStatus: user.verificationStatus,
  verificationUpdatedAt: user.verificationUpdatedAt
 };
 user.verified = Boolean(verified);
 user.verificationStatus = verified ? "verified" : "unverified";
 user.verificationUpdatedAt = new Date().toISOString();

 try {
  if (saveState() === false) throw new Error(t("admin_verification_update_failed"));
  syncAllUI();
  showPlatformToast("Saving", `Synchronizing verification for ${user.name}.`);
  const flush = window.TB_FLUSH_SCOPED_FIREBASE_WRITES;
  if (typeof flush === "function" && await flush() !== true) {
   throw new Error(t("admin_verification_update_failed"));
  }
  showPlatformToast("Saved", `Updated verification for ${user.name}.`);
 } catch (error) {
  Object.keys(previous).forEach((key) => {
   if (Object.prototype.hasOwnProperty.call(previous, key)) {
    if (previous[key] === undefined) delete user[key];
    else user[key] = previous[key];
   }
  });
  saveState();
  syncAllUI();
  if (handleAdminPermissionDenied(error)) return;
  showCenterRoundedAlert(t("admin_verification_update_failed"), error?.message || t("admin_verification_update_failed"), true);
 }
}

function formatAccountDeletionProgress(result, extraError = "") {
 const errors = Array.isArray(result?.errors)
  ? result.errors.map((item) => {
   const stage = String(item?.stage || "Deletion");
   const code = String(item?.code || "unknown");
   const message = String(item?.message || "");
   return `${stage} [${code}]${message ? `: ${message}` : ""}`;
  })
  : [];
 if (extraError) errors.push(extraError);
 const errorText = errors.length ? `\n${errors.join("\n")}` : "";
 const status = t("admin_user_delete_partial")
  .replace("{database}", result?.database === true ? "complete" : "not confirmed")
  .replace("{storage}", result?.storage === true ? "complete" : "not confirmed")
  .replace("{authentication}", result?.authentication === true ? "complete" : "not confirmed")
  .replace("{error}", errorText);
 return result?.database === true && result?.authentication !== true
  ? `${status}\n${t("admin_user_delete_auth_manual")}`
  : status;
}

function getAccountDeletionCallErrorMessage(error) {
 return `${t("admin_user_delete_not_confirmed")}\n${formatPlatformOperationError(error)}`;
}

async function adminDeleteUser(userId) {
 if (!isAdminLoggedIn) return;
 const user = (appState.users || []).find((item) => item.id === userId);
 if (!user) return;

 const confirmed = await showPlatformDialog({
  type: "confirm",
  title: t("admin_user_delete_title"),
  message: t("admin_user_delete_confirm")
   .replace("{name}", String(user.name || user.accountId || user.id))
   .replace("{phone}", String(user.phone || "Not provided")),
  confirmLabel: t("admin_user_delete_button"),
  variant: "danger"
 });
 if (!confirmed) return;

 const firebaseUid = String(user.firebaseUid || "").trim();
 if (!firebaseUid && (window.TB_SCOPED_FIREBASE_READY || window.TB_LEGACY_FIREBASE_SYNC_READY)) {
  showCenterRoundedAlert(
   t("admin_user_delete_title"),
   t("admin_user_delete_missing_uid"),
   true
  );
  return;
 }

 let deletionResult = null;
 const localOnlyDeletion = !firebaseUid;
 try {
  if (firebaseUid) {
   if (typeof window.TB_DELETE_SCOPED_USER !== "function") {
    throw new Error("Realtime Database account deletion is unavailable.");
   }
   deletionResult = await window.TB_DELETE_SCOPED_USER(firebaseUid);
   if (deletionResult?.database !== true) {
    showCenterRoundedAlert(
     t("admin_user_delete_title"),
     formatAccountDeletionProgress(deletionResult),
     true
    );
    return;
   }
  }

  const accountId = String(user.accountId || "");
  const inviteCodes = new Set([user.inviteCode, ...(Array.isArray(user.legacyInviteCodes) ? user.legacyInviteCodes : [])]
   .map((code) => String(code || "").trim().toUpperCase())
   .filter(Boolean));
  const accountIds = new Set((appState.users || [])
   .filter((item) =>
    item.id === userId ||
    (user.firebaseUid && item.firebaseUid === user.firebaseUid) ||
    (accountId && item.accountId === accountId)
   )
   .map((item) => String(item.id || ""))
   .filter(Boolean));
  if (user.firebaseUid) accountIds.add(String(user.firebaseUid));
  const matchesDeletedAccount = (item) =>
   item?.userId === userId ||
   accountIds.has(String(item?.userId || "")) ||
   Boolean(user.firebaseUid && item?.firebaseUid === user.firebaseUid) ||
   Boolean(accountId && item?.accountId === accountId);
  appState.users = (appState.users || []).filter((item) =>
   item.id !== userId &&
   (!user.firebaseUid || item.firebaseUid !== user.firebaseUid) &&
   (!accountId || item.accountId !== accountId)
  );
  (appState.users || []).forEach((item) => {
   if (user.firebaseUid && Array.isArray(item.referralRewards)) {
    item.referralRewards = item.referralRewards.filter((reward) =>
     reward?.inviteeFirebaseUid !== user.firebaseUid
    );
   } else if (user.firebaseUid && item.referralRewards && typeof item.referralRewards === "object") {
    delete item.referralRewards[user.firebaseUid];
   }
   if (user.firebaseUid && item.referredByUid === user.firebaseUid) {
    delete item.referredByUid;
    delete item.referredByCode;
   }
   if (inviteCodes.has(String(item.referredBy || "").toUpperCase())) delete item.referredBy;
  });
  if (appState.messages) accountIds.forEach((id) => delete appState.messages[id]);
  appState.txRequests = (appState.txRequests || []).filter((item) => !matchesDeletedAccount(item));
  appState.luckyOrderEvents = (appState.luckyOrderEvents || []).filter((item) => !matchesDeletedAccount(item));
  if (appState.typing) accountIds.forEach((id) => delete appState.typing[id]);
  if (appState.csReadState) accountIds.forEach((id) => delete appState.csReadState[id]);
  if (appState.currentUserId === userId || accountIds.has(String(appState.currentUserId || ""))) {
   appState.currentUserId = null;
  }
  if (currentSessionUserId === userId || accountIds.has(String(currentSessionUserId || ""))) {
   currentSessionUserId = null;
  }
  try {
   const savedSession = localStorage.getItem(STORAGE_KEYS.session);
   if (savedSession === userId || accountIds.has(String(savedSession || "")) || savedSession === user.firebaseUid) {
    localStorage.removeItem(STORAGE_KEYS.session);
   }
   const rememberedPhone = localStorage.getItem(STORAGE_KEYS.loginPhone);
   if (rememberedPhone && normalizePhoneForAuth(rememberedPhone) === normalizePhoneForAuth(user.phone)) {
    localStorage.removeItem(STORAGE_KEYS.loginPhone);
   }
  } catch (error) {
   console.warn("Could not clear the deleted account's saved session:", error);
  }
  if (activeAdminCsUserId === userId) activeAdminCsUserId = "";
  if (selectedAdminControlUserId === userId) selectedAdminControlUserId = "";
  if (saveState() === false) {
   throw new Error("The account was removed from the current view, but local state could not be saved.");
  }
  syncAllUI();
  let stateSyncError = "";
  if (deletionResult?.database === true) {
   if (typeof window.TB_FLUSH_SCOPED_FIREBASE_WRITES !== "function") {
    stateSyncError = "Remote account records were cleaned, but the remaining platform state could not be synchronized.";
   } else {
    try {
     const synced = await window.TB_FLUSH_SCOPED_FIREBASE_WRITES();
     if (synced !== true) {
      stateSyncError = "Remote account records were cleaned, but the remaining platform state could not be synchronized.";
     }
    } catch (error) {
     stateSyncError = `Remote account records were cleaned, but platform state sync failed: ${formatPlatformOperationError(error)}`;
    }
   }
  }
  if (deletionResult && deletionResult.deleted !== true || stateSyncError) {
   showCenterRoundedAlert(
    t("admin_user_delete_title"),
    formatAccountDeletionProgress(deletionResult, stateSyncError),
    true
   );
   return;
  }
  if (localOnlyDeletion) {
   showCenterRoundedAlert(t("admin_user_delete_title"), t("admin_user_delete_local_only"), true);
   return;
  }
  showPlatformToast(t("admin_user_delete_title"), t("admin_user_deleted"));
 } catch (error) {
  if (deletionResult?.database !== true && handleAdminPermissionDenied(error)) return;
  if (deletionResult?.database === true) {
   showCenterRoundedAlert(
    t("admin_user_delete_title"),
    formatAccountDeletionProgress(deletionResult, formatPlatformOperationError(error)),
    true
   );
   return;
  }
  showCenterRoundedAlert(
   t("admin_user_delete_title"),
   firebaseUid ? getAccountDeletionCallErrorMessage(error) : formatPlatformOperationError(error) || t("admin_user_delete_failed"),
   true
  );
 }
}

async function adminResetUserOrders(userId) {
 if (!isAdminLoggedIn) return;
 const user = appState.users.find((item) => item.id === userId);
 if (!user) return;
 const userName = String(user.name || user.accountId || user.id);
 const confirmed = await showPlatformDialog({
  type: "confirm",
  title: t("admin_reset_orders_title"),
  message: t("admin_reset_orders_confirm").replace("{name}", userName),
  confirmLabel: t("btn_reset_orders"),
  variant: "danger"
 });
 if (!confirmed) return;
 const previous = JSON.parse(JSON.stringify(user));
 const previousBookingCycle = JSON.parse(JSON.stringify(bookingCycle));
 const previousLuckyOrderEvents = Array.isArray(appState.luckyOrderEvents) ? appState.luckyOrderEvents.slice() : [];
 releasePendingLuckyOrderHold(user, user.pendingLuckyOrder);
 removePendingBookingShortfallRecord(user, user.pendingLuckyOrder);
 resetUserBookingCycleData(user);
 try {
  if (saveState() === false) throw new Error(t("booking_save_failed"));
  window.TB_RECORD_ACCOUNT_OVERRIDE?.(user, {
   completedOrders: user.completedOrders,
   negativeAmount: user.negativeAmount
  });
  if (typeof window.TB_FLUSH_SCOPED_FIREBASE_WRITES === "function"
   && await window.TB_FLUSH_SCOPED_FIREBASE_WRITES() !== true) {
   throw new Error(t("booking_save_failed"));
  }
 } catch (error) {
  Object.assign(user, previous);
  appState.luckyOrderEvents = previousLuckyOrderEvents;
  Object.assign(bookingCycle, previousBookingCycle);
  persistBookingCycleState();
  saveState();
  window.TB_RECORD_ACCOUNT_OVERRIDE?.(user, {
   completedOrders: previous.completedOrders,
   negativeAmount: previous.negativeAmount
  });
  if (handleAdminPermissionDenied(error)) return;
  showCenterRoundedAlert("Booking reset failed", error?.message || t("booking_save_failed"), true);
  return;
 }
 syncAllUI();
 showPlatformToast(t("admin_reset_orders_title"), `${userName}'s order progress is now 0/30.`);
 void syncFirebaseWritesInBackground(`Order reset for ${userName}`);
}

async function adminToggleBanUser(userId) {
 if (!isAdminLoggedIn) return;
 const u = appState.users.find((x) => x.id === userId);
 if (!u) return;
 const previous = JSON.parse(JSON.stringify(u));
 u.banned = !u.banned;
 if (u.banned) {
  u.online = false;
  u.lastOfflineAt = Date.now();
 }
 try {
  if (saveState() === false) throw new Error(t("booking_save_failed"));
  syncAllUI();
  showPlatformToast("Saving", `Synchronizing ${u.name}.`);
  const flush = window.TB_FLUSH_SCOPED_FIREBASE_WRITES;
  if (typeof flush === "function" && await flush() !== true) {
   throw new Error(t("booking_save_failed"));
  }
  showPlatformToast("Saved", `Updated ${u.name}.`);
 } catch (error) {
  Object.assign(u, previous);
  saveState();
  syncAllUI();
  if (handleAdminPermissionDenied(error)) return;
  showCenterRoundedAlert("Account update failed", error?.message || t("booking_save_failed"), true);
 }
}

const adminCatchRuleSyncTimers = new Map();

function updatePendingOrderShortfallRecord(user, heldOrder) {
 if (!user || !heldOrder) return;
 const recordId = heldOrder.historyRecordId;
 const histories = [user.profitHistory, user.bookingProfitHistory, user.history]
  .filter((items) => Array.isArray(items));
 let record = recordId
  ? histories.flat().find((item) => item?.id === recordId)
  : null;
 if (!record && Number(heldOrder.negAmount) > 0) {
  record = addPendingBookingShortfallRecord(user, heldOrder);
  if (record) heldOrder.historyRecordId = record.id;
 }
 if (!record) return;
 record.orderNum = Number(heldOrder.orderNum) || record.orderNum;
 record.hotelName = heldOrder.hotelName || record.hotelName;
 record.bookingAmount = Math.max(0, Number(heldOrder.amount) || 0);
 record.profit = Math.max(0, Number(heldOrder.profit) || 0);
 record.shortfall = Math.max(0, Number(heldOrder.negAmount) || 0);
 record.status = "pending";
 record.text = formatBookingMessage("booking_shortfall_history", {
  order: record.orderNum,
  amount: formatMoney(record.shortfall)
 });
}

function queueAdminCatchRuleSync(userId, ruleId) {
 const key = `${userId}:${ruleId}`;
 clearTimeout(adminCatchRuleSyncTimers.get(key));
 adminCatchRuleSyncTimers.set(key, setTimeout(async () => {
  adminCatchRuleSyncTimers.delete(key);
  try {
   if (typeof window.TB_FLUSH_SCOPED_FIREBASE_WRITES === "function") {
    const synced = await window.TB_FLUSH_SCOPED_FIREBASE_WRITES();
    if (synced !== true) throw new Error(t("booking_save_failed"));
   }
  } catch (error) {
   if (handleAdminPermissionDenied(error)) return;
   showCenterRoundedAlert("Control update failed", error?.message || t("booking_save_failed"), true);
  }
 }, 350));
}

function updateCatchRuleNegativeLive(userId, ruleId, value) {
 const user = appState.users.find((item) => item.id === userId);
 const rule = user?.catchRules?.find((item) => item.id === ruleId);
 const amount = Number(value);
 if (!user || !rule || !Number.isFinite(amount) || amount < 0) return;
 const previous = JSON.parse(JSON.stringify(user));
 const heldOrder = user.pendingLuckyOrder?.ruleId === ruleId ? user.pendingLuckyOrder : null;
 rule.negAmount = Number(amount.toFixed(2));
 rule.negativeAmount = rule.negAmount;
 let settledHold = false;
 if (heldOrder) {
  user.negativeAmount = rule.negAmount;
  heldOrder.negAmount = rule.negAmount;
  heldOrder.holdApplied = rule.negAmount > 0;
  settledHold = settleClearedNegativeHold(user);
  if (!settledHold) updatePendingOrderShortfallRecord(user, heldOrder);
 }
 if (saveState() === false) {
  Object.keys(user).forEach((key) => { if (!Object.prototype.hasOwnProperty.call(previous, key)) delete user[key]; });
  Object.assign(user, previous);
  syncUserUI();
  syncBookingCycleUI();
  showCenterRoundedAlert("Control update failed", t("booking_save_failed"), true);
  return;
 }
 window.TB_RECORD_ACCOUNT_OVERRIDE?.(user, { negativeAmount: user.negativeAmount });
 const amountLabel = Array.from(document.querySelectorAll("[data-control-current-shortfall]"))
  .find((element) => element.dataset.controlCurrentShortfall === String(userId));
 if (amountLabel) amountLabel.textContent = formatMoney(rule.negAmount);
 syncUserUI();
 syncBookingCycleUI();
 if (settledHold) renderAdminControl();
 queueAdminCatchRuleSync(userId, ruleId);
}

function bindAdminControlEvents(host) {
 if (host.dataset.eventsBound === "true") return;
 host.dataset.eventsBound = "true";
 host.addEventListener("input", (event) => {
  if (event.target.id === "adminControlSearch") {
   renderAdminControl();
   return;
  }
  const input = event.target.closest("[data-control-negative]");
  if (input) updateCatchRuleNegativeLive(input.dataset.userId, input.dataset.ruleId, input.value);
 });
 host.addEventListener("click", (event) => {
  const accountButton = event.target.closest("[data-control-select]");
  if (accountButton) {
   selectedAdminControlUserId = accountButton.dataset.controlSelect || "";
   renderAdminControl();
   return;
  }
  const button = event.target.closest("[data-control-action]");
  if (!button) return;
  const { controlAction, userId, ruleId } = button.dataset;
  if (controlAction === "save-account-values") void saveAdminControlAccountValues(userId);
  else if (controlAction === "new-rule") void saveAdminCatchRule(userId);
  else if (controlAction === "save-rule") void saveAdminCatchRule(userId, ruleId);
  else if (controlAction === "remove-rule") void deleteAutoCatchRule(userId, ruleId);
  else if (controlAction === "confirm-order") void adminConfirmHeldOrder(userId, ruleId);
 });
}

function formatAdminAccountTimestamp(value) {
 if (value === null || value === undefined || value === "") return "—";
 const numericValue = Number(value);
 const timestamp = Number.isFinite(numericValue) && numericValue > 0
  ? numericValue
  : Date.parse(String(value));
 if (!Number.isFinite(timestamp)) return "—";
 return new Date(timestamp).toLocaleString(getCurrentLang() || undefined, {
  year: "numeric",
  month: "long",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit"
 });
}

function renderAdminControlAccountDetails(user) {
 if (!user) return `<div class="small muted">${escapeHtml(t("adm_control_select_account"))}</div>`;
 const userId = escapeHtml(String(user.id));
 const displayName = escapeHtml(String(user.name || user.accountId || user.id));
 const accountId = escapeHtml(String(user.accountId || user.id));
 const rules = Array.isArray(user.catchRules) ? user.catchRules : [];
 const activeRules = rules.filter((rule) => rule.used !== true && rule.status !== "confirmed");
 const completedRules = rules.filter((rule) => rule.used === true || rule.status === "confirmed");
 const rows = activeRules.length ? activeRules.map((rule) => {
  const ruleId = escapeHtml(String(rule.id));
  const held = user.pendingLuckyOrder?.ruleId === rule.id;
  const status = held ? t("booking_hold_status") : t("history_status_pending");
  return `<tr>
   <td><input type="number" min="1" max="30" step="1" value="${Number(getCatchRuleValue(rule, "orderNum")) || 1}" data-control-order data-user-id="${userId}" data-rule-id="${ruleId}" aria-label="${escapeHtml(t("adm_control_order_number"))}" required /></td>
   <td><input type="number" min="0" step="0.01" value="${Math.max(0, Number(getCatchRuleValue(rule, "negAmount")) || 0).toFixed(2)}" data-control-negative data-user-id="${userId}" data-rule-id="${ruleId}" aria-label="${escapeHtml(t("adm_control_negative_amount"))}" required /></td>
   <td><input type="number" min="0" step="0.01" value="${Math.max(0, Number(getCatchRuleValue(rule, "profit")) || 0).toFixed(2)}" data-control-profit data-user-id="${userId}" data-rule-id="${ruleId}" aria-label="${escapeHtml(t("adm_control_order_profit"))}" required /></td>
   <td>${escapeHtml(status)}</td>
   <td class="catch-rule-actions">
    <button type="button" class="btn btn-primary btn-xs" data-control-action="save-rule" data-user-id="${userId}" data-rule-id="${ruleId}">${escapeHtml(t("adm_control_save_rule"))}</button>
    <button type="button" class="btn btn-danger btn-xs" data-control-action="remove-rule" data-user-id="${userId}" data-rule-id="${ruleId}">${escapeHtml(t("adm_control_remove_rule"))}</button>
    <button type="button" class="btn btn-success btn-xs" data-control-action="confirm-order" data-user-id="${userId}" data-rule-id="${ruleId}" ${held ? "" : "disabled"}>${escapeHtml(t("btn_confirm"))}</button>
   </td>
  </tr>`;
 }).join("") : `<tr><td colspan="5" class="muted">${escapeHtml(t("adm_control_no_rules"))}</td></tr>`;
 const completedRows = completedRules.map((rule) => `
  <tr class="admin-control-rule-completed">
   <td>#${Number(getCatchRuleValue(rule, "orderNum")) || "—"}</td>
   <td>${formatMoney(getCatchRuleValue(rule, "negAmount"))}</td>
   <td>${formatMoney(getCatchRuleValue(rule, "profit"))}</td>
   <td>${escapeHtml(rule.status === "settled" ? t("adm_control_status_settled") : t("history_status_approved"))}<br/><span class="small muted">${escapeHtml(formatAdminAccountTimestamp(rule.confirmedAt || rule.completedAt || rule.settledAt))}</span></td>
   <td class="small muted">${escapeHtml(String(rule.confirmedOrderId || rule.id || "—"))}</td>
  </tr>
 `).join("");
 const online = user.online === true;
 const statusLabel = online ? t("adm_account_online") : t("adm_account_offline");
 const statusClass = online ? "pill-online" : "pill-offline";
 const lastOffline = online ? "—" : formatAdminAccountTimestamp(user.lastOfflineAt);
 return `<section class="admin-control-account" data-control-account="${userId}">
  <header class="admin-control-account-head">
   <div><strong>${displayName}</strong><div class="small muted">${accountId}</div></div>
   <span class="status-pill ${statusClass}">${escapeHtml(statusLabel)}</span>
  </header>
  <div class="admin-control-account-balance">
   ${escapeHtml(t("th_balance"))}: ${formatMoney(user.balance)} · ${escapeHtml(t("booking_negative_title"))}:
   <strong data-control-current-shortfall="${userId}">${formatMoney(user.negativeAmount)}</strong>
  </div>
  <div class="admin-control-account-dates">
   <span><strong>${escapeHtml(t("adm_account_created_at"))}:</strong> ${escapeHtml(formatAdminAccountTimestamp(user.createdAt))}</span>
   <span><strong>${escapeHtml(t("adm_account_last_offline"))}:</strong> ${escapeHtml(lastOffline)}</span>
  </div>
  <div class="admin-control-account-values">
   <label>${escapeHtml(t("adm_control_balance"))}<input type="number" min="0" step="0.01" value="${Math.max(0, Number(user.balance) || 0).toFixed(2)}" data-control-account-balance data-user-id="${userId}" /></label>
   <label>${escapeHtml(t("adm_control_account_negative"))}<input type="number" min="0" step="0.01" value="${Math.max(0, Number(user.negativeAmount) || 0).toFixed(2)}" data-control-account-negative data-user-id="${userId}" /></label>
   <button type="button" class="btn btn-primary btn-sm" data-control-action="save-account-values" data-user-id="${userId}">${escapeHtml(t("adm_control_save_values"))}</button>
  </div>
  <div class="admin-control-new-rule">
   <label>${escapeHtml(t("adm_control_order_number"))}<input type="number" min="1" max="30" step="1" data-control-new-order="${userId}" required /></label>
   <label>${escapeHtml(t("adm_control_negative_amount"))}<input type="number" min="0" step="0.01" value="0" data-control-new-negative="${userId}" required /></label>
   <label>${escapeHtml(t("adm_control_order_profit"))}<input type="number" min="0" step="0.01" value="0" data-control-new-profit="${userId}" required /></label>
   <button type="button" class="btn btn-primary btn-sm" data-control-action="new-rule" data-user-id="${userId}">${escapeHtml(t("adm_control_save_rule"))}</button>
  </div>
  <div class="table-wrap">
   <table class="admin-control-rule-table">
    <thead><tr>
     <th>${escapeHtml(t("adm_control_order_number"))}</th>
     <th>${escapeHtml(t("adm_control_negative_amount"))}</th>
     <th>${escapeHtml(t("adm_control_order_profit"))}</th>
     <th>${escapeHtml(t("adm_control_status"))}</th>
     <th>${escapeHtml(t("th_actions"))}</th>
    </tr></thead>
    <tbody>${rows}</tbody>
   </table>
  </div>
  <section class="admin-control-completed-rules">
   <h4>${escapeHtml(t("adm_control_completed_rules"))}</h4>
   ${completedRules.length ? `<div class="table-wrap">
    <table class="admin-control-rule-table">
     <thead><tr>
      <th>${escapeHtml(t("adm_control_order_number"))}</th>
      <th>${escapeHtml(t("adm_control_negative_amount"))}</th>
      <th>${escapeHtml(t("adm_control_order_profit"))}</th>
      <th>${escapeHtml(t("adm_control_status"))}</th>
      <th>${escapeHtml(t("th_actions"))}</th>
     </tr></thead>
     <tbody>${completedRows}</tbody>
    </table>
   </div>` : `<p class="small muted">${escapeHtml(t("adm_control_no_completed_rules"))}</p>`}
  </section>
 </section>`;
}

function renderAdminControl() {
 const host = document.getElementById("adminControlAccounts");
 if (!host) return;
 bindAdminControlEvents(host);
 const list = document.getElementById("adminControlAccountList");
 const details = document.getElementById("adminControlAccountDetails");
 if (!list || !details) return;
 const users = Array.isArray(appState.users) ? appState.users : [];
 if (!users.length) {
  list.innerHTML = `<div class="small muted">${escapeHtml(t("adm_control_empty"))}</div>`;
  details.innerHTML = "";
  return;
 }
 const query = String(document.getElementById("adminControlSearch")?.value || "").trim().toLowerCase();
 const filteredUsers = users.filter((user) => {
  const searchable = [user.accountId, user.name, user.id].map((value) => String(value || "").toLowerCase());
  return !query || searchable.some((value) => value.includes(query));
 });
 if (!filteredUsers.some((user) => user.id === selectedAdminControlUserId)) {
  selectedAdminControlUserId = filteredUsers[0]?.id || "";
 }
 list.innerHTML = filteredUsers.length ? filteredUsers.map((user) => {
  const userId = escapeHtml(String(user.id));
  const online = user.online === true;
  const statusLabel = online ? t("adm_account_online") : t("adm_account_offline");
  const statusClass = online ? "pill-online" : "pill-offline";
  const lastOffline = online ? "—" : formatAdminAccountTimestamp(user.lastOfflineAt);
  return `<button type="button" class="admin-control-account-option" data-control-select="${userId}" aria-pressed="${String(user.id === selectedAdminControlUserId)}">
   <span class="admin-control-account-option-head">
    <strong>${escapeHtml(String(user.name || user.accountId || user.id))}</strong>
    <span class="status-pill ${statusClass}">${escapeHtml(statusLabel)}</span>
   </span>
   <span class="admin-control-account-option-meta small muted">${escapeHtml(String(user.accountId || user.id))} · ${getUserOrderProgress(user)}/30</span>
   <span class="admin-control-account-dates small muted">
    <span>${escapeHtml(t("adm_account_created_at"))}: ${escapeHtml(formatAdminAccountTimestamp(user.createdAt))}</span>
    <span>${escapeHtml(t("adm_account_last_offline"))}: ${escapeHtml(lastOffline)}</span>
   </span>
  </button>`;
 }).join("") : `<div class="small muted">${escapeHtml(t("adm_control_no_search_results"))}</div>`;
 const selectedUser = filteredUsers.find((user) => user.id === selectedAdminControlUserId);
 details.innerHTML = renderAdminControlAccountDetails(selectedUser);
}

function getAdminControlInput(attribute, userId, ruleId = "") {
 return Array.from(document.querySelectorAll(`[${attribute}]`)).find((element) =>
  element.dataset.userId === String(userId)
   && (!ruleId || element.dataset.ruleId === String(ruleId))
 );
}

async function saveAdminControlAccountValues(userId) {
 if (!isAdminLoggedIn) return;
 const user = (appState.users || []).find((item) => item.id === userId);
 if (!user) return;
 const balance = Number(getAdminControlInput("data-control-account-balance", userId)?.value);
 const negativeAmount = Number(getAdminControlInput("data-control-account-negative", userId)?.value);
 if (!Number.isFinite(balance) || balance < 0 || !Number.isFinite(negativeAmount) || negativeAmount < 0) {
  showCenterRoundedAlert("Invalid account values", "Balance and negative amount must be non-negative numbers.", true);
  return;
 }
 const previous = JSON.parse(JSON.stringify(user));
 user.balance = Number(balance.toFixed(2));
 user.__tbLastBalance = user.balance;
 user.negativeAmount = Number(negativeAmount.toFixed(2));
 if (user.pendingLuckyOrder) {
  const heldOrder = user.pendingLuckyOrder;
  heldOrder.negAmount = user.negativeAmount;
  heldOrder.holdApplied = user.negativeAmount > 0;
  const rule = user.catchRules?.find((item) => item.id === heldOrder.ruleId);
  if (rule) {
   rule.negAmount = user.negativeAmount;
   rule.negativeAmount = user.negativeAmount;
  }
  if (!settleClearedNegativeHold(user)) updatePendingOrderShortfallRecord(user, heldOrder);
 }
 try {
  if (saveState() === false) throw new Error(t("booking_save_failed"));
  window.TB_RECORD_ACCOUNT_OVERRIDE?.(user, { balance: user.balance, negativeAmount: user.negativeAmount });
  if (typeof window.TB_FLUSH_SCOPED_FIREBASE_WRITES === "function"
   && await window.TB_FLUSH_SCOPED_FIREBASE_WRITES() !== true) {
   throw new Error(t("booking_save_failed"));
  }
  syncAllUI();
  renderAdminControl();
  showPlatformToast(t("adm_control_save_values"), `${user.name}: ${formatMoney(user.balance)}`);
 } catch (error) {
  Object.keys(user).forEach((key) => { if (!Object.prototype.hasOwnProperty.call(previous, key)) delete user[key]; });
  Object.assign(user, previous);
  saveState();
  window.TB_RECORD_ACCOUNT_OVERRIDE?.(user, {
   balance: previous.balance,
   completedOrders: previous.completedOrders,
   negativeAmount: previous.negativeAmount
  });
  syncAllUI();
  if (handleAdminPermissionDenied(error)) return;
  showCenterRoundedAlert("Account update failed", error?.message || t("booking_save_failed"), true);
 }
}

async function saveAdminCatchRule(userId, ruleId = "") {
 if (!isAdminLoggedIn) return;
 const user = appState.users.find((item) => item.id === userId);
 if (!user) return;
 const orderInput = ruleId
  ? getAdminControlInput("data-control-order", userId, ruleId)?.value
  : Array.from(document.querySelectorAll("[data-control-new-order]")).find((element) => element.dataset.controlNewOrder === String(userId))?.value;
 const negativeInput = ruleId
  ? getAdminControlInput("data-control-negative", userId, ruleId)?.value
  : Array.from(document.querySelectorAll("[data-control-new-negative]")).find((element) => element.dataset.controlNewNegative === String(userId))?.value;
 const profitInput = ruleId
  ? getAdminControlInput("data-control-profit", userId, ruleId)?.value
  : Array.from(document.querySelectorAll("[data-control-new-profit]")).find((element) => element.dataset.controlNewProfit === String(userId))?.value;
 const orderText = String(orderInput ?? "").trim();
 const negativeText = String(negativeInput ?? "").trim();
 const profitText = String(profitInput ?? "").trim();
 const orderNum = Number(orderText);
 const negAmount = Number(negativeText);
 const profit = Number(profitText);
 if (!orderText || !negativeText || !profitText
  || !Number.isInteger(orderNum) || orderNum < 1 || orderNum > 30
  || !Number.isFinite(negAmount) || negAmount < 0
  || !Number.isFinite(profit) || profit < 0) {
  showCenterRoundedAlert("Invalid order rule", "Enter an order number from 1 to 30 and non-negative amounts.", true);
  return;
 }
 const previous = JSON.parse(JSON.stringify(user));
 user.catchRules = Array.isArray(user.catchRules) ? user.catchRules : [];
 let rule = ruleId ? user.catchRules.find((item) => item.id === ruleId) : null;
 if (ruleId && !rule) return;
 if (!rule) {
  rule = { id: `RUL-${Date.now().toString(36)}`, used: false };
  user.catchRules.push(rule);
 }
 rule.orderNum = orderNum;
 rule.negAmount = Number(negAmount.toFixed(2));
 rule.profit = Number(profit.toFixed(2));
 rule.targetOrder = rule.orderNum;
 rule.negativeAmount = rule.negAmount;
 rule.orderProfit = rule.profit;
 if (user.pendingLuckyOrder?.ruleId === rule.id) {
  user.pendingLuckyOrder.negAmount = rule.negAmount;
  user.pendingLuckyOrder.profit = rule.profit;
  user.pendingLuckyOrder.holdApplied = rule.negAmount > 0;
  user.negativeAmount = rule.negAmount;
  if (!settleClearedNegativeHold(user)) updatePendingOrderShortfallRecord(user, user.pendingLuckyOrder);
 }
 try {
  if (saveState() === false) throw new Error(t("booking_save_failed"));
  window.TB_RECORD_ACCOUNT_OVERRIDE?.(user, { negativeAmount: user.negativeAmount });
  syncAllUI();
  if (typeof window.TB_FLUSH_SCOPED_FIREBASE_WRITES === "function"
   && await window.TB_FLUSH_SCOPED_FIREBASE_WRITES() !== true) {
   throw new Error(t("booking_save_failed"));
  }
  showPlatformToast(t("adm_control_save_rule"), `${user.name}: #${orderNum}`);
 } catch (error) {
  Object.keys(user).forEach((key) => { if (!Object.prototype.hasOwnProperty.call(previous, key)) delete user[key]; });
  Object.assign(user, previous);
  saveState();
  syncAllUI();
  if (handleAdminPermissionDenied(error)) return;
  showCenterRoundedAlert("Order rule save failed", error?.message || t("booking_save_failed"), true);
 }
}

async function deleteAutoCatchRule(userId, ruleId) {
 if (!isAdminLoggedIn) return;
 const u = appState.users.find((x) => x.id === userId);
 if (!u || !Array.isArray(u.catchRules)) return;
 const previous = JSON.parse(JSON.stringify(u));
 u.catchRules = u.catchRules.filter((r) => r.id !== ruleId);
 if (u.pendingLuckyOrder?.ruleId === ruleId) {
  removePendingBookingShortfallRecord(u, u.pendingLuckyOrder);
  delete u.pendingLuckyOrder;
  u.negativeAmount = 0;
 } else {
  const removed = previous.catchRules?.find((rule) => rule.id === ruleId);
  if (removed && Number(u.negativeAmount) === Number(getCatchRuleValue(removed, "negAmount"))) u.negativeAmount = 0;
 }
 try {
  if (saveState() === false) throw new Error(t("booking_save_failed"));
  window.TB_RECORD_ACCOUNT_OVERRIDE?.(u, { negativeAmount: u.negativeAmount });
  syncUserUI();
  syncBookingCycleUI();
  renderAdminControl();
  renderAdminUsers();
  if (typeof window.TB_FLUSH_SCOPED_FIREBASE_WRITES === "function"
   && await window.TB_FLUSH_SCOPED_FIREBASE_WRITES() !== true) {
   throw new Error(t("booking_save_failed"));
  }
 } catch (error) {
  Object.assign(u, previous);
  saveState();
  syncAllUI();
  if (handleAdminPermissionDenied(error)) return;
  showCenterRoundedAlert("Held order removal failed", error?.message || t("booking_save_failed"), true);
  return;
 }
 syncUserUI();
 syncBookingCycleUI();
 renderAdminControl();
 renderAdminUsers();
}

async function adminConfirmHeldOrder(userId, ruleId) {
 if (!isAdminLoggedIn) return;
 const user = appState.users.find((item) => item.id === userId);
 const heldOrder = user?.pendingLuckyOrder;
 if (!user || !heldOrder || heldOrder.ruleId !== ruleId) return;
 const previous = JSON.parse(JSON.stringify(user));
 const pendingHistoryId = heldOrder.historyRecordId || "";
 const profit = Math.max(0, Number(heldOrder.profit) || 0);
 const amount = Math.max(0, Number(heldOrder.amount) || 0);
 const shortfall = Math.max(0, Number(heldOrder.negAmount) || 0);
 const orderNum = Math.min(30, Math.max(1, Number(heldOrder.orderNum) || Number(user.completedOrders || 0) + 1));
 const hotelName = String(heldOrder.hotelName || "Hotel");
 const balance = Math.max(0, Number(user.balance) || 0);
 const capital = Number(heldOrder.capital) > 0
  ? getBookingCapital({ bookingCapital: heldOrder.capital })
  : getBookingCapital(user);
 user.bookingCapital = capital;
 user.balance = Number((balance + shortfall + profit).toFixed(2));
 user.cycleProfit = Number(((Number(user.cycleProfit) || 0) + profit).toFixed(2));
 user.negativeAmount = 0;
 user.completedOrders = Math.min(30, Math.max(Number(user.completedOrders) || 0, orderNum));
 delete user.pendingLuckyOrder;
 const rule = (user.catchRules || []).find((item) => item.id === ruleId);
 if (rule) {
  rule.used = true;
  rule.status = "confirmed";
  rule.confirmedAt = Date.now();
 }
 user.__tbLastBalance = user.balance;
 user.history = Array.isArray(user.history) ? user.history : [];
 removePendingBookingShortfallRecord(user, heldOrder);
 const profitRecord = appendBookingProfitRecord(user, {
  orderNum,
  hotelName,
  bookingAmount: amount,
  profit,
  shortfall,
  recordId: pendingHistoryId
 });
 if (rule) rule.confirmedOrderId = profitRecord.id;
 user.history.unshift({
  id: profitRecord.id,
  ts: formatExactHistoryDateTime(new Date()),
  text: formatBookingMessage("booking_history_completed", {
   order: orderNum,
   hotel: hotelName,
   amount: formatMoney(profit)
  })
 });
 try {
  if (saveState() === false) throw new Error(t("booking_save_failed"));
  window.TB_RECORD_ACCOUNT_OVERRIDE?.(user, {
   balance: user.balance,
   completedOrders: user.completedOrders,
   negativeAmount: user.negativeAmount
  });
  if (typeof window.TB_FLUSH_SCOPED_FIREBASE_WRITES === "function"
   && await window.TB_FLUSH_SCOPED_FIREBASE_WRITES() !== true) {
   throw new Error(t("booking_save_failed"));
  }
 } catch (error) {
  Object.keys(user).forEach((key) => {
   if (!Object.prototype.hasOwnProperty.call(previous, key)) delete user[key];
  });
  Object.assign(user, previous);
  saveState();
  window.TB_RECORD_ACCOUNT_OVERRIDE?.(user, {
   balance: previous.balance,
   completedOrders: previous.completedOrders,
   negativeAmount: previous.negativeAmount
  });
  syncAllUI();
  if (handleAdminPermissionDenied(error)) return;
  showCenterRoundedAlert("Held order confirmation failed", error?.message || t("booking_save_failed"), true);
  return;
 }
 syncAllUI();
 const lastOrder = document.getElementById("lastCompletedOrderBox");
 if (lastOrder) {
  lastOrder.classList.remove("hidden");
  lastOrder.textContent = `#${orderNum}/30 · ${hotelName} · +${formatMoney(profit)}`;
 }
 renderAdminControl();
}
function renderAdminCsAll() {
 renderAdminCsList();
 renderAdminCsMessages();
}

function renderAdminCsList() {
 const wrap = document.getElementById("adminCsThreads");
 if (!wrap) return;
 const q = (document.getElementById("csUserSearch")?.value || "").trim().toLowerCase();
 const users = (appState.users || []).filter((u) =>
  !q || (u.name || "").toLowerCase().includes(q) || (u.phone || "").toLowerCase().includes(q)
 );
 if (!users.length) {
  activeAdminCsUserId = "";
  wrap.innerHTML = `<div class="small muted" style="padding:12px">No users found.</div>`;
  return;
 }
 if (!users.some((user) => user.id === activeAdminCsUserId)) activeAdminCsUserId = users[0].id;
 wrap.innerHTML = users.map((u) => `
  <div class="cs-thread-item ${u.id === activeAdminCsUserId ? "active" : ""}" onclick="selectAdminCsUser('${u.id}')">
   <div>
    <strong>${escapeHtml(u.name)}</strong><br/>
    <span class="small muted">${escapeHtml(u.phone || u.email || "")}</span>
   </div>
   <span class="status-pill ${u.online ? "pill-online" : "pill-offline"}">${u.online ? "Online" : "Offline"}</span>
  </div>
 `).join("");
}

function selectAdminCsUser(userId) {
 activeAdminCsUserId = userId;
 renderAdminCsAll();
}

function renderAdminCsMessages() {
 const headerEl = document.getElementById("adminCsActiveHeader");
 const box = document.getElementById("adminCsMessages");
 const u = appState.users.find((x) => x.id === activeAdminCsUserId);
 if (headerEl) {
  const suffix = t("chat_with_suffix");
  headerEl.textContent = u
   ? `${t("chat_with_prefix")} ${u.name}${suffix && suffix !== "chat_with_suffix" ? ` ${suffix}` : ""}`
   : t("cs_select_user");
 }
 if (!box) return;
 if (!u) {
  box.innerHTML = `<div class="small muted" style="text-align:center;margin:auto">${escapeHtml(t("cs_select_thread"))}</div>`;
  return;
 }
 const list = normalizeChatMessages(appState.messages[u.id] || []);
 box.innerHTML = list.map((m) => `
  <div class="chat-msg ${m.sender === "admin" ? "user" : "admin"}">
   ${renderChatMessageImage(m)}
   ${m.text ? `<div>${escapeHtml(m.text)}</div>` : ""}
   ${isAdminLoggedIn && m.sender === "admin" && m.id ? `<div class="chat-msg-actions">
    <button type="button" data-admin-message-action="edit" data-message-id="${escapeHtml(m.id)}">${escapeHtml(t("chat_message_edit"))}</button>
    <button type="button" data-admin-message-action="delete" data-message-id="${escapeHtml(m.id)}">${escapeHtml(t("chat_message_delete"))}</button>
   </div>` : ""}
   <div class="chat-meta">${escapeHtml(m.time || "")}</div>
  </div>
 `).join("");
 renderStoredImages(box);
 box.scrollTop = box.scrollHeight;
}

async function editAdminCsMessage(messageId) {
 if (!isAdminLoggedIn || !activeAdminCsUserId || !messageId) return;
 const list = appState.messages[activeAdminCsUserId] || [];
 const message = list.find((item) => item.id === messageId && item.sender === "admin");
 if (!message) return;
 const updatedText = await window.prompt(t("chat_message_edit_prompt"), message.text || "", {
  title: t("chat_message_edit"),
  confirmLabel: t("btn_save")
 });
 if (updatedText === null) return;
 const text = updatedText.trim();
 if (!text) {
  showPlatformToast(t("chat_message_edit"), t("chat_message_empty"));
  return;
 }
 message.text = text;
 saveState();
 renderAdminCsMessages();
 if (currentSessionUserId === activeAdminCsUserId) renderSupportMessages();
}

async function deleteAdminCsMessage(messageId) {
 if (!isAdminLoggedIn || !activeAdminCsUserId || !messageId) return;
 const list = appState.messages[activeAdminCsUserId] || [];
 const index = list.findIndex((item) => item.id === messageId && item.sender === "admin");
 if (index < 0) return;
 const confirmed = await showPlatformDialog({
  type: "confirm",
  title: t("chat_message_delete"),
  message: t("chat_message_delete_confirm"),
  confirmLabel: t("chat_message_delete"),
  variant: "danger"
 });
 if (!confirmed) return;
 list.splice(index, 1);
 saveState();
 renderAdminCsMessages();
 if (currentSessionUserId === activeAdminCsUserId) renderSupportMessages();
}

function appendAdminCsMessageToUser(userId, text) {
 if (!isAdminLoggedIn) return false;
 const targetId = String(userId || "").trim();
 const user = (appState.users || []).find((item) => item.id === targetId);
 if (!user) {
  showCenterRoundedAlert("Customer Service", "Select an existing customer conversation first.", true);
  return false;
 }
 const message = {
  id: makePlatformEventId("MSG"),
  sender: "admin",
  text: String(text || "").trim(),
  time: nowTimeStr()
 };
 if (!message.text || !appendChatMessageLocally(user, message)) return false;
 if (activeAdminCsUserId === targetId) renderAdminCsMessages();
 if (currentSessionUserId === targetId) {
  renderSupportMessages();
  showIncomingCsToast("Trip Booking Support", message.text, message.time);
 }
 return true;
}

function sendAdminCsMessage() {
 if (!isAdminLoggedIn) return;
 const targetUserId = String(activeAdminCsUserId || "");
 const input = document.getElementById("adminCsInput");
 const text = (input?.value || "").trim();
 if (!text) return;
 if (!appendAdminCsMessageToUser(targetUserId, text)) return;
 if (input) {
  input.value = "";
  input.style.height = "auto";
 }
}

function renderAdminBanksTab() {
 const grid = document.getElementById("adminBankProviderGrid");
 if (!grid) return;
 if (!selectedAdminBankProviderId && BANK_PROVIDERS[0]) {
  selectedAdminBankProviderId = BANK_PROVIDERS[0].id;
 }
 grid.innerHTML = BANK_PROVIDERS.map((p) => {
  const count = (appState.adminBankAccounts || []).filter((a) => a.providerId === p.id).length;
  return `
   <div class="bank-provider-card ${p.id === selectedAdminBankProviderId ? "active" : ""}" onclick="selectAdminBankProvider('${p.id}')">
    <div class="bank-provider-name">${escapeHtml(p.name)}</div>
    <div class="bank-provider-type">${escapeHtml(p.defaultCategory)}</div>
    <div class="bank-provider-count">${count} Account(s)</div>
   </div>
  `;
 }).join("");
 renderAdminBankAccountsRows();
}

function selectAdminBankProvider(providerId) {
 selectedAdminBankProviderId = providerId;
 const prov = BANK_PROVIDERS.find((p) => p.id === providerId);
 const panel = document.getElementById("adminBankFormPanel");
 const badge = document.getElementById("adminBankSelectedProviderBadge");
 const catSel = document.getElementById("admBankCategorySelect");
 if (panel) panel.classList.remove("hidden");
 if (badge && prov) badge.textContent = prov.name;
 if (catSel && prov) catSel.value = prov.defaultCategory;
 renderAdminBanksTab();
}
function cancelAdminProviderBankForm() {
 editingAdminBankAccountId = null;
 document.getElementById("adminBankFormPanel")?.classList.add("hidden");
}

function saveAdminProviderBankAccount() {
 const prov = BANK_PROVIDERS.find((p) => p.id === selectedAdminBankProviderId) || BANK_PROVIDERS[0];
 const category = document.getElementById("admBankCategorySelect")?.value || prov.defaultCategory;
 const holderName = (document.getElementById("admBankHolderInput")?.value || "").trim();
 const accountNumber = (document.getElementById("admBankNumberInput")?.value || "").trim();
 const errEl = document.getElementById("adminBankErr");

 if (!holderName || !accountNumber) {
  if (errEl) errEl.textContent = "Please enter holder name and phone/account number.";
  return;
 }
 if (errEl) errEl.textContent = "";

 appState.adminBankAccounts = appState.adminBankAccounts || [];
 if (editingAdminBankAccountId) {
  const item = appState.adminBankAccounts.find((a) => a.id === editingAdminBankAccountId);
  if (item) {
   item.providerId = prov.id;
   item.providerName = prov.name;
   item.category = category;
   item.holderName = holderName;
   item.accountNumber = accountNumber;
  }
  editingAdminBankAccountId = null;
 } else {
  appState.adminBankAccounts.push({
   id: "BNK-" + Date.now().toString(36).toUpperCase(),
   providerId: prov.id,
   providerName: prov.name,
   category,
   holderName,
   accountNumber,
   isDefault: appState.adminBankAccounts.length === 0
  });
 }

 const hInp = document.getElementById("admBankHolderInput");
 const nInp = document.getElementById("admBankNumberInput");
 if (hInp) hInp.value = "";
 if (nInp) nInp.value = "";
 document.getElementById("adminBankFormPanel")?.classList.add("hidden");
 saveState();
 renderAdminBanksTab();
}

function setDefaultAdminBank(accId) {
 (appState.adminBankAccounts || []).forEach((a) => {
  a.isDefault = a.id === accId;
 });
 saveState();
 renderAdminBankAccountsRows();
}

function deleteAdminBank(accId) {
 appState.adminBankAccounts = (appState.adminBankAccounts || []).filter((a) => a.id !== accId);
 saveState();
 renderAdminBanksTab();
}

function renderAdminBankAccountsRows() {
 const tbody = document.getElementById("adminBankAccountsRows");
 if (!tbody) return;
 const list = appState.adminBankAccounts || [];
 if (!list.length) {
  tbody.innerHTML = `<tr><td colspan="7" class="muted" style="text-align:center">No bank accounts added yet.</td></tr>`;
  return;
 }
 tbody.innerHTML = list.map((a, idx) => `
  <tr>
   <td>${idx + 1}</td>
   <td><strong>${escapeHtml(a.providerName)}</strong></td>
   <td>${escapeHtml(a.category)}</td>
   <td>${escapeHtml(a.holderName)}</td>
   <td>${escapeHtml(a.accountNumber)}</td>
   <td><span class="status-pill ${a.isDefault ? "pill-online" : "pill-offline"}">${a.isDefault ? "Default" : "Active"}</span></td>
   <td>
    <div style="display:flex;gap:5px;flex-wrap:wrap">
     <button type="button" class="btn btn-secondary btn-xs" onclick="setDefaultAdminBank('${a.id}')">Default</button>
     <button type="button" class="btn btn-danger btn-xs" onclick="deleteAdminBank('${a.id}')">Delete</button>
    </div>
   </td>
  </tr>
 `).join("");
}

function renderProfitTiersTable() {
 const tbody = document.getElementById("adminProfitTiersRows");
 if (!tbody) return;
 const tiers = appState.profitTiers || [];
 tbody.innerHTML = tiers.map((tr, idx) => `
  <tr>
   <td>${idx + 1}</td>
   <td>${formatMoney(tr.principal)}</td>
   <td>${formatMoney(tr.profit30)}</td>
   <td>
    <div style="display:flex;gap:5px">
     <button type="button" class="btn btn-secondary btn-xs" onclick="startEditProfitTier(${idx})">Edit</button>
     <button type="button" class="btn btn-danger btn-xs" onclick="deleteProfitTier(${idx})">Delete</button>
    </div>
   </td>
  </tr>
 `).join("");
}

function confirmProfitTierEntry() {
 const pVal = Number(document.getElementById("tierPrincipalInput")?.value);
 const prVal = Number(document.getElementById("tierProfitInput")?.value);
 const errEl = document.getElementById("adminTierErr");
 if (Number.isNaN(pVal) || pVal < 100 || Number.isNaN(prVal) || prVal < 0) {
  if (errEl) errEl.textContent = "Principal must be >= $100 and profit >= $0.";
  return;
 }
 if (errEl) errEl.textContent = "";
 appState.profitTiers = appState.profitTiers || [];
 if (editingProfitTierIndex !== null && appState.profitTiers[editingProfitTierIndex]) {
  appState.profitTiers[editingProfitTierIndex] = { principal: pVal, profit30: prVal };
  editingProfitTierIndex = null;
 } else {
  appState.profitTiers.push({ principal: pVal, profit30: prVal });
 }
 appState.profitTiers.sort((a, b) => a.principal - b.principal);
 document.getElementById("tierPrincipalInput").value = "";
 document.getElementById("tierProfitInput").value = "";
 document.getElementById("tierCancelEditBtn")?.classList.add("hidden");
 saveState();
 renderProfitTiersTable();
}

function startEditProfitTier(idx) {
 const item = appState.profitTiers?.[idx];
 if (!item) return;
 editingProfitTierIndex = idx;
 document.getElementById("tierPrincipalInput").value = item.principal;
 document.getElementById("tierProfitInput").value = item.profit30;
 document.getElementById("tierCancelEditBtn")?.classList.remove("hidden");
}

function cancelProfitTierEdit() {
 editingProfitTierIndex = null;
 document.getElementById("tierPrincipalInput").value = "";
 document.getElementById("tierProfitInput").value = "";
 document.getElementById("tierCancelEditBtn")?.classList.add("hidden");
}

function deleteProfitTier(idx) {
 appState.profitTiers.splice(idx, 1);
 saveState();
 renderProfitTiersTable();
}

function renderAdminHotels() {
 const tbody = document.getElementById("adminHotelsRows");
 if (!tbody) return;
 const q = (document.getElementById("adminHotelSearch")?.value || "").trim().toLowerCase();
 const list = HOTELS_CATALOG.filter((h) =>
  !q || h.name.toLowerCase().includes(q) || h.city.toLowerCase().includes(q) || h.country.toLowerCase().includes(q)
 );
 tbody.innerHTML = list.slice(0, 100).map((h) => `
  <tr>
   <td>${escapeHtml(h.id)}</td>
   <td>${escapeHtml(h.name)}</td>
   <td>${escapeHtml(h.city)}, ${escapeHtml(h.country)}</td>
   <td>${renderHotelStars(h.stars)}</td>
   <td>$${h.price}</td>
   <td><button type="button" class="btn btn-secondary btn-xs" onclick="openHotelDetail('${h.id}')">View</button></td>
  </tr>
 `).join("");
}

function renderAccountInfoModalRows() {
 const tbody = document.getElementById("accountInfoModalRows");
 if (!tbody) return;
 const users = appState.users || [];
 tbody.innerHTML = users.map((user, idx) => {
  const location = user.location || {};
  const latitude = Number(location.latitude);
  const longitude = Number(location.longitude);
  const hasCoordinates = Number.isFinite(latitude) && latitude >= -90 && latitude <= 90
   && Number.isFinite(longitude) && longitude >= -180 && longitude <= 180;
  const coordinates = hasCoordinates ? `${latitude}, ${longitude}` : "—";
  const mapUrl = hasCoordinates
   ? `https://www.google.com/maps?q=${encodeURIComponent(`${latitude},${longitude}`)}`
   : "";
  const clientType = ["Website", "App"].includes(user.clientType) ? user.clientType : "Unknown";
  const device = user.clientDevice || "Unknown device";
  const updatedAt = user.online
   ? user.lastSeenAt || location.updatedAt || user.lastOfflineAt
   : user.lastOfflineAt || location.updatedAt || user.lastSeenAt;
  return `
   <tr>
    <td>${idx + 1}</td>
    <td><strong>${escapeHtml(user.name)}</strong><br/><span class="small muted">${escapeHtml(user.phone || user.email || "")}</span></td>
    <td>${escapeHtml(user.inviteCode || "-")}</td>
    <td class="small"><strong>${escapeHtml(clientType)}</strong><br/><span class="muted">${escapeHtml(device)}</span></td>
    <td class="small">${escapeHtml(coordinates)}</td>
    <td class="small muted">${escapeHtml(formatAdminAccountTimestamp(updatedAt))}</td>
    <td>${mapUrl ? `<a href="${escapeHtml(mapUrl)}" target="_blank" rel="noopener noreferrer">Google Maps</a>` : "—"}</td>
   </tr>
  `;
 }).join("");
}

function openAccountInfoModal() {
 renderAccountInfoModalRows();
 openModal("accountInfoModal");
}

function renderAdminAll() {
 renderAdminStats();
 renderAdminUsers();
 renderAdminControl();
 renderAdminTransactions();
 renderAdminCsAll();
 renderAdminBanksTab();
 renderProfitTiersTable();
 renderAdminHotels();
}

function renderActivityTicker() {
 const track = document.getElementById("activityTickerSlide");
 if (!track) return;
 const items = [
  "Member ***419 completed Pan Pacific Yangon booking (+$12.50)",
  "Live USD ↔ MMK feed active · 2s rise/drop pulse · 1D to 1Y history",
  "Member ***882 bound KBZ Pay & completed 30/30 orders",
  "New Europe & Asia hotel deals added to catalog"
 ];
 track.textContent = items.join("   ·   ");
}

function getHistoryRecordCategory(item) {
 const kind = String(item?.kind || item?.type || "").toLowerCase();
 const text = String(item?.text || item?.label || "").toLowerCase();
 if (kind === "deposit" || text.includes("deposit") || text.includes("ငွေသွင်း")) return "deposit";
 if (kind === "withdraw" || text.includes("withdraw") || text.includes("ငွေထုတ်")) return "withdraw";
 if (
  ["profit", "booking", "order", "commission", "order_shortfall", "shortfall"].includes(kind)
  || /booking|order|commission|profit/.test(text)
  || ["ဘိုကင်", "ဘွတ်ကင်", "အော်ဒါ", "ကော်မရှင်", "အမြတ်"].some((word) => text.includes(word))
 ) return "booking";
 return "";
}

function getHistoryRecords(user) {
 if (!user) return [];
 const groups = [
  user.depositHistory,
  user.withdrawHistory,
  user.bookingProfitHistory,
  user.profitHistory,
  user.txHistory,
  user.history
 ];
 const seen = new Set();
 return groups.flatMap((entries) => Array.isArray(entries) ? entries : []).reduce((records, item) => {
  const category = getHistoryRecordCategory(item);
  if (!category) return records;
  const id = item?.id ? `${category}:${item.id}` : [
   category,
   item?.ts || item?.createdAt || "",
   item?.text || item?.label || "",
   item?.amount ?? ""
  ].join("|");
  if (seen.has(id)) return records;
  seen.add(id);
  records.push({ ...item, _historyCategory: category });
  return records;
 }, []).sort((a, b) => {
  const dateA = new Date(formatExactHistoryDateTime(a.ts || a.createdAt || a.decidedAt || a.time).replace(" ", "T")).getTime();
  const dateB = new Date(formatExactHistoryDateTime(b.ts || b.createdAt || b.decidedAt || b.time).replace(" ", "T")).getTime();
  return dateB - dateA;
 });
}

function getHistoryStatus(item, category) {
 const raw = String(item?.status || "").toLowerCase();
 const text = String(item?.text || item?.label || "").toLowerCase();
 if (raw === "pending") return "pending";
 if (["rejected", "declined", "failed", "cancelled"].includes(raw) || /rejected|declined|ငြင်းပယ်|ပယ်ချ/.test(text)) return "rejected";
 if (raw === "partial" || text.includes("partial")) return "partial";
 if (["approved", "completed", "complete", "success", "accepted"].includes(raw) || /approved|completed|အောင်မြင်|ပြီးစီး/.test(text)) return "approved";
 return category === "booking" ? "approved" : "pending";
}

function renderHistoryRecords(user = getActiveUser()) {
 const list = document.getElementById("historyList");
 const page = document.getElementById("historyPage");
 if (!list || !page) return;
 const activeFilter = page.dataset.activeFilter || "all";
 page.querySelectorAll("[data-history-filter]").forEach((button) => {
  const active = button.dataset.historyFilter === activeFilter;
  button.classList.toggle("active", active);
  button.setAttribute("aria-selected", String(active));
 });

 const records = getHistoryRecords(user).filter((record) =>
  activeFilter === "all" || record._historyCategory === activeFilter
 );
 list.replaceChildren();
 if (!records.length) {
  const empty = document.createElement("div");
  empty.className = "small muted";
  empty.textContent = t("history_empty");
  list.appendChild(empty);
  return;
 }

 records.forEach((item) => {
  const category = item._historyCategory;
  const status = getHistoryStatus(item, category);
  const record = document.createElement("article");
  record.className = "history-record";

  const heading = document.createElement("div");
  heading.className = "history-record-heading";
  const type = document.createElement("span");
  type.className = "history-record-type";
  type.textContent = t(`history_type_${category}`);
  const statusBadge = document.createElement("span");
  statusBadge.className = `history-record-status history-record-status--${status}`;
  statusBadge.textContent = t(`history_status_${status}`);
  heading.append(type, statusBadge);

  const details = document.createElement("div");
  details.className = "history-record-details";
  const hotelName = String(item.hotelName || item.hotel?.name || "").trim();
  const pendingOrder = user?.pendingLuckyOrder;
  const pendingBookingAmount = Number(pendingOrder?.orderNum) === Number(item.orderNum)
   ? Number(pendingOrder.amount) || 0
   : 0;
  const bookingAmount = Math.max(0, Number(item.bookingAmount) || pendingBookingAmount);
  const amount = Number(item.profit ?? item.amount ?? item.commission);
  const shortfall = Math.max(0, Number(item.shortfall) || 0);
  const appendSummaryRow = (label, value, isShortfall = false) => {
   const row = document.createElement("div");
   row.className = "booking-summary-row";
   const labelEl = document.createElement("span");
   labelEl.textContent = label;
   const valueEl = document.createElement("strong");
   valueEl.textContent = value;
   if (isShortfall) valueEl.className = "booking-shortfall-badge is-required";
   row.append(labelEl, valueEl);
   details.appendChild(row);
  };
  if (category === "booking" && bookingAmount > 0) {
   appendSummaryRow(t("booking_amount_title"), formatMoney(bookingAmount));
  }
  if (category === "booking" && Number.isFinite(amount) && amount !== 0) {
   appendSummaryRow(t("booking_commission_title"), `+${formatMoney(Math.abs(amount))}`);
  } else if (category !== "booking" && Number.isFinite(amount) && amount !== 0) {
   const amountLine = document.createElement("span");
   amountLine.className = "history-record-amount";
   const sign = category === "withdraw" ? "-" : "+";
   amountLine.textContent = `${t("history_amount_label")}: ${sign}${formatMoney(Math.abs(amount))}`;
   details.appendChild(amountLine);
  }
  if (category === "booking" && shortfall > 0) {
   appendSummaryRow(t("booking_negative_title"), formatMoney(shortfall), true);
  }
  const itemText = String(item.text || item.label || "").trim();
  const orderNumber = item.orderNum ? `#${item.orderNum}/30` : "";
  const detailText = [
   category === "booking" && hotelName && !itemText.includes(hotelName) ? hotelName : "",
   category === "booking" && orderNumber ? orderNumber : "",
   category === "booking" ? "" : itemText
  ].filter(Boolean).join(" · ");
  if (detailText) {
   const detailLine = document.createElement("span");
   detailLine.textContent = detailText;
   details.appendChild(detailLine);
  }
  if (item.method || item.bankType) {
   const methodLine = document.createElement("span");
   methodLine.textContent = `${t("history_method_label")}: ${item.method || item.bankType}`;
   details.appendChild(methodLine);
  }

  const date = document.createElement("time");
  date.className = "history-record-date";
  date.dateTime = formatExactHistoryDateTime(item.ts || item.createdAt || item.decidedAt || item.time).replace(" ", "T");
  date.textContent = `${t("history_date_label")}: ${formatExactHistoryDateTime(item.ts || item.createdAt || item.decidedAt || item.time)}`;
  record.append(heading, details, date);
  list.appendChild(record);
 });
}

function setHistoryFilter(filter) {
 const allowed = new Set(["all", "deposit", "withdraw", "booking"]);
 const page = document.getElementById("historyPage");
 if (!page || !allowed.has(filter)) return;
 page.dataset.activeFilter = filter;
 renderHistoryRecords();
}

function updateBookingProgressUI(completedOrders) {
 const completed = Math.min(30, Math.max(0, Number(completedOrders) || 0));
 ["bookingProgress", "profileBookingProgress"].forEach((prefix) => {
  const text = document.getElementById(`${prefix}Text`);
  const track = document.getElementById(`${prefix}Track`);
  const fill = document.getElementById(`${prefix}Fill`);
  if (text) text.textContent = `${completed}/30`;
  if (track) track.setAttribute("aria-valuenow", String(completed));
  if (fill) fill.style.width = `${(completed / 30) * 100}%`;
 });
}

function syncUserUI() {
 const user = getActiveUser();
 const headerAuthBtn = document.getElementById("headerAuthBtn");
 const guestCard = document.getElementById("guestAuthGateCard");
 const loggedCard = document.getElementById("loggedInProfileCard");

 if (user) {
  if (headerAuthBtn) headerAuthBtn.textContent = user.name;
  guestCard?.classList.add("hidden");
  loggedCard?.classList.remove("hidden");

  const nameEl = document.getElementById("profileName");
  const idEl = document.getElementById("profileAccountId");
  const phoneEl = document.getElementById("profilePhone");
  const balEl = document.getElementById("profileBalance");
  const invEl = document.getElementById("profileInvite");
  const linkEl = document.getElementById("platformShareLinkText");
  const avDiv = document.getElementById("profileAvatar");
  const avImg = document.getElementById("profileAvatarImg");
  const suspBox = document.getElementById("suspendedAccountNotice");
  const suspReason = document.getElementById("suspendedReasonText");
  const accountStatus = document.getElementById("profileAccountStatus");

  if (nameEl) nameEl.textContent = user.name;
  if (idEl) idEl.textContent = user.accountId || user.id;
  if (phoneEl) phoneEl.textContent = user.phone || user.email || "-";
  if (accountStatus) {
   const isOnline = user.online === true;
   accountStatus.textContent = isOnline ? "Online" : "Offline";
   accountStatus.parentElement?.classList.toggle("is-offline", !isOnline);
  }
  if (balEl) {
   balEl.textContent = formatMoney(Math.max(0, Number(user.balance) || 0));
  }
  if (invEl) invEl.textContent = user.inviteCode || "-";
  if (linkEl) linkEl.textContent = `${window.location.origin}${window.location.pathname}?ref=${encodeURIComponent(user.inviteCode || "")}`;

  if ((user.avatarDataUrl || user.avatarStoragePath) && avImg && avDiv) {
   if (user.avatarDataUrl) {
    delete avImg.dataset.storagePath;
    delete avImg.dataset.storageLoaded;
    avImg.dataset.previewUserId = String(user.id);
    avImg.src = user.avatarDataUrl;
   } else {
    const storagePath = String(user.avatarStoragePath);
    if (avImg.dataset.storagePath !== storagePath) {
     avImg.dataset.storagePath = storagePath;
     delete avImg.dataset.storageLoaded;
     delete avImg.dataset.storageLoading;
     if (avImg.dataset.previewUserId !== String(user.id)) avImg.removeAttribute("src");
    }
   }
   avImg.classList.remove("hidden");
   avDiv.classList.add("hidden");
   renderStoredImages(avImg.parentElement || document);
  } else if (avImg && avDiv) {
   delete avImg.dataset.storagePath;
   delete avImg.dataset.storageLoaded;
   delete avImg.dataset.storageLoading;
   delete avImg.dataset.previewUserId;
   avImg.removeAttribute("src");
   avImg.classList.add("hidden");
   avDiv.classList.remove("hidden");
  }
  const verificationMark = document.getElementById("profileVerificationMark");
  const verified = isUserVerified(user);
  if (verificationMark) {
   verificationMark.classList.toggle("hidden", !verified);
  }

  if (suspBox && suspReason) {
   if (user.suspended) {
    suspBox.classList.remove("hidden");
    suspReason.textContent = user.suspendReason || "Suspended by admin";
   } else {
    suspBox.classList.add("hidden");
   }
  }
  renderMemberRewards(user);
 } else {
  if (headerAuthBtn) headerAuthBtn.textContent = t("btn_login");
  guestCard?.classList.remove("hidden");
  loggedCard?.classList.add("hidden");
  updateProfileRewardUI(null);
 }

 const ordersDone = getUserOrderProgress(user);
 const walletVal = user ? (Number(user.balance) || 0) : 0;
 const profitVal = user ? getUserBookingProfitTotal(user) : 0;
 const boxVal = user ? (Number(user.negativeAmount) || 0) : 0;

 const tWallet = document.getElementById("taskWallet");
 const tProfit = document.getElementById("taskProfit");
 const tPending = document.getElementById("taskPendingProfit");
 const tOrders = document.getElementById("taskOrdersText");
 const circle = document.getElementById("orderCircle");
 const noticeBox = document.getElementById("pendingProfitNoticeBox");

 if (tWallet) {
  tWallet.textContent = formatMoney(Math.max(0, walletVal));
 }
 if (tProfit) tProfit.textContent = formatMoney(profitVal);
 if (tPending) tPending.textContent = formatMoney(boxVal);
 if (tOrders) tOrders.textContent = `${ordersDone}/30`;
 updateBookingProgressUI(ordersDone);

 if (circle) {
  const deg = Math.min(360, Math.round((ordersDone / 30) * 360));
  circle.style.background = `conic-gradient(var(--fb-primary) ${deg}deg, var(--fb-border) ${deg}deg)`;
  const sp = circle.querySelector("span");
  if (sp) sp.textContent = `${ordersDone}/30`;
 }

 if (noticeBox) {
  if (boxVal > 0) {
   noticeBox.classList.remove("hidden");
   noticeBox.textContent = formatBookingMessage("booking_shortfall_notice", { amount: formatMoney(boxVal) });
  } else {
   noticeBox.classList.add("hidden");
  }
 }

 renderHistoryRecords(user);

 renderSupportMessages();
 enforceBannedAccountLock(user);
}

function syncAllUI() {
 const rate = Number(appState.liveRate);
 appState.liveRate = Number.isFinite(rate) && rate >= 100 && rate <= 50000
  ? Number(rate.toFixed(2))
  : FX_BASE_RATE;
 appState.fxManualOverride = appState.fxManualOverride === true;
 appState.fxMode = ["simulation", "custom", "auto", "trend"].includes(appState.fxMode)
  ? appState.fxMode
  : appState.fxManualOverride ? "custom" : "simulation";
 const minBand = Number(appState.fxMinBand);
 const maxBand = Number(appState.fxMaxBand);
 if (Number.isFinite(minBand) && minBand >= 100 && minBand < 50000) {
  window.FX_MIN_BAND = minBand;
 }
 if (Number.isFinite(maxBand) && maxBand > Number(window.FX_MIN_BAND) && maxBand <= 50000) {
  window.FX_MAX_BAND = maxBand;
 }
 applyTranslations();
 updateProfileAppDownloadVisibility();
 renderHotels();
 renderHomeSearch();
 renderPromoCarousel();
 updateFxDisplay();
 drawFxChart();
 renderActivityTicker();
 syncUserUI();
 syncOperatingContractUI();
 renderNotificationCenter();
 renderDemoMarket();
 syncAdminVisibility();
 syncBookingCycleUI();
 if (isAdminLoggedIn) {
  renderAdminAll();
 }
 if (!document.getElementById("accountInfoModal")?.classList.contains("hidden")) {
  renderAccountInfoModalRows();
 }
}

document.addEventListener("DOMContentLoaded", () => {
 observePasswordVisibilityInputs();
 configureAdminPortalExperience();
 const savedTheme = readLocalStorageItem("tb_theme_mode");
 if (savedTheme === "dark") document.body.classList.add("dark");

 const savedLang = readLocalStorageItem("tb_preferred_lang");
 const initialLang = isLanguageSupported(savedLang) ? savedLang : "my";
 const languageSelect = document.getElementById("language");
 if (languageSelect) languageSelect.value = initialLang;
 setLanguageDirection(initialLang);
 initializePhoneCountrySelectors();
 initializeRememberedLoginPhone();

 refreshFxSeriesCache();
 bindFxChartScrubEvents();
 updateHeroBanner();
 syncAllUI();
 restoreLastPage();

 setInterval(pushFxTick, 2000);
 setInterval(() => {
  window.TB_FINANCE_TERMINAL?.tick();
  renderDemoMarket();
  updateProfileRewardUI(getActiveUser());
  settleExpiredDemoBets();
 }, 1000);
 setInterval(updateHeroBanner, 7000);
 dropHoldCountdownTimer = setInterval(updateDropHoldBanner, 1000);
 window.addEventListener("resize", () => {
  drawFxChart();
  applyPromoTransform(false, 0);
 });
});
;
// Keep User & Admin session across page refresh / reload without touching earlier code
document.addEventListener("DOMContentLoaded", () => {
  appState.users = removePlaintextPasswordsFromUsers(Array.isArray(appState.users) ? appState.users : []);
  const savedSessionId = readLocalStorageItem(STORAGE_KEYS.session);
  const auth = window.TB_FIREBASE_AUTH;
  if (auth) {
    auth.onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser && (phoneLoginInProgress || adminAuthFlowActive)) return;
      try {
        if (window.TB_FIREBASE_AUTH_PERSISTENCE_READY) {
          await window.TB_FIREBASE_AUTH_PERSISTENCE_READY;
        }
        if (window.TB_PLATFORM_STATE_READY) await window.TB_PLATFORM_STATE_READY;
        if (firebaseUser && firebaseRegistrationInProgress) return;
        if (firebaseUser) {
          const tokenResult = await firebaseUser.getIdTokenResult(isAdminPortalHostname());
          const staffClaim = tokenResult.claims.staff === true;
          staffAuthUid = staffClaim ? firebaseUser.uid : "";
          if (staffClaim) {
            await setFirebaseUserSession(firebaseUser, false);
            pendingAdminAuthUser = null;
            adminAuthFlowActive = false;
            focusAdminUsersTable();
            syncAllUI();
            return;
          }
          if (isAdminPortalHostname()) {
            showAdminSecondFactor(firebaseUser);
            return;
          }
          const requiresPhoneProfile = String(firebaseUser.email || "")
            .trim()
            .toLowerCase()
            .endsWith(PHONE_LOGIN_EMAIL_DOMAIN);
          await setFirebaseUserSession(
            firebaseUser,
            false,
            requiresPhoneProfile,
            requiresPhoneProfile ? getPhoneFromLoginEmail(firebaseUser.email) : ""
          );
          return;
        }
        const staleUserId = currentSessionUserId || savedSessionId;
        stopAccountLocationTracking();
        const staleUser = appState.users.find((user) => user.id === staleUserId);
        if (staleUser) {
          staleUser.online = false;
          staleUser.lastOfflineAt = Date.now();
          saveState();
        }
        currentSessionUserId = null;
        pendingAdminAuthUser = null;
        adminAuthFlowActive = false;
        isAdminLoggedIn = false;
        staffAuthUid = "";
        startAutoFxPolling();
        syncAdminVisibility();
        window.TB_DISCONNECT_SCOPED_USER?.();
        removeLocalStorageItem(STORAGE_KEYS.session);
        syncAllUI();
      } catch (error) {
        if (handleAdminPermissionDenied(error)) {
          syncAllUI();
          return;
        }
        console.error("Firebase authentication session could not be restored:", error);
        if (error?.code === "auth/phone-profile-mismatch" && auth.currentUser?.uid === firebaseUser?.uid) {
          try {
            await auth.signOut();
          } catch (signOutError) {
            console.error("Could not end an unlinked phone session:", signOutError?.code || "unknown");
          }
        }
        window.TB_DISCONNECT_SCOPED_USER?.();
        if (error?.code === "auth/phone-profile-mismatch" || error?.code === "auth/user-banned") {
          currentSessionUserId = null;
          isAdminLoggedIn = false;
          staffAuthUid = "";
          removeLocalStorageItem(STORAGE_KEYS.session);
          showCenterRoundedAlert(error?.code === "auth/phone-profile-mismatch"
            ? SIGNIN_ERROR_MESSAGE
            : getFirebaseAuthErrorMessage(error));
        } else {
          const cachedUser = appState.users.find((user) =>
            user.firebaseUid === firebaseUser?.uid || user.id === savedSessionId
          );
          currentSessionUserId = cachedUser?.id || savedSessionId || null;
          isAdminLoggedIn = false;
          window.TB_FIREBASE_SYNC_STATUS = "error";
        }
        syncAllUI();
      }
    });

    window.addEventListener("load", () => { void checkForPlatformUpdate(); }, { once: true });
    window.addEventListener("focus", () => { void checkForPlatformUpdate(); });
    document.addEventListener("visibilitychange", () => {
     if (!document.hidden) void checkForPlatformUpdate();
    });
  } else {
    currentSessionUserId = null;
    isAdminLoggedIn = false;
    staffAuthUid = "";
    window.TB_DISCONNECT_SCOPED_USER?.();
    removeLocalStorageItem(STORAGE_KEYS.session);
  }
  if (typeof syncAllUI === "function") {
    syncAllUI();
  }
  if (isAdminPortalHostname() && !isAdminLoggedIn) {
    showPage("adminPage");
    syncAdminVisibility();
    if (!auth?.currentUser && !adminAuthFlowActive) openAuth("login");
  }
});
