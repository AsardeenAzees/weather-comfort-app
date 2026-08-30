import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { calculateComfortIndex } from "./comfortIndex";

describe("calculateComfortIndex", () => {
  test("returns a high score for ideal conditions", () => {
    const score = calculateComfortIndex({
      temperature: 22,
      humidity: 50,
      windSpeed: 3,
      cloudiness: 30,
    });

    assert.equal(score, 100);
  });

  test("returns a low score for very poor conditions", () => {
    const score = calculateComfortIndex({
      temperature: 80,
      humidity: 0,
      windSpeed: 40,
      cloudiness: 100,
    });

    assert.ok(score < 10);
  });

  test("weights temperature at 40 percent of the score", () => {
    const score = calculateComfortIndex({
      temperature: 32,
      humidity: 50,
      windSpeed: 3,
      cloudiness: 30,
    });

    // 32°C is 10° from ideal, so temperature score is 50.
    // 50 * 0.4 + 100 * 0.3 + 100 * 0.2 + 100 * 0.1 = 80
    assert.equal(score, 80);
  });

  test("weights humidity, wind, and cloudiness correctly", () => {
    const humidityScore = calculateComfortIndex({
      temperature: 22,
      humidity: 0,
      windSpeed: 3,
      cloudiness: 30,
    });

    const windScore = calculateComfortIndex({
      temperature: 22,
      humidity: 50,
      windSpeed: 10,
      cloudiness: 30,
    });

    const cloudinessScore = calculateComfortIndex({
      temperature: 22,
      humidity: 50,
      windSpeed: 3,
      cloudiness: 0,
    });

    // Humidity 0% → 0 * 0.3, total 70
    // Wind 10 m/s → 0 * 0.2, total 80
    // Cloudiness 0% → 70 * 0.1, total 97
    assert.equal(humidityScore, 70);
    assert.equal(windScore, 80);
    assert.equal(cloudinessScore, 97);
  });

  test("always returns a score between 0 and 100", () => {
    const low = calculateComfortIndex({
      temperature: -40,
      humidity: 100,
      windSpeed: 50,
      cloudiness: 100,
    });

    const high = calculateComfortIndex({
      temperature: 22,
      humidity: 50,
      windSpeed: 3,
      cloudiness: 30,
    });

    assert.ok(low >= 0 && low <= 100);
    assert.ok(high >= 0 && high <= 100);
  });
});
