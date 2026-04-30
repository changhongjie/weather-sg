const SINGAPORE = { lat: 1.3521, lon: 103.8198, label: "Singapore" };
const FORECAST_HOURS = 24;

const state = {
  lat: SINGAPORE.lat,
  lon: SINGAPORE.lon,
  label: SINGAPORE.label,
  updatedAt: null,
  sources: [],
  hours: [],
  localForecast: null
};

const els = {
  status: document.querySelector("#status"),
  refresh: document.querySelector("#refresh"),
  updated: document.querySelector("#updated"),
  currentTemp: document.querySelector("#current-temp"),
  currentCondition: document.querySelector("#current-condition"),
  currentMeta: document.querySelector("#current-meta"),
  riskGrid: document.querySelector("#risk-grid"),
  trendChart: document.querySelector("#trend-chart"),
  hourly: document.querySelector("#hourly"),
  sourceList: document.querySelector("#source-list"),
  install: document.querySelector("#install")
};

let deferredInstallPrompt = null;

init();

async function init() {
  bindEvents();
  await loadForecast();
  registerServiceWorker();
}

function bindEvents() {
  els.refresh.addEventListener("click", loadForecast);

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    deferredInstallPrompt = event;
    els.install.hidden = false;
  });

  els.install.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    els.install.hidden = true;
  });
}

async function loadForecast() {
  setLoading(true);
  try {
    const position = await getPosition().catch(() => null);
    if (position) {
      state.lat = position.coords.latitude;
      state.lon = position.coords.longitude;
      state.label = "Current location";
    } else {
      state.lat = SINGAPORE.lat;
      state.lon = SINGAPORE.lon;
      state.label = SINGAPORE.label;
    }

    const data = await fetchAllSources(state.lat, state.lon);
    const hours = buildAggregatedHours(data.weatherSources, data.air);
    if (!hours.length) {
      throw new Error("No forecast hours returned from live sources");
    }

    state.sources = data.sources;
    state.hours = hours;
    state.localForecast = data.localForecast;
    state.updatedAt = new Date();

    render();
    cacheSnapshot();
  } catch (error) {
    console.error(error);
    const cached = readSnapshot();
    if (cached) {
      Object.assign(state, cached);
      render("Showing saved forecast. Live weather APIs did not respond.");
    } else {
      renderError("Weather APIs did not respond. Try again in a minute.");
    }
  } finally {
    setLoading(false);
  }
}

function getPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Geolocation is unavailable"));
      return;
    }

    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: false,
      maximumAge: 10 * 60 * 1000,
      timeout: 6000
    });
  });
}

async function fetchAllSources(lat, lon) {
  const weatherRequests = [
    weatherSource("Open-Meteo Best Match", openMeteoUrl("/v1/forecast", lat, lon, [
      "temperature_2m",
      "apparent_temperature",
      "relative_humidity_2m",
      "weather_code",
      "precipitation_probability",
      "precipitation",
      "cloud_cover",
      "uv_index"
    ]), parseOpenMeteo),
    weatherSource("Open-Meteo GFS", openMeteoUrl("/v1/gfs", lat, lon, [
      "temperature_2m",
      "apparent_temperature",
      "relative_humidity_2m",
      "weather_code",
      "precipitation_probability",
      "precipitation",
      "cloud_cover"
    ]), parseOpenMeteo),
    weatherSource("Open-Meteo ECMWF", openMeteoUrl("/v1/ecmwf", lat, lon, [
      "temperature_2m",
      "apparent_temperature",
      "relative_humidity_2m",
      "weather_code",
      "precipitation",
      "cloud_cover"
    ]), parseOpenMeteo),
    weatherSource("MET Norway", `https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${lat.toFixed(4)}&lon=${lon.toFixed(4)}`, parseMetNorway)
  ];

  const [weatherResults, airResult, localResult] = await Promise.all([
    Promise.allSettled(weatherRequests),
    fetchJson(openMeteoAirUrl(lat, lon)).then(parseAirQuality).then(data => ({
      ok: true,
      name: "Open-Meteo Air Quality",
      data
    })).catch(error => ({ ok: false, name: "Open-Meteo Air Quality", error })),
    isSingapore(lat, lon)
      ? fetchJson("https://api-open.data.gov.sg/v2/real-time/api/twenty-four-hr-forecast")
          .then(parseSingaporeForecast)
          .then(data => ({ ok: true, name: "Singapore 24h Forecast", data }))
          .catch(error => ({ ok: false, name: "Singapore 24h Forecast", error }))
      : Promise.resolve({ ok: false, name: "Singapore 24h Forecast", skipped: true })
  ]);

  const weatherSources = weatherResults.map(result => (
    result.status === "fulfilled"
      ? result.value
      : { ok: false, name: "Weather source", error: result.reason }
  ));

  const sources = [...weatherSources, airResult, localResult].map(source => ({
    name: source.name,
    ok: Boolean(source.ok),
    skipped: Boolean(source.skipped),
    count: source.data?.length || 0,
    message: source.error ? readableError(source.error) : null
  }));

  return {
    weatherSources: weatherSources.filter(source => source.ok),
    air: airResult.ok ? airResult.data : [],
    localForecast: localResult.ok ? localResult.data : null,
    sources
  };
}

