const { test, expect } = require("@playwright/test");

const START = Math.floor(Date.UTC(2026, 3, 17, 0, 0, 0) / 1000);
const HOURS = Array.from({ length: 24 }, (_, index) => START + index * 3600);
const ISO_HOURS = HOURS.map(seconds => new Date(seconds * 1000).toISOString());

test.beforeEach(async ({ page, context }) => {
  await context.grantPermissions(["geolocation"]);
  await context.setGeolocation({ latitude: 1.3521, longitude: 103.8198 });

  await page.route("https://api.open-meteo.com/v1/forecast?**", route => {
    route.fulfill({ json: openMeteoForecast([29, 30, 31], [2, 3, 61], [10, 35, 65], [4, 7, 10]) });
  });

  await page.route("https://api.open-meteo.com/v1/gfs?**", route => {
    route.fulfill({ json: openMeteoForecast([28, 30, 32], [2, 2, 61], [15, 30, 60]) });
  });

  await page.route("https://api.open-meteo.com/v1/ecmwf?**", route => {
    route.fulfill({ json: openMeteoForecast([29, 31, 32], [2, 3, 80], null) });
  });

  await page.route("https://air-quality-api.open-meteo.com/v1/air-quality?**", route => {
    route.fulfill({ json: airQualityForecast() });
  });

  await page.route("https://api.met.no/weatherapi/locationforecast/2.0/compact?**", route => {
    route.fulfill({ json: metNorwayForecast() });
  });

  await page.route("https://api-open.data.gov.sg/v2/real-time/api/twenty-four-hr-forecast", route => {
    route.fulfill({ json: singaporeForecast() });
  });

  await page.route("https://openweathermap.org/img/wn/**", route => {
    route.fulfill({
      contentType: "image/svg+xml",
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"></svg>'
    });
  });
});

test("renders blended 24-hour weather, UV, and AQI trends", async ({ page }) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));

  await page.goto("/");

  await expect(page.locator(".location-kicker")).toHaveText("SINGAPORE");
  await expect(page.getByRole("heading", { name: "Weather Can" })).toBeVisible();
  await expect(page.locator("#location")).toHaveCount(0);
  await expect(page.getByRole("navigation", { name: "Primary sections" })).toHaveCount(0);
  await expect(page.locator("#status")).toContainText("6 live sources blended");
  await expect(page.locator("#current-temp")).toContainText("29C");
  await expect(page.locator("#current-condition")).toContainText("Partly cloudy");

  await expect(page.locator(".risk-card")).toHaveCount(4);
  await expect(page.locator(".risk-card").nth(0)).toContainText("UV");
  await expect(page.locator(".risk-card").nth(1)).toContainText("Rain");
  await expect(page.locator(".risk-card").nth(2)).toContainText("Humidity");
  await expect(page.locator(".risk-card").nth(3)).toContainText("AQI");
  await expect(page.locator(".risk-card").filter({ hasText: "UV" })).toContainText("Very high");
  await expect(page.locator(".risk-card").filter({ hasText: "AQI" })).toContainText("Moderate");
  await expect(page.locator(".risk-card").filter({ hasText: "Humidity" })).toContainText("Humid");
  await expect(page.locator(".risk-card").filter({ hasText: "Rain" })).toContainText("Possible");
  await expect(page.locator("#current-meta")).toContainText("Humidity");
  await expect(page.locator("#current-meta")).toContainText("NEA 24-34C");

  await expect(page.locator("#trend-chart svg")).toHaveCount(4);
  await expect(page.locator(".metric-chart.temp")).toContainText("Temperature :-)");
  await expect(page.locator(".metric-chart.uv")).toContainText("UV :/");
  await expect(page.locator(".metric-chart.aqi")).toContainText("AQI :|");
  await expect(page.locator(".metric-chart.humidity")).toContainText("Humidity %");
  await expect(page.locator(".hour-card")).toHaveCount(24);
  await expect(page.locator(".hour-card").first().locator(".hour-time")).toContainText(/AM|PM/i);
  await expect(page.locator(".hour-card").first()).toContainText("Hum");
  await expect(page.locator(".sources-disclosure")).not.toHaveAttribute("open", "");
  await page.locator(".sources-disclosure summary").click();
  await expect(page.locator(".source-list li")).toHaveCount(6);
  await expect(page.locator(".source-list")).toContainText("Open-Meteo ECMWF");
  await expect(page.locator(".source-list")).toContainText("MET Norway");

  expect(errors).toEqual([]);
});

test("has no page-level horizontal overflow and scrollable charts on mobile", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Mobile viewport requirement");

  await page.goto("/");
  await expect(page.locator("#status")).toContainText("6 live sources blended");

  const pageMetrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth
  }));
  expect(pageMetrics.scrollWidth).toBeLessThanOrEqual(pageMetrics.clientWidth);

  const chartScrolls = page.locator(".chart-scroll");
  await expect(chartScrolls).toHaveCount(4);

  for (let index = 0; index < 4; index += 1) {
    const metrics = await chartScrolls.nth(index).evaluate(element => {
      element.scrollLeft = element.scrollWidth;
      return {
        scrollWidth: element.scrollWidth,
        clientWidth: element.clientWidth,
        scrollLeft: element.scrollLeft,
        axisValues: Array.from(element.querySelectorAll(".axis-value")).map(node => node.textContent?.trim())
      };
    });

    expect(metrics.scrollWidth).toBeGreaterThan(metrics.clientWidth);
    expect(metrics.scrollLeft).toBeGreaterThan(0);
    expect(metrics.axisValues.filter(Boolean).length).toBeGreaterThanOrEqual(3);
  }
});

