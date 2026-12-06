(function () {
 "use strict";

 const ASSETS = {
  BTC: { name: "Bitcoin", symbol: "BTC", initial: 68000, decimals: 2, step: 0.001, amount: 0.001, lotSize: 1, unitKey: "finance_unit_btc", spreadBps: 2 },
  GOLD: { name: "Gold", symbol: "GOLD", initial: 2650, decimals: 2, step: 0.01, amount: 0.01, lotSize: 100, unitKey: "finance_unit_oz", spreadBps: 3 },
  USD: { name: "US Dollar / Myanmar Kyat", symbol: "USD/MMK", initial: 4500, decimals: 2, step: 1, amount: 1, lotSize: 1, unitKey: "finance_unit_usd", spreadBps: 0 },
  EURUSD: { name: "Euro / US Dollar", symbol: "EUR/USD", initial: 1.085, decimals: 5, step: 1, amount: 100, lotSize: 100000, unitKey: "finance_unit_eur", spreadBps: 2 },
  USDJPY: { name: "US Dollar / Japanese Yen", symbol: "USD/JPY", initial: 149.5, decimals: 3, step: 1, amount: 100, lotSize: 100000, unitKey: "finance_unit_usd", spreadBps: 3 },
  GBPUSD: { name: "British Pound / US Dollar", symbol: "GBP/USD", initial: 1.275, decimals: 5, step: 1, amount: 100, lotSize: 100000, unitKey: "finance_unit_gbp", spreadBps: 2 }
 };
 const TIMEFRAMES = { "1m": 60000, "5m": 300000, "15m": 900000, "1H": 3600000, "1D": 86400000 };
 const RANGE_COUNTS = { "1H": 60, "1D": 90, "1W": 120, "1M": 160, "3M": 190, "1Y": 220, MAX: 240 };
  const VOLATILITY_SCALE = { low: 0.6, medium: 1, high: 1.55 };
  const ASSET_PROFILES = {
   BTC: { tickVolatility: 0.000024, candleVolatility: 0.00032 },
   GOLD: { tickVolatility: 0.000008, candleVolatility: 0.00012 },
   USD: { tickVolatility: 0.0000012, candleVolatility: 0.00002 },
   EURUSD: { tickVolatility: 0.0000012, candleVolatility: 0.000018 },
   USDJPY: { tickVolatility: 0.0000018, candleVolatility: 0.000025 },
   GBPUSD: { tickVolatility: 0.0000018, candleVolatility: 0.000026 }
  };
  const MINUTE_HISTORY = 2880;
  const DAILY_HISTORY = 240;
 const finance = {
  asset: "BTC",
  timeframe: "1m",
  range: "1H",
  scale: "auto",
  zoom: 1,
  offset: 0,
  side: "buy",
  mode: "quantity",
  tool: "crosshair",
  oneClick: false,
  indicator: false,
  magnet: false,
  stay: false,
  drawingsLocked: false,
  drawingsVisible: true,
  hoverIndex: null,
  drag: null,
  pendingDrawing: null,
  ruler: null,
  drawings: [],
  prices: {},
  configVersions: {},
  candles: {},
  waves: {},
  initialized: false,
  lastTickAt: 0
 };

 function tr(key) {
  return typeof t === "function" ? t(key) : key;
 }

 function financeConfig() {
  if (!appState.financeControl || typeof appState.financeControl !== "object") appState.financeControl = {};
  return appState.financeControl;
 }

 function configFor(asset) {
  const all = financeConfig();
  const def = ASSETS[asset];
  if (!def) return null;
  const old = all[asset] && typeof all[asset] === "object" ? all[asset] : {};
  const next = Object.assign(old, {
   currentPrice: Number(old.currentPrice) > 0 ? Number(old.currentPrice) : def.initial,
   targetPrice: Number(old.targetPrice) > 0 ? Number(old.targetPrice) : null,
   trend: ["natural", "up", "down"].includes(old.trend) ? old.trend : "natural",
   volatility: ["low", "medium", "high"].includes(old.volatility) ? old.volatility : "medium",
   roundStartPrice: Number(old.roundStartPrice) > 0 ? Number(old.roundStartPrice) : null,
   roundTargetPrice: Number(old.roundTargetPrice) > 0 ? Number(old.roundTargetPrice) : null,
   roundStartedAt: Math.max(0, Number(old.roundStartedAt) || 0),
   roundEndsAt: Math.max(0, Number(old.roundEndsAt) || 0),
   updatedAt: Math.max(0, Number(old.updatedAt) || 0)
  });
  all[asset] = next;
  return next;
 }

 function getPrice(asset = finance.asset) {
  const def = ASSETS[asset] || ASSETS.BTC;
  if (asset === "USD") {
   const rate = Number(appState.liveRate);
   return Number.isFinite(rate) && rate >= 100 && rate <= 50000 ? rate : def.initial;
  }
  const config = configFor(asset) || {};
  if (!Number.isFinite(finance.prices[asset])) finance.prices[asset] = Number(config.currentPrice) || def.initial;
  return finance.prices[asset];
 }

 function getPriceAt(asset, timestamp = Date.now()) {
  if (!ASSETS[asset]) return 0;
  const candles = getSeries(asset, "1m");
  const targetTime = Number(timestamp) || Date.now();
  let selected = candles[0];
  for (const candle of candles) {
   if (candle.t > targetTime) break;
   selected = candle;
  }
  if (targetTime >= candles[candles.length - 1].t) return getPrice(asset);
  return Number(selected?.c) || getPrice(asset);
 }

 function formatPrice(asset, value) {
  const def = ASSETS[asset] || ASSETS.BTC;
  const number = Number(value) || 0;
  const formatted = number.toLocaleString("en-US", {
   minimumFractionDigits: def.decimals,
   maximumFractionDigits: def.decimals
  });
  if (asset === "BTC" || asset === "GOLD") return `$${formatted}`;
  return asset === "USD" ? `${formatted} MMK` : formatted;
 }

 function formatPoints(value) {
  return Math.max(0, Number(value) || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
 }

 function getSeries(asset, timeframe = finance.timeframe) {
  const def = ASSETS[asset] || ASSETS.BTC;
  const isDaily = timeframe === "1D";
  const seriesKey = `${asset}:${isDaily ? "1D" : "1m"}`;
  let minuteSeries = finance.candles[seriesKey];
  if (!minuteSeries) {
   const current = getPrice(asset);
   const profile = ASSET_PROFILES[asset] || ASSET_PROFILES.BTC;
   const seed = (Object.keys(ASSETS).indexOf(asset) + 1) * 104729 + (isDaily ? 7919 : 0);
   let randomState = seed;
   const random = () => {
    randomState = (randomState * 48271) % 2147483647;
    return randomState / 2147483647;
   };
   const now = Date.now();
   const interval = isDaily ? TIMEFRAMES["1D"] : TIMEFRAMES["1m"];
   const historyLength = isDaily ? DAILY_HISTORY : MINUTE_HISTORY;
   const bucket = Math.floor(now / interval) * interval;
   minuteSeries = [];
   let prior = current * 0.994;
   for (let index = 0; index < historyLength - 1; index++) {
    const open = prior;
    const wave = Math.sin((index + seed % 97) / 170) * 0.34
     + Math.sin((index + seed % 31) / 23) * 0.18;
    const noise = (random() - 0.5) * 1.7;
    const change = Math.max(-2.5, Math.min(2.5, wave + noise))
     * profile.candleVolatility * (isDaily ? 32 : 1);
    const close = Math.max(def.initial * 0.1, open * (1 + change));
    const wick = Math.max(
     open * profile.candleVolatility * (0.18 + random() * 0.3),
     Math.abs(close - open) * (0.25 + random() * 0.35)
    );
    minuteSeries.push({
     t: bucket - (historyLength - 1 - index) * interval,
     o: open,
     h: Math.max(open, close) + wick,
     l: Math.max(def.initial * 0.01, Math.min(open, close) - wick),
     c: close
    });
    prior = close;
   }
   const anchor = current / Math.max(prior, 0.000001);
   minuteSeries.forEach((candle) => {
    candle.o *= anchor;
    candle.h *= anchor;
    candle.l *= anchor;
    candle.c *= anchor;
   });
   minuteSeries.push({ t: bucket, o: current, h: current, l: current, c: current });
   finance.candles[seriesKey] = minuteSeries;
  }
  if (isDaily) return minuteSeries;
  if (timeframe === "1m" || !TIMEFRAMES[timeframe]) return minuteSeries;

  const interval = TIMEFRAMES[timeframe];
  const aggregated = [];
  minuteSeries.forEach((candle) => {
   const bucket = Math.floor(candle.t / interval) * interval;
   let current = aggregated[aggregated.length - 1];
   if (!current || current.t !== bucket) {
    current = { t: bucket, o: candle.o, h: candle.h, l: candle.l, c: candle.c };
    aggregated.push(current);
   } else {
    current.h = Math.max(current.h, candle.h);
    current.l = Math.min(current.l, candle.l);
    current.c = candle.c;
   }
  });
  return aggregated;
 }

 function updateCandles(asset, price, timestamp) {
  const updateSeries = (list, interval, historyLength) => {
   const bucket = Math.floor(timestamp / interval) * interval;
   let last = list[list.length - 1];
   if (!last) {
    last = { t: bucket, o: price, h: price, l: price, c: price };
    list.push(last);
   } else {
    while (last.t < bucket - interval) {
     const nextTime = last.t + interval;
     const priorClose = last.c;
     last = { t: nextTime, o: priorClose, h: priorClose, l: priorClose, c: priorClose };
     list.push(last);
    }
    if (last.t !== bucket) {
     last = { t: bucket, o: last.c, h: Math.max(last.c, price), l: Math.min(last.c, price), c: price };
     list.push(last);
    } else {
     last.h = Math.max(last.h, price);
     last.l = Math.min(last.l, price);
     last.c = price;
    }
   }
   if (list.length > historyLength) list.splice(0, list.length - historyLength);
  };
  updateSeries(getSeries(asset, "1m"), TIMEFRAMES["1m"], MINUTE_HISTORY * 2);
  updateSeries(getSeries(asset, "1D"), TIMEFRAMES["1D"], DAILY_HISTORY);
 }

 function syncRemoteControl(asset, config) {
  const applied = finance.configVersions[asset] || 0;
  if (config.updatedAt > applied) {
   finance.prices[asset] = config.currentPrice;
   finance.configVersions[asset] = config.updatedAt;
   updateCandles(asset, config.currentPrice, Date.now());
  }
 }

 function priceSpread(asset, price = getPrice(asset)) {
  return price * (ASSETS[asset].spreadBps / 10000);
 }

 function quote(asset, side) {
  const price = getPrice(asset);
  const half = priceSpread(asset, price) / 2;
  return side === "sell" ? price - half : price + half;
 }

 function visibleCandles() {
  const list = getSeries(finance.asset, finance.timeframe);
  const end = Math.max(1, list.length - finance.offset);
  const count = Math.max(12, Math.min(list.length, Math.floor((RANGE_COUNTS[finance.range] || 60) / finance.zoom)));
  const start = Math.max(0, end - count);
  return { list, data: list.slice(start, end), start, end };
 }

 function canvasPoint(event, rect, data, bounds) {
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const width = Math.max(1, bounds.right - bounds.left);
  const relative = Math.max(0, Math.min(1, (x - bounds.left) / width));
  const index = Math.max(0, Math.min(data.length - 1, Math.round(relative * (data.length - 1))));
  const candle = data[index];
  const price = priceAtY(y, bounds);
  return finance.magnet && candle
   ? { index, ts: candle.t, price: nearestCandleValue(candle, price), x, y }
   : { index, ts: candle?.t || Date.now(), price, x, y };
 }

 function nearestCandleValue(candle, price) {
  return [candle.o, candle.h, candle.l, candle.c].reduce((best, value) =>
   Math.abs(value - price) < Math.abs(best - price) ? value : best
  , candle.c);
 }

 function currentBounds() {
  const canvas = document.getElementById("fxLiveCanvas");
  if (!canvas) return null;
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const width = rect.width;
  const height = rect.height;
  return {
   rect,
   width,
   height,
   left: 12,
   right: Math.max(20, width - 72),
   top: 16,
   bottom: Math.max(30, height - 23),
   dpr
  };
 }

 function valueToMetric(price, base) {
  if (finance.scale === "log") return Math.log(Math.max(0.000001, price));
  if (finance.scale === "percent") return ((price - base) / base) * 100;
  return price;
 }

 function metricToPrice(metric, base) {
  if (finance.scale === "log") return Math.exp(metric);
  if (finance.scale === "percent") return base * (1 + metric / 100);
  return metric;
 }

 function priceAtY(y, bounds) {
  const { data } = visibleCandles();
  if (!data.length) return getPrice();
  const base = Number(data[0].o) || getPrice();
  const metrics = data.flatMap((candle) => [candle.h, candle.l].map((value) => valueToMetric(value, base)));
  let min = Math.min(...metrics);
  let max = Math.max(...metrics);
  const pad = (max - min) * 0.1 || Math.max(0.0001, Math.abs(max) * 0.001);
  min -= pad;
  max += pad;
  const ratio = Math.max(0, Math.min(1, (y - bounds.top) / Math.max(1, bounds.bottom - bounds.top)));
  return metricToPrice(max - ratio * (max - min), base);
 }

 function xForTimestamp(timestamp, data, bounds) {
  if (!data.length) return bounds.left;
  let nearest = 0;
  for (let index = 1; index < data.length; index++) {
   if (Math.abs(data[index].t - timestamp) < Math.abs(data[nearest].t - timestamp)) nearest = index;
  }
  return bounds.left + (data.length <= 1 ? 0 : (nearest / (data.length - 1)) * (bounds.right - bounds.left));
 }

 function yForPrice(price, data, bounds) {
  const base = Number(data[0]?.o) || getPrice();
  const values = data.flatMap((candle) => [candle.h, candle.l].map((value) => valueToMetric(value, base)));
  let min = Math.min(...values);
  let max = Math.max(...values);
  const pad = (max - min) * 0.1 || Math.max(0.0001, Math.abs(max) * 0.001);
  min -= pad;
  max += pad;
  const metric = valueToMetric(price, base);
  return bounds.top + ((max - metric) / (max - min)) * (bounds.bottom - bounds.top);
 }

 function drawLine(ctx, from, to, bounds, data, color, dash) {
  if (!from || !to) return;
  ctx.beginPath();
  ctx.moveTo(xForTimestamp(from.ts, data, bounds), yForPrice(from.price, data, bounds));
  ctx.lineTo(xForTimestamp(to.ts, data, bounds), yForPrice(to.price, data, bounds));
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.2;
  ctx.setLineDash(dash || []);
  ctx.stroke();
  ctx.setLineDash([]);
 }

 function drawFinanceChart() {
  const page = document.getElementById("financeTrendPage");
  const canvas = document.getElementById("fxLiveCanvas");
  if (!canvas || (page && !page.classList.contains("active"))) return;
  const bounds = currentBounds();
  if (!bounds || bounds.width <= 0 || bounds.height <= 0) return;
  const { width, height, dpr, left, right, top, bottom } = bounds;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.save();
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#0b111e";
  ctx.fillRect(0, 0, width, height);
  const { data } = visibleCandles();
  if (!data.length) { ctx.restore(); return; }
  const base = Number(data[0].o) || getPrice();
  const metrics = data.flatMap((candle) => [candle.h, candle.l].map((value) => valueToMetric(value, base)));
  let min = Math.min(...metrics);
  let max = Math.max(...metrics);
  const padding = (max - min) * 0.1 || Math.max(0.0001, Math.abs(max) * 0.001);
  min -= padding;
  max += padding;
  const plotH = Math.max(1, bottom - top);
  const plotW = Math.max(1, right - left);
  const toY = (value) => top + ((max - valueToMetric(value, base)) / (max - min)) * plotH;
  const toX = (index) => left + (data.length <= 1 ? 0 : (index / (data.length - 1)) * plotW);

  ctx.strokeStyle = "rgba(120, 139, 165, 0.16)";
  ctx.lineWidth = 1;
  ctx.font = "10px Arial, sans-serif";
  ctx.textAlign = "right";
  for (let line = 0; line <= 5; line++) {
   const y = top + (plotH * line) / 5;
   ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
   const metric = max - ((max - min) * line) / 5;
   if (finance.scale === "percent") {
    ctx.fillStyle = "#8b98a9";
    ctx.fillText(`${metric.toFixed(2)}%`, width - 4, y - 2);
   } else {
    ctx.fillStyle = "#8b98a9";
    ctx.fillText(formatPrice(finance.asset, metricToPrice(metric, base)), width - 4, y - 2);
   }
  }
  for (let line = 0; line <= 6; line++) {
   const x = left + (plotW * line) / 6;
   ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, bottom); ctx.stroke();
   const candle = data[Math.min(data.length - 1, Math.round((line / 6) * (data.length - 1)))];
   if (candle) {
    ctx.fillStyle = "#8b98a9";
    ctx.textAlign = "center";
    ctx.fillText(new Date(candle.t).toLocaleTimeString([], finance.timeframe === "1D" ? { month: "short", day: "numeric" } : { hour: "2-digit", minute: "2-digit" }), x, height - 5);
   }
  }

  const candleWidth = Math.max(2, Math.min(12, (plotW / Math.max(1, data.length)) * 0.62));
  data.forEach((candle, index) => {
   const x = toX(index);
   const yOpen = toY(candle.o);
   const yClose = toY(candle.c);
   const yHigh = toY(candle.h);
   const yLow = toY(candle.l);
   const rising = candle.c >= candle.o;
   const color = rising ? "#089981" : "#f23645";
   ctx.strokeStyle = color;
   ctx.fillStyle = color;
   ctx.lineWidth = 1;
   ctx.beginPath(); ctx.moveTo(x, yHigh); ctx.lineTo(x, yLow); ctx.stroke();
   const bodyTop = Math.min(yOpen, yClose);
   const bodyHeight = Math.max(1, Math.abs(yClose - yOpen));
   ctx.fillRect(x - candleWidth / 2, bodyTop, candleWidth, bodyHeight);
  });

  if (finance.indicator && data.length > 8) {
   ctx.beginPath();
   data.forEach((candle, index) => {
    const from = Math.max(0, index - 8);
    const mean = data.slice(from, index + 1).reduce((sum, item) => sum + item.c, 0) / (index - from + 1);
    const x = toX(index), y = toY(mean);
    if (!index) ctx.moveTo(x, y); else ctx.lineTo(x, y);
   });
   ctx.strokeStyle = "#f3b335"; ctx.lineWidth = 1.3; ctx.stroke();
  }

  if (finance.drawingsVisible) drawDrawings(ctx, data, bounds);
  const currentPrice = getPrice();
  const currentY = toY(currentPrice);
  ctx.save();
  ctx.setLineDash([3, 4]);
  ctx.strokeStyle = "#7b93b5";
  ctx.beginPath(); ctx.moveTo(left, currentY); ctx.lineTo(right, currentY); ctx.stroke();
  ctx.restore();
  ctx.fillStyle = "#365b95";
  ctx.fillRect(right + 3, currentY - 9, Math.max(45, width - right - 4), 18);
  ctx.fillStyle = "#fff";
  ctx.textAlign = "left";
  ctx.font = "bold 9px Arial, sans-serif";
  ctx.fillText(formatPrice(finance.asset, currentPrice), right + 6, currentY + 3);

  if (finance.hoverIndex !== null && data[finance.hoverIndex]) {
   const candle = data[finance.hoverIndex];
   const crossX = toX(finance.hoverIndex);
   const crossY = finance.drag?.pointerY ?? currentY;
   ctx.save();
   ctx.setLineDash([3, 4]);
   ctx.strokeStyle = "rgba(196, 214, 240, 0.52)";
   ctx.beginPath(); ctx.moveTo(crossX, top); ctx.lineTo(crossX, bottom); ctx.stroke();
   if (crossY >= top && crossY <= bottom) {
    ctx.beginPath(); ctx.moveTo(left, crossY); ctx.lineTo(right, crossY); ctx.stroke();
   }
   ctx.restore();
   setOhlc(candle);
  } else {
   setOhlc(data[data.length - 1]);
  }
  ctx.restore();
 }

 function drawDrawings(ctx, data, bounds) {
  const color = "rgba(92, 161, 255, 0.95)";
  finance.drawings.forEach((drawing) => {
   if (drawing.type === "horizontal") {
    const y = yForPrice(drawing.price, data, bounds);
    ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = color;
    ctx.beginPath(); ctx.moveTo(bounds.left, y); ctx.lineTo(bounds.right, y); ctx.stroke(); ctx.restore();
   } else if (drawing.type === "trendline") {
    drawLine(ctx, drawing.from, drawing.to, bounds, data, color);
   } else if (drawing.type === "fib") {
    [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1].forEach((ratio) => {
     const price = drawing.from.price + (drawing.to.price - drawing.from.price) * ratio;
     const y = yForPrice(price, data, bounds);
     ctx.save(); ctx.strokeStyle = color; ctx.setLineDash([3, 4]);
     ctx.beginPath(); ctx.moveTo(xForTimestamp(drawing.from.ts, data, bounds), y); ctx.lineTo(xForTimestamp(drawing.to.ts, data, bounds), y); ctx.stroke();
     ctx.fillStyle = "#a9c8f5"; ctx.font = "9px Arial"; ctx.textAlign = "left"; ctx.fillText(`${Math.round(ratio * 100)}%`, xForTimestamp(drawing.to.ts, data, bounds) + 3, y - 2);
     ctx.restore();
    });
   } else if (drawing.type === "channel") {
    drawLine(ctx, drawing.from, drawing.to, bounds, data, color);
    const offsetTo = { ts: drawing.to.ts, price: drawing.to.price + drawing.offset };
    const offsetFrom = { ts: drawing.from.ts, price: drawing.from.price + drawing.offset };
    drawLine(ctx, offsetFrom, offsetTo, bounds, data, color);
   } else if (drawing.type === "brush") {
    ctx.beginPath();
    drawing.points.forEach((point, index) => {
     const x = xForTimestamp(point.ts, data, bounds), y = yForPrice(point.price, data, bounds);
     if (!index) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke();
   } else if (drawing.type === "text") {
    ctx.fillStyle = "#a9c8f5"; ctx.font = "12px Arial";
    ctx.fillText(drawing.text, xForTimestamp(drawing.point.ts, data, bounds), yForPrice(drawing.point.price, data, bounds));
   }
  });
  if (finance.pendingDrawing?.type === "brush") {
   const points = finance.pendingDrawing.points;
   ctx.beginPath();
   points.forEach((point, index) => {
    const x = xForTimestamp(point.ts, data, bounds), y = yForPrice(point.price, data, bounds);
    if (!index) ctx.moveTo(x, y); else ctx.lineTo(x, y);
   });
   ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke();
  }
  if (finance.ruler) {
   const { from, to } = finance.ruler;
   drawLine(ctx, from, to, bounds, data, "#f3b335", [3, 4]);
   const delta = to.price - from.price;
   const pct = from.price ? (delta / from.price) * 100 : 0;
   const readout = document.getElementById("fxScrubReadout");
   if (readout) readout.textContent = `Δ ${formatPrice(finance.asset, delta)} · ${pct >= 0 ? "+" : ""}${pct.toFixed(2)}%`;
  }
 }

 function setOhlc(candle) {
  if (!candle) return;
  [["financeO", candle.o], ["financeH", candle.h], ["financeL", candle.l], ["financeC", candle.c]].forEach(([id, value]) => {
   const element = document.getElementById(id);
   if (element) element.textContent = formatPrice(finance.asset, value);
  });
 }

 function getChangePercent() {
  const { data } = visibleCandles();
  const first = Number(data[0]?.o) || getPrice();
  return first ? ((getPrice() - first) / first) * 100 : 0;
 }

 function updateHeader() {
  const def = ASSETS[finance.asset];
  const current = getPrice();
  const change = getChangePercent();
  const currentDisplay = document.getElementById("fxCurrentRateDisplay");
  const changeDisplay = document.getElementById("fxChangeBadge");
  const chartTitle = document.getElementById("fxChartTitle");
  const icon = document.getElementById("financeAssetIcon");
  updateUsdMmkReadout();
  const feedStatus = document.getElementById("financeFeedStatusText");
  const formula = document.getElementById("fxFormulaReadout");
  const assetIcons = { BTC: "₿", GOLD: "Au", USD: "$/K", EURUSD: "€/$", USDJPY: "$/¥", GBPUSD: "£/$" };
  if (currentDisplay) currentDisplay.textContent = formatPrice(finance.asset, current);
  if (icon) icon.textContent = assetIcons[finance.asset] || def.symbol.slice(0, 2);
  if (changeDisplay) {
   changeDisplay.textContent = `${change >= 0 ? "+" : ""}${change.toFixed(2)}%`;
   changeDisplay.className = `finance-change ${change >= 0 ? "is-up" : "is-down"}`;
  }

  if (chartTitle) chartTitle.textContent = `${def.symbol} · ${def.name}`;
  if (feedStatus) {
   feedStatus.textContent = finance.asset === "USD"
    ? appState.fxMode === "auto" ? "USD/MMK REFERENCE RATE" : "USD/MMK PRACTICE RATE"
    : tr("finance_sim_feed");
  }
  if (formula) {
   formula.textContent = finance.asset === "USD"
    ? appState.fxMode === "auto"
     ? "Public USD/MMK reference rate · point orders have no cash value."
     : "Practice-market rate · points have no cash value."
    : tr("finance_market_notice");
  }
  document.querySelectorAll("[data-timeframe]").forEach((button) => {
   button.classList.toggle("active", button.dataset.timeframe === finance.timeframe);
  });
  document.querySelectorAll("[data-range]").forEach((button) => {
   button.classList.toggle("active", button.dataset.range === finance.range);
  });
  document.querySelectorAll("[data-scale]").forEach((button) => {
   button.classList.toggle("active", button.dataset.scale === finance.scale);
  });
  const clock = document.getElementById("financeClock");
  if (clock) clock.textContent = new Date().toLocaleTimeString();
 }

 function updateUsdMmkReadout() {
  const display = document.getElementById("financeUsdMmkRate");
  if (!display) return;
  const mode = appState.fxMode === "auto" ? "reference" : "platform";
  display.textContent = `USD/MMK ${formatPrice("USD", getPrice("USD"))} · ${mode}`;
 }

 function quantityForOrder() {
  const amount = Number(document.getElementById("financeAmount")?.value);
  if (!Number.isFinite(amount) || amount <= 0) return 0;
  return finance.mode === "lots" ? amount * ASSETS[finance.asset].lotSize : amount;
 }

 function marginForOrder(asset, quantity, price) {
  if (asset === "USDJPY") return quantity;
  return quantity * price;
 }

 function getCurrentUser() {
  return typeof getActiveUser === "function" ? getActiveUser() : null;
 }

 function renderOrderPanel() {
  const asset = finance.asset;
  const buy = quote(asset, "buy");
  const sell = quote(asset, "sell");
  const spread = priceSpread(asset);
  const buyEl = document.getElementById("financeBuyPrice");
  const sellEl = document.getElementById("financeSellPrice");
  const spreadEl = document.getElementById("financeSpread");
  const placePrice = document.getElementById("financePlaceOrderPrice");
  if (buyEl) buyEl.textContent = formatPrice(asset, buy);
  if (sellEl) sellEl.textContent = formatPrice(asset, sell);
  if (spreadEl) spreadEl.textContent = `${tr("finance_spread")} ${formatPrice(asset, spread)}`;
  const quoteEl = document.getElementById("financeBuyQuote");
  const sideQuoteEl = document.getElementById("financeSellQuote");
  quoteEl?.classList.toggle("active", finance.side === "buy");
  sideQuoteEl?.classList.toggle("active", finance.side === "sell");
  const orderButton = document.getElementById("financePlaceOrder");
  if (orderButton) orderButton.classList.toggle("is-sell", finance.side === "sell");
  if (placePrice) placePrice.textContent = formatPrice(asset, quote(asset, finance.side));
  const selectedSide = document.getElementById("financeSelectedSide");
  if (selectedSide) selectedSide.textContent = finance.side === "buy" ? tr("finance_buy_selected") : tr("finance_sell_selected");
  const unit = document.getElementById("financeAmountUnit");
  const amountLabel = document.getElementById("financeAmountLabel");
  const input = document.getElementById("financeAmount");
  if (unit) unit.textContent = finance.mode === "lots" ? tr("finance_lots") : tr(ASSETS[asset].unitKey);
  if (amountLabel) amountLabel.textContent = tr(finance.mode === "lots" ? "finance_lots" : "finance_amount");
  if (input) {
   input.step = finance.mode === "lots" ? "0.001" : String(ASSETS[asset].step);
   input.min = input.step;
  }
  const user = getCurrentUser();
  const points = Math.max(0, Number(user?.demoMarketPoints ?? 1000));
  const available = document.getElementById("financeAvailablePoints");
  const balance = document.getElementById("demoMarketPoints");
  if (available) available.textContent = formatPoints(points);
  if (balance) balance.textContent = `${tr("finance_points_label")} ${user ? formatPoints(points) : "—"}`;
  const quantity = quantityForOrder();
  const margin = marginForOrder(asset, quantity, quote(asset, finance.side));
  const marginMessage = document.getElementById("financeMarginMessage");
  if (marginMessage) {
   if (!user) {
    marginMessage.textContent = tr("finance_signin");
    marginMessage.className = "finance-margin-message";
   } else if (!quantity) {
    marginMessage.textContent = tr("finance_enter_amount");
    marginMessage.className = "finance-margin-message is-error";
   } else if (margin > points) {
    marginMessage.textContent = `${tr("finance_margin_required")} ${formatPoints(margin)} · ${tr("finance_insufficient_points")}`;
    marginMessage.className = "finance-margin-message is-error";
   } else {
    marginMessage.textContent = `${tr("finance_margin_required")} ${formatPoints(margin)} · ${tr("finance_available")} ${formatPoints(points)}`;
    marginMessage.className = "finance-margin-message is-ok";
   }
  }
 }

 function createOrder() {
  const user = getCurrentUser();
  if (!user) {
   if (typeof requireAuthenticatedUser === "function") requireAuthenticatedUser();
   return;
  }
  const asset = finance.asset;
  const side = finance.side;
  const quantity = quantityForOrder();
  if (!quantity || !Number.isFinite(quantity)) {
   setHint(tr("finance_enter_amount"), true);
   return;
  }
  const entryQuote = quote(asset, side);
  const margin = marginForOrder(asset, quantity, entryQuote);
  const available = Math.max(0, Number(user.demoMarketPoints ?? 1000));
  if (margin > available) {
   setHint(tr("finance_insufficient_points"), true);
   return;
  }
  const triggerEnabled = Boolean(document.getElementById("financeTriggerEnabled")?.checked);
  const triggerPrice = Number(document.getElementById("financeTriggerPrice")?.value);
  if (triggerEnabled && (!Number.isFinite(triggerPrice) || triggerPrice <= 0)) {
   setHint(tr("finance_trigger_required"), true);
   return;
  }
  const tpSlEnabled = Boolean(document.getElementById("financeTpSlEnabled")?.checked);
  const takeProfit = tpSlEnabled ? Number(document.getElementById("financeTakeProfit")?.value) : null;
  const stopLoss = tpSlEnabled ? Number(document.getElementById("financeStopLoss")?.value) : null;
  if (tpSlEnabled && (!Number.isFinite(takeProfit) || takeProfit <= 0 || !Number.isFinite(stopLoss) || stopLoss <= 0
   || (side === "buy" && (takeProfit <= entryQuote || stopLoss >= entryQuote))
   || (side === "sell" && (takeProfit >= entryQuote || stopLoss <= entryQuote)))) {
   setHint(tr("finance_tpsl_required"), true);
   return;
  }
  user.demoFinanceOrders = Array.isArray(user.demoFinanceOrders) ? user.demoFinanceOrders : [];
  const order = {
   id: `SIM-${user.id}-${Date.now()}`,
   asset,
   side,
   quantity,
   orderPrice: entryQuote,
   margin,
   status: triggerEnabled ? "pending" : "open",
   triggerPrice: triggerEnabled ? triggerPrice : null,
   takeProfit: tpSlEnabled ? takeProfit : null,
   stopLoss: tpSlEnabled ? stopLoss : null,
   placedAt: Date.now(),
   openedAt: triggerEnabled ? null : Date.now(),
   entryPrice: triggerEnabled ? null : entryQuote
  };
  user.demoFinanceOrders.unshift(order);
  if (!triggerEnabled) {
   user.demoMarketPoints = available - margin;
   order.marginHeld = true;
  }
  user.demoFinanceOrders = user.demoFinanceOrders.slice(0, 50);
  if (typeof saveState === "function") saveState();
  if (typeof syncAllUI === "function") syncAllUI();
  setHint(triggerEnabled ? tr("finance_order_pending") : tr("finance_order_open"), false);
 }

 function closeOrder(orderId, exitPrice = getPrice(), options = {}) {
  const user = getCurrentUser();
  if (!user || !Array.isArray(user.demoFinanceOrders)) return;
  const order = user.demoFinanceOrders.find((item) => item.id === orderId && item.status === "open");
  if (!order) return;
  const asset = ASSETS[order.asset] ? order.asset : finance.asset;
  const rawPnl = (order.side === "buy" ? exitPrice - order.entryPrice : order.entryPrice - exitPrice) * order.quantity;
  const pnl = Number((asset === "USDJPY" ? rawPnl / Math.max(exitPrice, 0.0001) : rawPnl).toFixed(2));
  const held = Number(order.margin) || 0;
  user.demoMarketPoints = Math.max(0, Number(user.demoMarketPoints || 0) + held + pnl);
  order.status = "closed";
  order.exitPrice = exitPrice;
  order.pnl = pnl;
  order.closedAt = Date.now();
  order.marginHeld = false;
  if (!options.silent) {
   if (typeof saveState === "function") saveState();
   if (typeof syncAllUI === "function") syncAllUI();
   setHint(`${tr("finance_order_closed")} ${pnl >= 0 ? "+" : ""}${formatPoints(pnl)}`, false);
  }
 }
 window.closeFinanceOrder = closeOrder;

 function processUserOrders() {
  const user = getCurrentUser();
  if (!user || !Array.isArray(user.demoFinanceOrders)) return false;
  let changed = false;
  user.demoFinanceOrders.forEach((order) => {
   if (order.status === "pending") {
    const current = getPrice(order.asset);
    const crossed = order.side === "buy" ? current <= Number(order.triggerPrice) : current >= Number(order.triggerPrice);
    if (crossed) {
     const margin = marginForOrder(order.asset, order.quantity, quote(order.asset, order.side));
     const available = Math.max(0, Number(user.demoMarketPoints ?? 1000));
     if (margin <= available) {
      user.demoMarketPoints = available - margin;
      order.margin = margin;
      order.marginHeld = true;
      order.entryPrice = quote(order.asset, order.side);
      order.openedAt = Date.now();
      order.status = "open";
      setHint(tr("finance_order_filled"), false);
     } else {
      order.status = "rejected";
      order.closedAt = Date.now();
      setHint(tr("finance_insufficient_points"), true);
     }
     changed = true;
    }
   } else if (order.status === "open") {
    const current = getPrice(order.asset);
    const reachedTake = Number(order.takeProfit) > 0 && (order.side === "buy" ? current >= order.takeProfit : current <= order.takeProfit);
    const reachedStop = Number(order.stopLoss) > 0 && (order.side === "buy" ? current <= order.stopLoss : current >= order.stopLoss);
    if (reachedTake || reachedStop) {
     closeOrder(order.id, current, { silent: true });
     changed = true;
    }
   }
  });
  return changed;
 }

 function renderPositions() {
  const box = document.getElementById("demoMarketBetHistory");
  if (!box) return;
  const user = getCurrentUser();
  if (!user) {
   box.innerHTML = `<div class="finance-position-row">${escapeText(tr("finance_signin"))}</div>`;
   return;
  }
  const orders = Array.isArray(user.demoFinanceOrders) ? user.demoFinanceOrders.slice(0, 6) : [];
  if (!orders.length) {
   box.innerHTML = `<div class="finance-position-row">${escapeText(tr("finance_no_positions"))}</div>`;
   return;
  }
  box.innerHTML = orders.map((order) => {
   const def = ASSETS[order.asset] || ASSETS.BTC;
   const price = order.status === "open" ? getPrice(order.asset) : Number(order.exitPrice || order.entryPrice || order.orderPrice);
   const side = order.side === "sell" ? "sell" : "buy";
   const currentPnl = order.status === "open"
    ? (side === "buy" ? price - Number(order.entryPrice) : Number(order.entryPrice) - price) * Number(order.quantity)
    : Number(order.pnl) || 0;
   const status = tr(`finance_status_${order.status}`);
   return `<div class="finance-position-row">
    <div><strong>${escapeText(def.symbol)}</strong><span class="${side === "buy" ? "is-buy" : "is-sell"}">${escapeText(tr(side === "buy" ? "finance_buy" : "finance_sell"))}</span><span>${escapeText(status)}</span><span>${escapeText(formatPrice(order.asset, order.entryPrice || order.orderPrice))}</span><span>${currentPnl >= 0 ? "+" : ""}${escapeText(formatPoints(currentPnl))} pts</span></div>
    ${order.status === "open" ? `<button type="button" onclick="closeFinanceOrder('${escapeText(order.id)}')">${escapeText(tr("finance_close"))}</button>` : ""}
   </div>`;
  }).join("");
 }

 function escapeText(value) {
  if (typeof escapeHtml === "function") return escapeHtml(String(value));
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
 }

 function setHint(message, error) {
  const hint = document.getElementById("demoMarketHint");
  if (hint) {
   hint.textContent = message || "";
   hint.className = `finance-trade-hint${error ? " is-error" : ""}`;
  }
 }

 function updateOrderReadouts() {
  const def = ASSETS[finance.asset];
  const current = getPrice();
  const header = document.getElementById("fxCurrentRateDisplay");
  const change = document.getElementById("fxChangeBadge");
  const title = document.getElementById("fxChartTitle");
  const currentLabel = document.getElementById("todayFxRateValue");
  if (header) header.textContent = formatPrice(finance.asset, current);
  if (change) {
   const percent = getChangePercent();
   change.textContent = `${percent >= 0 ? "+" : ""}${percent.toFixed(2)}%`;
   change.className = `finance-change ${percent >= 0 ? "is-up" : "is-down"}`;
  }
  if (title) title.textContent = `${def.symbol} · ${def.name}`;
  const label = document.getElementById("todayFxRateLabel");
  if (label) label.textContent = def.symbol;
  if (currentLabel) currentLabel.textContent = formatPrice(finance.asset, current);
  renderOrderPanel();
 }

 function renderMarketCards() {
  const box = document.getElementById("demoMarketAssets");
  if (!box) return;
  box.innerHTML = Object.keys(ASSETS).map((asset) => {
   const def = ASSETS[asset];
   const list = getSeries(asset);
   const prior = Number(list[list.length - 2]?.c) || getPrice(asset);
   const price = getPrice(asset);
   const up = price >= prior;
   return `<article class="demo-market-asset-card">
    <strong>${escapeText(def.symbol)}</strong>
    <div class="demo-market-price">${escapeText(formatPrice(asset, price))}</div>
    <div class="demo-market-direction ${up ? "is-up" : "is-down"}">${escapeText(tr(up ? "finance_up" : "finance_down"))}</div>
   </article>`;
  }).join("");
 }

 function render() {
  if (!finance.initialized) return;
  const assetSelect = document.getElementById("financeAssetSelect");
  if (assetSelect && assetSelect.value !== finance.asset) assetSelect.value = finance.asset;
  updateOrderReadouts();
  renderMarketCards();
  renderPositions();
  updateHeader();
  drawFinanceChart();
  const adminAsset = document.getElementById("financeControlAsset")?.value;
  const statusAsset = ASSETS[adminAsset] ? adminAsset : finance.asset;
  const currentLabel = document.getElementById("financeControlCurrent");
  if (currentLabel) currentLabel.textContent = `${ASSETS[statusAsset].symbol}: ${formatPrice(statusAsset, getPrice(statusAsset))}`;
  const rateHint = document.getElementById("financeControlRateHint");
  if (rateHint) {
   rateHint.textContent = statusAsset === "USD"
    ? "Rate is Myanmar kyat per US dollar."
    : "Enter a price in the selected asset's quoted units.";
  }
 }

 function setAsset(asset) {
  if (!ASSETS[asset]) return;
  finance.asset = asset;
  finance.offset = 0;
  finance.hoverIndex = null;
  finance.ruler = null;
  finance.drawings = [];
  finance.pendingDrawing = null;
  const input = document.getElementById("financeAmount");
  if (input) input.value = finance.mode === "lots"
   ? (ASSETS[asset].amount / ASSETS[asset].lotSize).toString()
   : ASSETS[asset].amount.toString();
  const trigger = document.getElementById("financeTriggerPrice");
  if (trigger) trigger.value = "";
  const takeProfit = document.getElementById("financeTakeProfit");
  const stopLoss = document.getElementById("financeStopLoss");
  if (takeProfit) takeProfit.value = "";
  if (stopLoss) stopLoss.value = "";
  getPrice(asset);
  getSeries(asset);
  render();
 }

 function setTimeframe(timeframe) {
  if (!TIMEFRAMES[timeframe]) return;
  finance.timeframe = timeframe;
  finance.offset = 0;
  finance.hoverIndex = null;
  getSeries(finance.asset, timeframe);
  render();
 }

 function setRange(range) {
  if (!Object.prototype.hasOwnProperty.call(RANGE_COUNTS, range)) return;
  finance.range = range;
  finance.offset = 0;
  finance.zoom = 1;
  render();
 }

 function setScale(scale) {
  if (!["percent", "log", "auto"].includes(scale)) return;
  finance.scale = scale;
  if (scale === "auto") { finance.zoom = 1; finance.offset = 0; }
  render();
 }

 async function applyFinanceControl() {
  if (typeof isAdminLoggedIn === "undefined" || !isAdminLoggedIn) {
   if (typeof showCenterRoundedAlert === "function") showCenterRoundedAlert(tr("finance_admin_required"), "", true);
   return false;
  }
  const asset = document.getElementById("financeControlAsset")?.value;
  if (!ASSETS[asset]) return false;
  const priceInput = document.getElementById("financeControlPrice");
  const targetInput = document.getElementById("financeControlTarget");
  const priceText = String(priceInput?.value || "").trim();
  const targetText = String(targetInput?.value || "").trim();
  const requestedPrice = priceText ? Number(priceText) : getPrice(asset);
  const target = targetText ? Number(targetText) : null;
  const validPrice = Number.isFinite(requestedPrice)
   && requestedPrice > 0
   && (asset !== "USD" || (requestedPrice >= 100 && requestedPrice <= 50000));
  const validTarget = !targetText || (Number.isFinite(target) && target > 0
   && (asset !== "USD" || (target >= 100 && target <= 50000)));
  if (!validPrice || !validTarget) {
   if (typeof showCenterRoundedAlert === "function") showCenterRoundedAlert(tr("finance_invalid_price"), "", true);
   return false;
  }
  const nextPrice = Number(requestedPrice.toFixed(ASSETS[asset].decimals));
  const trend = document.getElementById("financeControlTrend")?.value;
  const volatility = document.getElementById("financeControlVolatility")?.value;
  if (!["natural", "up", "down"].includes(trend) || !["low", "medium", "high"].includes(volatility)) return false;
  const controlSet = financeConfig();
  const hadPreviousConfig = Object.prototype.hasOwnProperty.call(controlSet, asset);
  const config = configFor(asset);
  const previousConfig = { ...config };
  const previousPrice = getPrice(asset);
  const previousConfigVersion = finance.configVersions[asset] || 0;
  const previousMinuteSeries = getSeries(asset, "1m").map((candle) => ({ ...candle }));
  const previousFxState = asset === "USD" ? {
   liveRate: appState.liveRate,
   fxDropHoldUntil: appState.fxDropHoldUntil,
   fxDropHoldRate: appState.fxDropHoldRate,
   fxMode: appState.fxMode,
   fxManualOverride: appState.fxManualOverride,
   fxTicks: Array.isArray(appState.fxTicks) ? appState.fxTicks.slice() : [],
   fxTrendStartRate: appState.fxTrendStartRate,
   fxTrendTargetRate: appState.fxTrendTargetRate,
   fxTrendStartedAt: appState.fxTrendStartedAt,
   fxTrendEndsAt: appState.fxTrendEndsAt,
   fxSpikeReturnRate: appState.fxSpikeReturnRate
  } : null;
  config.currentPrice = nextPrice;
  config.targetPrice = target;
  config.trend = trend;
  config.volatility = volatility;
  config.roundStartPrice = null;
  config.roundTargetPrice = null;
  config.roundStartedAt = 0;
  config.roundEndsAt = 0;
  config.updatedAt = Date.now();
  finance.prices[asset] = asset === "USD" ? previousPrice : nextPrice;
  finance.configVersions[asset] = config.updatedAt;
  const now = Date.now();
  updateCandles(asset, asset === "USD" ? previousPrice : nextPrice, now);
  if (asset === "USD") {
   const duration = typeof window.TB_GET_SMOOTH_FX_DURATION === "function"
    ? window.TB_GET_SMOOTH_FX_DURATION(previousPrice, nextPrice)
    : 60000;
   appState.liveRate = previousPrice;
   appState.fxMode = nextPrice === previousPrice ? "simulation" : "trend";
   appState.fxManualOverride = false;
   appState.fxDropHoldUntil = 0;
   appState.fxDropHoldRate = null;
   appState.fxSpikeReturnRate = null;
   appState.fxTrendStartRate = previousPrice;
   appState.fxTrendTargetRate = nextPrice;
   appState.fxTrendStartedAt = nextPrice === previousPrice ? 0 : now;
   appState.fxTrendEndsAt = nextPrice === previousPrice ? 0 : now + duration;
   appState.fxTicks = Array.isArray(appState.fxTicks) ? appState.fxTicks.slice() : [];
   appState.fxTicks.push({ ts: now, rate: previousPrice, dir: "flat" });
   if (appState.fxTicks.length > 75) appState.fxTicks.shift();
  }
  try {
   if (typeof window.TB_PERSIST_FINANCE_CONTROL !== "function"
    || await window.TB_PERSIST_FINANCE_CONTROL() !== true) {
    throw new Error("Realtime Database synchronization is unavailable.");
   }
  } catch (error) {
   Object.assign(config, previousConfig);
   if (!hadPreviousConfig) delete controlSet[asset];
   finance.prices[asset] = previousPrice;
   finance.configVersions[asset] = previousConfigVersion;
   finance.candles[`${asset}:1m`] = previousMinuteSeries;
   if (previousFxState) Object.assign(appState, previousFxState);
   if (typeof saveState === "function") saveState();
   console.error("Could not save market control settings:", error);
   if (typeof showCenterRoundedAlert === "function") {
    showCenterRoundedAlert("Control update failed", error?.message || "Could not save settings to Realtime Database.", true);
   }
   render();
   return false;
  }
  const status = document.getElementById("financeControlStatus");
  if (status) status.textContent = `${tr("finance_control_applied")} · ${ASSETS[asset].symbol} ${formatPrice(asset, nextPrice)}`;
  render();
  return true;
 }
 window.applyFinanceControl = applyFinanceControl;

 function startVirtualRound(asset, direction, changePercent, endsAt) {
  if (!ASSETS[asset] || !["up", "down", "flat"].includes(direction)) return;
  const current = getPrice(asset);
  const config = configFor(asset);
  const now = Date.now();
  const directionSign = direction === "up" ? 1 : direction === "down" ? -1 : 0;
  const target = Number((current * (1 + directionSign * Math.max(0, Number(changePercent) || 0) / 100)).toFixed(ASSETS[asset].decimals));
  config.currentPrice = current;
  config.trend = direction === "flat" ? "natural" : direction;
  config.targetPrice = null;
  config.roundStartPrice = current;
  config.roundTargetPrice = target;
  config.roundStartedAt = now;
  config.roundEndsAt = Number(endsAt) > now ? Number(endsAt) : now + 60000;
  config.updatedAt = now;
  finance.configVersions[asset] = now;
 }

 function bindControls() {
  document.getElementById("financeAssetSelect")?.addEventListener("change", (event) => setAsset(event.target.value));
  document.querySelectorAll("[data-timeframe]").forEach((button) => button.addEventListener("click", () => setTimeframe(button.dataset.timeframe)));
  document.querySelectorAll("[data-range]").forEach((button) => button.addEventListener("click", () => setRange(button.dataset.range)));
  document.querySelectorAll("[data-scale]").forEach((button) => button.addEventListener("click", () => setScale(button.dataset.scale)));
  document.getElementById("financeIndicatorBtn")?.addEventListener("click", (event) => {
   finance.indicator = !finance.indicator;
   event.currentTarget.classList.toggle("active", finance.indicator);
   drawFinanceChart();
  });
  document.querySelectorAll("[data-quantity-mode]").forEach((button) => button.addEventListener("click", () => {
   const nextMode = button.dataset.quantityMode;
   if (nextMode === finance.mode) return;
   const input = document.getElementById("financeAmount");
   if (input) {
    const current = Number(input.value) || ASSETS[finance.asset].amount;
    input.value = nextMode === "lots"
     ? (current / ASSETS[finance.asset].lotSize).toString()
     : (current * ASSETS[finance.asset].lotSize).toString();
   }
   finance.mode = nextMode;
   document.querySelectorAll("[data-quantity-mode]").forEach((item) => item.classList.toggle("active", item === button));
   renderOrderPanel();
  }));
  document.getElementById("financeAmount")?.addEventListener("input", renderOrderPanel);
  document.getElementById("financeOneClick")?.addEventListener("change", (event) => { finance.oneClick = event.target.checked; });
  document.getElementById("financeSellQuote")?.addEventListener("click", () => selectSide("sell"));
  document.getElementById("financeBuyQuote")?.addEventListener("click", () => selectSide("buy"));
  document.getElementById("financePlaceOrder")?.addEventListener("click", createOrder);
  document.getElementById("financeTriggerEnabled")?.addEventListener("change", (event) => {
   document.getElementById("financeTriggerField")?.classList.toggle("hidden", !event.target.checked);
  });
  document.getElementById("financeTpSlEnabled")?.addEventListener("change", (event) => {
   document.getElementById("financeTpSlFields")?.classList.toggle("hidden", !event.target.checked);
  });
  document.getElementById("financeTriggerPrice")?.addEventListener("input", renderOrderPanel);
  document.getElementById("financeTpSlEnabled")?.addEventListener("change", renderOrderPanel);
  document.getElementById("financeControlAsset")?.addEventListener("change", (event) => {
   const asset = event.target.value;
   const price = document.getElementById("financeControlPrice");
   const target = document.getElementById("financeControlTarget");
   if (price) price.value = getPrice(asset).toFixed(ASSETS[asset]?.decimals || 2);
   if (target) target.value = "";
   const current = document.getElementById("financeControlCurrent");
   if (current && ASSETS[asset]) current.textContent = `${ASSETS[asset].symbol}: ${formatPrice(asset, getPrice(asset))}`;
   const rateHint = document.getElementById("financeControlRateHint");
   if (rateHint) {
    rateHint.textContent = asset === "USD"
     ? "Rate is Myanmar kyat per US dollar."
     : "Enter a price in the selected asset's quoted units.";
   }
  });
  document.querySelectorAll("[data-tool]").forEach((button) => button.addEventListener("click", () => selectTool(button.dataset.tool, button)));
  bindCanvas();
 }

 function selectSide(side) {
  finance.side = side;
  renderOrderPanel();
  if (finance.oneClick) createOrder();
 }

 function selectTool(tool, button) {
  if (tool === "zoom") { finance.zoom = Math.min(8, finance.zoom * 1.2); render(); return; }
  if (tool === "magnet") { finance.magnet = !finance.magnet; button.classList.toggle("active", finance.magnet); return; }
  if (tool === "stay") { finance.stay = !finance.stay; button.classList.toggle("active", finance.stay); return; }
  if (tool === "lock") { finance.drawingsLocked = !finance.drawingsLocked; button.classList.toggle("active", finance.drawingsLocked); return; }
  if (tool === "hide") { finance.drawingsVisible = !finance.drawingsVisible; button.classList.toggle("active", !finance.drawingsVisible); drawFinanceChart(); return; }
  if (tool === "delete") { if (!finance.drawingsLocked) finance.drawings = []; finance.pendingDrawing = null; finance.ruler = null; drawFinanceChart(); return; }
  finance.tool = tool;
  document.querySelectorAll("[data-tool]").forEach((item) => item.classList.toggle("active", item === button));
  const canvas = document.getElementById("fxLiveCanvas");
  if (canvas) canvas.style.cursor = tool === "crosshair" ? "crosshair" : tool === "pan" ? "grab" : "copy";
 }

 function bindCanvas() {
  const canvas = document.getElementById("fxLiveCanvas");
  if (!canvas || canvas.dataset.terminalBound === "1") return;
  canvas.dataset.terminalBound = "1";
  canvas.addEventListener("pointerdown", (event) => {
   if (finance.drawingsLocked && !["crosshair", "zoom"].includes(finance.tool)) return;
   const bounds = currentBounds();
   if (!bounds) return;
   const { data } = visibleCandles();
   const point = canvasPoint(event, bounds.rect, data, bounds);
   const candle = data[point.index];
   finance.hoverIndex = point.index;
   if (finance.tool === "horizontal") {
    finance.drawings.push({ type: "horizontal", price: point.price });
    afterDrawing();
   } else if (finance.tool === "text") {
    finance.drawings.push({ type: "text", point: { ts: point.ts, price: point.price }, text: tr("finance_note_default") });
    afterDrawing();
   } else if (finance.tool === "brush") {
    finance.pendingDrawing = { type: "brush", points: [{ ts: point.ts, price: point.price }] };
    finance.drag = { kind: "brush" };
   } else if (finance.tool === "ruler") {
    finance.pendingDrawing = { type: "ruler", from: { ts: point.ts, price: point.price }, to: { ts: point.ts, price: point.price } };
    finance.drag = { kind: "ruler" };
   } else if (["trendline", "fib", "channel"].includes(finance.tool)) {
    if (!finance.pendingDrawing || finance.pendingDrawing.type !== finance.tool) {
     finance.pendingDrawing = { type: finance.tool, from: { ts: point.ts, price: point.price }, to: { ts: point.ts, price: point.price }, stage: 1 };
    } else if (finance.tool === "channel" && finance.pendingDrawing.stage === 2) {
     const linePrice = interpolateLine(finance.pendingDrawing.from, finance.pendingDrawing.to, point.ts);
     finance.pendingDrawing.offset = point.price - linePrice;
     finance.drawings.push({ ...finance.pendingDrawing });
     afterDrawing();
    } else {
     finance.pendingDrawing.to = { ts: point.ts, price: point.price };
     if (finance.tool === "channel") finance.pendingDrawing.stage = 2;
     else {
      finance.drawings.push({ ...finance.pendingDrawing });
      afterDrawing();
     }
    }
   } else {
    finance.drag = {
     kind: "pan",
     startX: event.clientX,
     startY: event.clientY,
     startOffset: finance.offset,
     pointerY: event.clientY - bounds.rect.top,
     candleWidth: (bounds.right - bounds.left) / Math.max(1, data.length - 1)
    };
    canvas.setPointerCapture?.(event.pointerId);
   }
   if (candle) setOhlc(candle);
   drawFinanceChart();
  });
  canvas.addEventListener("pointermove", (event) => {
   const bounds = currentBounds();
   if (!bounds) return;
   const { data } = visibleCandles();
   if (!data.length) return;
   const point = canvasPoint(event, bounds.rect, data, bounds);
   finance.hoverIndex = point.index;
   if (finance.drag?.kind === "pan") {
    const dx = event.clientX - finance.drag.startX;
    finance.offset = Math.max(0, Math.min(220, finance.drag.startOffset + Math.round(-dx / Math.max(2, finance.drag.candleWidth))));
    finance.drag.pointerY = event.clientY - bounds.rect.top;
   } else if (finance.drag?.kind === "brush" && finance.pendingDrawing?.type === "brush") {
    finance.pendingDrawing.points.push({ ts: point.ts, price: point.price });
   } else if (finance.drag?.kind === "ruler" && finance.pendingDrawing?.type === "ruler") {
    finance.pendingDrawing.to = { ts: point.ts, price: point.price };
    finance.ruler = finance.pendingDrawing;
   } else if (finance.pendingDrawing && ["trendline", "fib"].includes(finance.pendingDrawing.type)) {
    finance.pendingDrawing.to = { ts: point.ts, price: point.price };
   } else if (finance.pendingDrawing?.type === "channel" && finance.pendingDrawing.stage === 2) {
    finance.pendingDrawing.offset = point.price - interpolateLine(finance.pendingDrawing.from, finance.pendingDrawing.to, point.ts);
   }
   updateHoverReadout(data[point.index]);
   drawFinanceChart();
  });
  canvas.addEventListener("pointerup", () => {
   if (finance.drag?.kind === "brush" && finance.pendingDrawing?.type === "brush") {
    finance.drawings.push({ ...finance.pendingDrawing });
    afterDrawing();
   } else if (finance.drag?.kind === "ruler") {
    finance.ruler = finance.pendingDrawing;
    finance.pendingDrawing = null;
   }
   finance.drag = null;
   drawFinanceChart();
  });
  canvas.addEventListener("pointerleave", () => {
   if (!finance.drag) {
    finance.hoverIndex = null;
    const readout = document.getElementById("fxScrubReadout");
    if (readout) readout.textContent = tr("fx_inspect_hint");
    drawFinanceChart();
   }
  });
  canvas.addEventListener("wheel", (event) => {
   event.preventDefault();
   finance.zoom = Math.max(0.5, Math.min(8, finance.zoom * (event.deltaY < 0 ? 1.15 : 0.87)));
   drawFinanceChart();
  }, { passive: false });
 }

 function updateHoverReadout(candle) {
  const readout = document.getElementById("fxScrubReadout");
  if (!readout || !candle) return;
  readout.textContent = `${new Date(candle.t).toLocaleString()} · O ${formatPrice(finance.asset, candle.o)} H ${formatPrice(finance.asset, candle.h)} L ${formatPrice(finance.asset, candle.l)} C ${formatPrice(finance.asset, candle.c)}`;
 }

 function interpolateLine(from, to, timestamp) {
  const span = to.ts - from.ts;
  const progress = span ? Math.max(0, Math.min(1, (timestamp - from.ts) / span)) : 0;
  return from.price + (to.price - from.price) * progress;
 }

 function nextWavePrice(asset, config, current) {
  const profile = ASSET_PROFILES[asset] || ASSET_PROFILES.BTC;
  const sigma = profile.tickVolatility * (VOLATILITY_SCALE[config.volatility] || 1);
  let wave = finance.waves[asset];
  if (!wave) {
   wave = {
    direction: Math.random() < 0.5 ? -1 : 1,
    ticksRemaining: 45 + Math.floor(Math.random() * 75),
    phase: Math.floor(Math.random() * 28)
   };
   finance.waves[asset] = wave;
  }
  wave.ticksRemaining -= 1;
  if (wave.ticksRemaining <= 0) {
   wave.direction = Math.random() < 0.5 ? -1 : 1;
   wave.ticksRemaining = 45 + Math.floor(Math.random() * 75);
  }
  wave.phase = (wave.phase + 1) % 28;

  const configuredDirection = config.trend === "up" ? 1 : config.trend === "down" ? -1 : 0;
  const direction = configuredDirection || wave.direction;
  const isPullback = wave.phase >= 19 && wave.phase <= 23;
  const directionalDrift = direction * sigma * (isPullback ? -0.22 : 0.28);
  const waveDrift = Math.sin(wave.phase * Math.PI / 14) * sigma * 0.14;
  const randomMove = (Math.random() - 0.5) * sigma * 1.7;
  let targetDrift = 0;
  if (Number(config.targetPrice) > 0) {
   const distance = (Number(config.targetPrice) - current) / Math.max(current, 0.0001);
   targetDrift = Math.max(-sigma * 0.4, Math.min(sigma * 0.4, distance * 0.008));
  }
  const change = Math.max(-sigma * 2.2, Math.min(sigma * 2.2, directionalDrift + waveDrift + randomMove + targetDrift));
  return Math.max(ASSETS[asset].initial * 0.1, current * (1 + change));
 }

 function afterDrawing() {
  finance.pendingDrawing = null;
  finance.ruler = null;
  if (!finance.stay) selectTool("crosshair", document.querySelector('[data-tool="crosshair"]'));
  drawFinanceChart();
 }

 function tick() {
  if (!finance.initialized) return;
  const now = Date.now();
  if (now - finance.lastTickAt < 800) return;
  finance.lastTickAt = now;
  Object.keys(ASSETS).forEach((asset) => {
   if (asset === "USD") {
    const currentRate = getPrice("USD");
    finance.prices.USD = currentRate;
    updateCandles("USD", currentRate, now);
    return;
   }
   const config = configFor(asset);
   syncRemoteControl(asset, config);
   let current = getPrice(asset);
   const roundActive = config.roundEndsAt > now && config.roundStartPrice > 0 && config.roundTargetPrice > 0;
   if (roundActive) {
    const progress = Math.max(0, Math.min(1, (now - config.roundStartedAt) / (config.roundEndsAt - config.roundStartedAt)));
    const totalMove = config.roundTargetPrice - config.roundStartPrice;
    const pullback = Math.sin(progress * Math.PI * 8) * totalMove * 0.025;
    current = config.roundStartPrice + totalMove * progress + pullback;
   } else {
    let completedRound = false;
    if (config.roundEndsAt && config.roundEndsAt <= now) {
     if (Number(config.roundTargetPrice) > 0) {
      current = config.roundTargetPrice;
      config.currentPrice = current;
     }
     config.roundStartPrice = null;
     config.roundTargetPrice = null;
     config.roundStartedAt = 0;
     config.roundEndsAt = 0;
     config.trend = "natural";
     config.targetPrice = null;
     completedRound = true;
    }
    if (!completedRound) {
     current = nextWavePrice(asset, config, current);
    }
   }
   const scale = ASSETS[asset].decimals;
   current = Number(current.toFixed(scale));
   finance.prices[asset] = current;
   updateCandles(asset, current, now);
  });
  const orderChanged = processUserOrders();
  render();
  if (orderChanged) {
   if (typeof saveState === "function") saveState();
   if (typeof syncAllUI === "function") syncAllUI();
  }
 }

 function init() {
  if (finance.initialized) return;
  Object.keys(ASSETS).forEach((asset) => {
   const config = asset === "USD" ? {} : configFor(asset);
   const completedRoundPrice = asset === "USD"
    ? getPrice("USD")
    : config.roundEndsAt && config.roundEndsAt <= Date.now()
    ? Number(config.roundTargetPrice) || Number(config.currentPrice)
    : Number(config.currentPrice);
   finance.prices[asset] = completedRoundPrice;
   if (asset !== "USD") config.currentPrice = completedRoundPrice;
   finance.configVersions[asset] = config.updatedAt;
   getSeries(asset, "1m");
  });
  const savedAsset = document.getElementById("financeAssetSelect")?.value;
  if (ASSETS[savedAsset]) finance.asset = savedAsset;
  finance.initialized = true;
  bindControls();
  setAsset(finance.asset);
  render();
 }

 window.TB_FINANCE_TERMINAL = {
  asset: () => finance.asset,
  timeframe: () => finance.timeframe,
  getPrice,
  getPriceAt,
  getSeries,
  startVirtualRound,
  render,
  draw: drawFinanceChart,
  bind: bindCanvas,
  tick,
  updateExchangeRate(rate) {
   const value = Number(rate);
   if (!Number.isFinite(value) || value < 100 || value > 50000) return;
   finance.prices.USD = Number(value.toFixed(2));
   updateUsdMmkReadout();
   if (finance.initialized) updateCandles("USD", finance.prices.USD, Date.now());
   if (finance.asset === "USD") render();
  },
  setAsset,
  setTimeframe,
  update: updateOrderReadouts
 };
 window.setFxTimeframe = setTimeframe;
 window.drawFxChart = drawFinanceChart;
 window.updateFxDisplay = updateOrderReadouts;
 window.addEventListener("resize", drawFinanceChart);
 document.addEventListener("DOMContentLoaded", init);
})();