function weatherSource(name, url, parser) {
  return fetchJson(url)
    .then(parser)
    .then(data => ({ ok: true, name, data }))
    .catch(error => ({ ok: false, name, error }));
}

function openMeteoUrl(path, lat, lon, hourly) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    hourly: hourly.join(","),
    forecast_hours: String(FORECAST_HOURS),
    timeformat: "unixtime",
    timezone: "auto",
    temperature_unit: "celsius",
    wind_speed_unit: "kmh"
  });
  return `https://api.open-meteo.com${path}?${params.toString()}`;
}

function openMeteoAirUrl(lat, lon) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    hourly: "us_aqi,pm2_5,pm10,uv_index",
    forecast_hours: String(FORECAST_HOURS),
    timeformat: "unixtime",
    timezone: "auto"
  });
  return `https://air-quality-api.open-meteo.com/v1/air-quality?${params.toString()}`;
}

async function fetchJson(url) {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`);
  }
  return response.json();
}

function parseOpenMeteo(payload) {
  const hourly = payload.hourly || {};
  return (hourly.time || []).slice(0, FORECAST_HOURS).map((time, index) => ({
    time: toEpochHour(time),
    temp: numberAt(hourly.temperature_2m, index),
    feels: numberAt(hourly.apparent_temperature, index),
    humidity: numberAt(hourly.relative_humidity_2m, index),
    code: numberAt(hourly.weather_code, index),
    rainChance: numberAt(hourly.precipitation_probability, index),
    rain: numberAt(hourly.precipitation, index),
    cloud: numberAt(hourly.cloud_cover, index),
    uv: numberAt(hourly.uv_index, index)
  }));
}

function parseMetNorway(payload) {
  return (payload.properties?.timeseries || []).slice(0, FORECAST_HOURS).map(item => {
    const instant = item.data?.instant?.details || {};
    const nextHour = item.data?.next_1_hours || item.data?.next_6_hours || {};
    return {
      time: toEpochHour(item.time),
      temp: toNumber(instant.air_temperature),
      feels: toNumber(instant.air_temperature),
      humidity: toNumber(instant.relative_humidity),
      code: metSymbolToWeatherCode(nextHour.summary?.symbol_code),
      rain: toNumber(nextHour.details?.precipitation_amount),
      cloud: toNumber(instant.cloud_area_fraction)
    };
  });
}

function parseAirQuality(payload) {
  const hourly = payload.hourly || {};
  return (hourly.time || []).slice(0, FORECAST_HOURS).map((time, index) => ({
    time: toEpochHour(time),
    aqi: numberAt(hourly.us_aqi, index),
    pm25: numberAt(hourly.pm2_5, index),
    pm10: numberAt(hourly.pm10, index),
    uv: numberAt(hourly.uv_index, index)
  }));
}

function parseSingaporeForecast(payload) {
  const record = payload.data?.records?.[0] || payload.items?.[0];
  const general = record?.general || record?.forecasts?.[0] || {};
  const forecast = general.forecast?.text || general.forecast || record?.general?.forecast?.text || record?.general?.forecast;
  const temperature = general.temperature || record?.general?.temperature;

  if (!forecast) return null;

  const range = temperature?.low && temperature?.high
    ? `${temperature.low}-${temperature.high}C`
    : null;

  return { forecast, range };
}

function buildAggregatedHours(weatherSources, airRows) {
  const airByHour = new Map(airRows.map(row => [hourKey(row.time), row]));
  const weatherByHour = new Map();

  weatherSources.forEach(source => {
    source.data.forEach(row => {
      const key = hourKey(row.time);
      if (!weatherByHour.has(key)) weatherByHour.set(key, []);
      weatherByHour.get(key).push({ ...row, source: source.name });
    });
  });

  return [...weatherByHour.entries()]
    .sort(([a], [b]) => a - b)
    .slice(0, FORECAST_HOURS)
    .map(([key, rows]) => {
      const air = airByHour.get(key) || {};
      const code = voteWeatherCode(rows.map(row => row.code));
      const uvValues = [...rows.map(row => row.uv), air.uv].filter(isNumber);
      const rainChance = average(rows.map(row => row.rainChance));
      const rain = average(rows.map(row => row.rain));

      return {
        time: key,
        temp: average(rows.map(row => row.temp)),
        feels: average(rows.map(row => row.feels)),
        humidity: average(rows.map(row => row.humidity)),
        code,
        condition: decodeWeatherCode(code),
        icon: weatherIcon(code),
        rainChance: isNumber(rainChance) ? rainChance : rainToChance(rain),
        rain,
        cloud: average(rows.map(row => row.cloud)),
        uv: average(uvValues),
        aqi: toNumber(air.aqi),
        pm25: toNumber(air.pm25),
        confidence: Math.round((rows.length / Math.max(weatherSources.length, 1)) * 100),
        sources: rows.map(row => row.source)
      };
    });
}

function render(message) {
  if (!state.hours.length) {
    renderError("No forecast hours were returned.");
    return;
  }

  const now = state.hours[0];
  const peakUv = maxBy(state.hours, "uv");
  const peakAqi = maxBy(state.hours, "aqi");
  const hottest = maxBy(state.hours, "temp");
  const mostHumid = maxBy(state.hours, "humidity");
  const wettest = maxBy(state.hours, "rainChance");
  const sourceCount = state.sources.filter(source => source.ok && !source.skipped).length;

  els.status.textContent = message || `${sourceCount} live sources blended for the next 24 hours`;
  els.updated.textContent = `Updated ${formatTime(state.updatedAt || new Date())}`;
  els.currentTemp.textContent = `${Math.round(now.temp)}C`;
  els.currentCondition.textContent = `${now.icon} ${now.condition}`;
  els.currentMeta.textContent = [
    `${Math.round(now.confidence)}% source agreement.`,
    `Feels ${Math.round(now.feels || now.temp)}C.`,
    isNumber(now.humidity) ? `Humidity ${Math.round(now.humidity)}%.` : null,
    state.localForecast?.range ? `NEA ${state.localForecast.range}.` : null
  ].filter(Boolean).join(" ");

  els.riskGrid.innerHTML = [
    riskCard("UV", uvLabel(peakUv.uv), `Peak ${formatValue(peakUv.uv, 1)} near ${hourLabel(peakUv.time)}`, uvTone(peakUv.uv)),
    riskCard("Rain", rainLabel(wettest.rainChance), `${formatValue(wettest.rainChance, 0)}% chance near ${hourLabel(wettest.time)}`, rainTone(wettest.rainChance)),
    riskCard("Humidity", humidityLabel(mostHumid.humidity), `Peak ${formatValue(mostHumid.humidity, 0)}% near ${hourLabel(mostHumid.time)}`, humidityTone(mostHumid.humidity)),
    riskCard("AQI", aqiLabel(peakAqi.aqi), `Peak ${formatValue(peakAqi.aqi, 0)} near ${hourLabel(peakAqi.time)}`, aqiTone(peakAqi.aqi))
  ].join("");

  els.trendChart.innerHTML = renderTrendChart(state.hours);
  els.hourly.innerHTML = state.hours.map(renderHour).join("");
  els.sourceList.innerHTML = state.sources.map(renderSource).join("");
}

function renderError(message) {
  els.status.textContent = message;
  els.updated.textContent = "";
  els.currentTemp.textContent = "--";
  els.currentCondition.textContent = "No forecast";
  els.currentMeta.textContent = "Check the connection and refresh.";
  els.riskGrid.innerHTML = "";
  els.trendChart.innerHTML = "";
  els.hourly.innerHTML = "";
  els.sourceList.innerHTML = "";
}

function setLoading(isLoading) {
  els.refresh.disabled = isLoading;
  els.refresh.setAttribute("aria-label", isLoading ? "Refreshing forecast" : "Refresh forecast");
  els.refresh.setAttribute("title", isLoading ? "Refreshing forecast" : "Refresh forecast");
  document.body.classList.toggle("is-loading", isLoading);
}

function riskCard(label, value, detail, tone) {
  return `
    <article class="risk-card ${tone}">
      <span>${label}</span>
      <strong>${value}</strong>
      <small>${detail}</small>
    </article>
  `;
}

function renderHour(hour) {
  return `
    <article class="hour-card">
      <div class="hour-time">${hourLabel(hour.time)}</div>
      <img src="${weatherImage(hour.code)}" alt="" loading="lazy" width="48" height="48">
      <strong>${Math.round(hour.temp)}C</strong>
      <span>${hour.condition}</span>
      <dl>
        <div><dt>UV</dt><dd>${formatValue(hour.uv, 1)}</dd></div>
        <div><dt>AQI</dt><dd>${formatValue(hour.aqi, 0)}</dd></div>
        <div><dt>Hum</dt><dd>${formatValue(hour.humidity, 0)}%</dd></div>
        <div><dt>Rain</dt><dd>${formatValue(hour.rainChance, 0)}%</dd></div>
      </dl>
    </article>
  `;
}

function renderSource(source) {
  const status = source.skipped ? "Skipped" : source.ok ? "Live" : "Offline";
  const detail = source.ok ? `${source.count || "context"} rows` : source.message || "Not used";
  return `
    <li class="${source.ok ? "ok" : ""}">
      <span>${source.name}</span>
      <strong>${status}</strong>
      <small>${detail}</small>
    </li>
  `;
}

function renderTrendChart(hours) {
  return [
    renderMetricChart(hours, {
      key: "temp",
      className: "temp",
      label: "Temperature :-)",
      unit: "C",
      digits: 0,
      summary: hour => `${Math.round(hour.temp)}C now`
    }),
    renderMetricChart(hours, {
      key: "uv",
      className: "uv",
      label: "UV :/",
      unit: "",
      digits: 1,
      summary: hour => `${uvLabel(hour.uv)} peak`
    }),
    renderMetricChart(hours, {
      key: "aqi",
      className: "aqi",
      label: "AQI :|",
      unit: "",
      digits: 0,
      summary: hour => `${aqiLabel(hour.aqi)} peak`
    }),
    renderMetricChart(hours, {
      key: "humidity",
      className: "humidity",
      label: "Humidity %",
      unit: "%",
      digits: 0,
      summary: hour => `${humidityLabel(hour.humidity)} peak`
    })
  ].join("");
}

function renderMetricChart(hours, config) {
  const width = 1040;
  const height = 212;
  const pad = { top: 18, right: 24, bottom: 40, left: 46 };
  const peak = maxBy(hours, config.key);
  const series = seriesPath(hours, config.key, width, height, pad);
  const yTicks = axisTicks(series.min, series.max, config.digits);
  const hourTicks = hours.map((_, index) => index).filter(index => index % 3 === 0 || index === hours.length - 1);
  const gradientId = `${config.className}-fill`;

  return `
    <article class="metric-chart ${config.className}" aria-label="${config.label} chart">
      <div class="metric-heading">
        <span>${config.label}</span>
        <strong>${config.summary(peak)}</strong>
      </div>
      <div class="chart-scroll" tabindex="0" aria-label="${config.label} hourly chart, scroll horizontally for all 24 hours">
        <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${config.label} for the next 24 hours">
          <defs>
            <linearGradient id="${gradientId}" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stop-opacity="0.18"></stop>
              <stop offset="1" stop-opacity="0"></stop>
            </linearGradient>
          </defs>
          <rect x="${pad.left}" y="${pad.top}" width="${width - pad.left - pad.right}" height="${height - pad.top - pad.bottom}" rx="8"></rect>
          ${gridLines(width, height, pad, yTicks, series.axisMin, series.axisMax)}
          ${yTicks.map(value => `<text class="axis-value" x="${pad.left - 10}" y="${yAt(value, series.axisMin, series.axisMax, height, pad) + 5}">${formatAxisValue(value, config.digits)}${config.unit}</text>`).join("")}
          <path d="${series.area}" class="trend-area" style="fill: url(#${gradientId})"></path>
          <path d="${series.path}" class="trend-line ${config.className}"></path>
          ${hourTicks.map(index => `<text class="hour-value" x="${xAt(index, hours.length, width, pad)}" y="${height - 12}">${hourLabel(hours[index].time)}</text>`).join("")}
        </svg>
      </div>
    </article>
  `;
}

function seriesPath(rows, key, width, height, pad) {
  const values = rows.map(row => row[key]).filter(isNumber);
  const min = values.length ? Math.min(...values) : 0;
  const max = values.length ? Math.max(...values) : 1;
  const range = max - min || 1;
  const padding = range * 0.16;
  const axisMin = min - padding;
  const axisMax = max + padding;
  const points = rows.map((row, index) => {
    const value = isNumber(row[key]) ? row[key] : min;
    const x = xAt(index, rows.length, width, pad);
    const y = yAt(value, axisMin, axisMax, height, pad);
    return [x, y];
  });

  const path = points.map(([x, y], index) => `${index ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const base = height - pad.bottom;
  const area = `${path} L ${points.at(-1)[0].toFixed(1)} ${base} L ${points[0][0].toFixed(1)} ${base} Z`;
  return { path, area, min, max, axisMin, axisMax };
}

function gridLines(width, height, pad, ticks, min, max) {
  return ticks.map(value => {
    const y = yAt(value, min, max, height, pad);
    return `<line x1="${pad.left}" x2="${width - pad.right}" y1="${y}" y2="${y}" class="grid-line"></line>`;
  }).join("");
}

function axisTicks(min, max, digits) {
  const range = max - min || 1;
  const padding = range * 0.16;
  const low = min - padding;
  const high = max + padding;
  return [high, (high + low) / 2, low].map(value => Number(value.toFixed(digits)));
}

function yAt(value, min, max, height, pad) {
  const range = max - min || 1;
  return pad.top + (1 - ((value - min) / range)) * (height - pad.top - pad.bottom);
}

function xAt(index, length, width, pad) {
  return pad.left + (index / Math.max(length - 1, 1)) * (width - pad.left - pad.right);
}

function formatAxisValue(value, digits) {
  return Number(value).toFixed(digits);
}

function cacheSnapshot() {
  try {
    localStorage.setItem("weather-trend-snapshot", JSON.stringify({
      lat: state.lat,
      lon: state.lon,
      label: state.label,
      updatedAt: state.updatedAt,
      sources: state.sources,
      hours: state.hours,
      localForecast: state.localForecast
    }));
  } catch {
    /* localStorage can be blocked in private browsing. */
  }
}

function readSnapshot() {
  try {
    const raw = localStorage.getItem("weather-trend-snapshot");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    parsed.updatedAt = parsed.updatedAt ? new Date(parsed.updatedAt) : null;
    if (!parsed.localForecast && parsed.localNote) {
      parsed.localForecast = { forecast: parsed.localNote, range: rangeFromLocalNote(parsed.localNote) };
    }
    return parsed;
  } catch {
    return null;
  }
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(error => {
      console.warn("Service worker registration failed", error);
    });
  });
}