test("refresh forecast reloads without layout shift", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#status")).toContainText("6 live sources blended");
  const beforeWidth = await page.locator(".app-shell").evaluate(element => element.getBoundingClientRect().width);

  const refreshRequest = page.waitForRequest(request => (
    request.url().startsWith("https://api.open-meteo.com/v1/forecast?")
  ));
  await page.getByRole("button", { name: "Refresh forecast" }).click();
  await refreshRequest;
  await expect(page.locator("#status")).toContainText("6 live sources blended");

  const afterWidth = await page.locator(".app-shell").evaluate(element => element.getBoundingClientRect().width);
  expect(Math.abs(afterWidth - beforeWidth)).toBeLessThanOrEqual(1);
});

test("uses saved forecast when live APIs are unavailable", async ({ page }) => {
  await page.addInitScript(snapshot => {
    window.localStorage.setItem("weather-trend-snapshot", JSON.stringify(snapshot));
  }, {
    lat: 1.3521,
    lon: 103.8198,
    label: "Singapore",
    updatedAt: "2026-04-17T01:00:00.000Z",
    localNote: "Saved local context",
    sources: [{ name: "Saved source", ok: true, skipped: false, count: 24 }],
    hours: HOURS.map((time, index) => ({
      time: time * 1000,
      temp: 29 + (index % 3),
      feels: 32,
      code: 2,
      condition: "Partly cloudy",
      icon: "☁",
      rainChance: 20,
      rain: 0,
      cloud: 60,
      humidity: 82,
      uv: index === 12 ? 8 : 3,
      aqi: index === 15 ? 88 : 42,
      pm25: 9,
      confidence: 100,
      sources: ["Saved source"]
    }))
  });

  await page.route("https://**/*", route => route.abort());
  await page.goto("/");

  await expect(page.locator("#status")).toContainText("Showing saved forecast");
  await expect(page.locator("#current-temp")).toContainText("29C");
  await expect(page.locator(".hour-card")).toHaveCount(24);
  await expect(page.locator(".source-list")).toContainText("Saved source");
  await expect(page.locator(".source-list")).toContainText("Live");
});

test("falls back to Singapore when navigator.geolocation is denied", async ({ page, context }) => {
  await context.clearPermissions();
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "geolocation", {
      configurable: true,
      value: {
        getCurrentPosition(success, error) {
          error({ code: 1, message: "Permission denied" });
        }
      }
    });
  });

  await page.goto("/");

  await expect(page.locator(".location-kicker")).toHaveText("SINGAPORE");
  await expect(page.locator("#location")).toHaveCount(0);
  await expect(page.locator("#status")).toContainText("live sources blended");
});

function openMeteoForecast(temps, codes, rainChance, uv) {
  return {
    hourly: {
      time: HOURS,
      temperature_2m: repeat(temps),
      apparent_temperature: repeat(temps.map(value => value + 3)),
      weather_code: repeat(codes),
      precipitation_probability: rainChance ? repeat(rainChance) : undefined,
      precipitation: repeat([0, 0.2, 1.1]),
      cloud_cover: repeat([48, 65, 80]),
      relative_humidity_2m: repeat([72, 78, 84]),
      uv_index: uv ? repeat(uv) : undefined
    }
  };
}

function airQualityForecast() {
  return {
    hourly: {
      time: HOURS,
      us_aqi: repeat([42, 56, 88]),
      pm2_5: repeat([8, 10, 13]),
      pm10: repeat([16, 20, 24]),
      uv_index: repeat([4, 7, 10])
    }
  };
}

function metNorwayForecast() {
  return {
    properties: {
      timeseries: ISO_HOURS.map((time, index) => ({
        time,
        data: {
          instant: {
            details: {
              air_temperature: 29 + (index % 3),
              relative_humidity: 76 + (index % 3),
              cloud_area_fraction: 58
            }
          },
          next_1_hours: {
            summary: { symbol_code: index % 3 === 2 ? "rainshowers_day" : "partlycloudy_day" },
            details: { precipitation_amount: index % 3 === 2 ? 1 : 0 }
          }
        }
      }))
    }
  };
}

function singaporeForecast() {
  return {
    code: 0,
    errorMsg: "",
    data: {
      records: [{
        general: {
          temperature: { low: 24, high: 34, unit: "Degrees Celsius" },
          forecast: { code: "TL", text: "Thundery Showers" }
        }
      }]
    }
  };
}

function repeat(values) {
  return Array.from({ length: 24 }, (_, index) => values[index % values.length]);
}