function numberAt(values, index) {
  return toNumber(Array.isArray(values) ? values[index] : null);
}

function toNumber(value) {
  if (value === null || value === undefined || value === "") return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function average(values) {
  const valid = values.filter(isNumber);
  if (!valid.length) return null;
  return valid.reduce((sum, value) => sum + value, 0) / valid.length;
}

function isNumber(value) {
  return Number.isFinite(value);
}

function maxBy(rows, key) {
  return rows.reduce((best, row) => (
    !isNumber(best[key]) || (isNumber(row[key]) && row[key] > best[key]) ? row : best
  ), rows[0]);
}

function voteWeatherCode(codes) {
  const counts = new Map();
  codes.filter(isNumber).forEach(code => counts.set(code, (counts.get(code) || 0) + 1));
  if (!counts.size) return 3;
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || severity(b[0]) - severity(a[0]))[0][0];
}

function severity(code) {
  if (code >= 95) return 5;
  if (code >= 80) return 4;
  if (code >= 60) return 3;
  if (code >= 50) return 2;
  if (code >= 45) return 1;
  return 0;
}

function rainToChance(rain) {
  if (!isNumber(rain)) return null;
  return Math.min(95, Math.round(rain * 35));
}

function metSymbolToWeatherCode(symbol = "") {
  if (symbol.includes("thunder")) return 95;
  if (symbol.includes("heavyrain")) return 65;
  if (symbol.includes("rainshowers")) return 80;
  if (symbol.includes("rain")) return 61;
  if (symbol.includes("drizzle")) return 51;
  if (symbol.includes("fog")) return 45;
  if (symbol.includes("cloudy")) return symbol.includes("partly") ? 2 : 3;
  if (symbol.includes("fair")) return 1;
  if (symbol.includes("clearsky")) return 0;
  return 3;
}

function decodeWeatherCode(code) {
  const mapping = {
    0: "Clear",
    1: "Mostly clear",
    2: "Partly cloudy",
    3: "Cloudy",
    45: "Fog",
    48: "Fog",
    51: "Light drizzle",
    53: "Drizzle",
    55: "Heavy drizzle",
    61: "Light rain",
    63: "Rain",
    65: "Heavy rain",
    71: "Light snow",
    73: "Snow",
    75: "Heavy snow",
    80: "Rain showers",
    81: "Rain showers",
    82: "Heavy showers",
    95: "Thunderstorm",
    96: "Thunderstorm",
    99: "Thunderstorm"
  };
  return mapping[code] || "Mixed weather";
}

function weatherIcon(code) {
  if (code >= 95) return "⛈";
  if (code >= 80) return "🌦";
  if (code >= 60) return "🌧";
  if (code >= 45) return "🌫";
  if (code >= 2) return "☁";
  return "☀";
}

function weatherImage(code) {
  const icon = code >= 95 ? "11d" : code >= 80 ? "09d" : code >= 60 ? "10d" : code >= 45 ? "50d" : code >= 2 ? "03d" : "01d";
  return `https://openweathermap.org/img/wn/${icon}@2x.png`;
}

function uvLabel(value) {
  if (!isNumber(value)) return "No UV data";
  if (value >= 11) return "Extreme";
  if (value >= 8) return "Very high";
  if (value >= 6) return "High";
  if (value >= 3) return "Moderate";
  return "Low";
}

function aqiLabel(value) {
  if (!isNumber(value)) return "No AQI data";
  if (value > 300) return "Hazardous";
  if (value > 200) return "Very unhealthy";
  if (value > 150) return "Unhealthy";
  if (value > 100) return "Sensitive";
  if (value > 50) return "Moderate";
  return "Good";
}

function rainLabel(value) {
  if (!isNumber(value)) return "No rain data";
  if (value >= 70) return "Likely";
  if (value >= 40) return "Possible";
  return "Low chance";
}

function humidityLabel(value) {
  if (!isNumber(value)) return "No humidity data";
  if (value >= 85) return "Very humid";
  if (value >= 70) return "Humid";
  return "Comfortable";
}

function uvTone(value) {
  if (!isNumber(value)) return "neutral";
  if (value >= 8) return "danger";
  if (value >= 6) return "warning";
  return "good";
}

function aqiTone(value) {
  if (!isNumber(value)) return "neutral";
  if (value > 150) return "danger";
  if (value > 100) return "warning";
  return "good";
}

function rainTone(value) {
  if (!isNumber(value)) return "neutral";
  if (value >= 70) return "danger";
  if (value >= 40) return "warning";
  return "good";
}

function humidityTone(value) {
  if (!isNumber(value)) return "neutral";
  if (value >= 85) return "warning";
  return "good";
}

function weatherTone(code) {
  if (code >= 95) return "danger";
  if (code >= 60) return "warning";
  return "good";
}

function formatTime(date) {
  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit"
  }).format(date);
}

function hourLabel(time) {
  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    hour12: true
  }).format(new Date(time));
}

function rangeFromLocalNote(note) {
  return note?.match(/NEA range:\s*([^.]*)/)?.[1] || null;
}

function formatValue(value, digits) {
  return isNumber(value) ? value.toFixed(digits) : "--";
}

function hourKey(time) {
  return toEpochHour(time);
}

function toEpochHour(time) {
  const value = typeof time === "number"
    ? (time < 1000000000000 ? time * 1000 : time)
    : Date.parse(time);
  if (!Number.isFinite(value)) return Date.now();
  const date = new Date(value);
  date.setMinutes(0, 0, 0);
  return date.getTime();
}

function isSingapore(lat, lon) {
  return lat >= 1.1 && lat <= 1.55 && lon >= 103.55 && lon <= 104.15;
}

function readableError(error) {
  return error?.message || "Request failed";
}
