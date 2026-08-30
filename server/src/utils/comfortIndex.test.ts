import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { calculateComfortIndex } from "./comfortIndex";

const idealInput = {
  temperature: 22,
  humidity: 50,
  windSpeed: 3,
  cloudiness: 30,
};

describe("calculateComfortIndex", () => {
  it("returns 100 when every parameter matches its ideal value", () => {
    assert.equal(calculateComfortIndex(idealInput), 100);
  });

  it("clamps the result to 0 when every component score reaches zero", () => {
    assert.equal(
      calculateComfortIndex({
        temperature: 80,
        humidity: 0,
        windSpeed: 40,
        cloudiness: 130,
      }),
      0
    );
  });

  it("weights temperature at 40 percent of the total score", () => {
    const score = calculateComfortIndex({
      ...idealInput,
      temperature: 32,
    });

    // Temperature score at 32°C: max(0, 100 - 10 * 5) = 50
    // 50 * 0.4 + 100 * 0.3 + 100 * 0.2 + 100 * 0.1 = 80
    assert.equal(score, 80);
  });

  it("weights humidity at 30 percent of the total score", () => {
    const score = calculateComfortIndex({
      ...idealInput,
      humidity: 0,
    });

    // Humidity score at 0%: max(0, 100 - 50 * 2) = 0
    // 100 * 0.4 + 0 * 0.3 + 100 * 0.2 + 100 * 0.1 = 70
    assert.equal(score, 70);
  });

  it("weights wind speed at 20 percent of the total score", () => {
    const score = calculateComfortIndex({
      ...idealInput,
      windSpeed: 10,
    });

    // Wind score at 10 m/s: max(0, 100 - 7 * 15) = 0
    // 100 * 0.4 + 100 * 0.3 + 0 * 0.2 + 100 * 0.1 = 80
    assert.equal(score, 80);
  });

  it("weights cloudiness at 10 percent of the total score", () => {
    const score = calculateComfortIndex({
      ...idealInput,
      cloudiness: 0,
    });

    // Cloudiness score at 0%: max(0, 100 - 30) = 70
    // 100 * 0.4 + 100 * 0.3 + 100 * 0.2 + 70 * 0.1 = 97
    assert.equal(score, 97);
  });

  it("treats temperature equally above and below the ideal value", () => {
    const warmer = calculateComfortIndex({
      ...idealInput,
      temperature: 27,
    });
    const cooler = calculateComfortIndex({
      ...idealInput,
      temperature: 17,
    });

    assert.equal(warmer, cooler);
  });

  it("rounds the weighted score to the nearest integer", () => {
    const score = calculateComfortIndex({
      temperature: 23,
      humidity: 52,
      windSpeed: 3.2,
      cloudiness: 32,
    });

    // Temperature: 100 - 1 * 5 = 95
    // Humidity: 100 - 2 * 2 = 96
    // Wind: 100 - 0.2 * 15 = 97
    // Cloudiness: 100 - 2 = 98
    // 95 * 0.4 + 96 * 0.3 + 97 * 0.2 + 98 * 0.1 = 95.8 → 96
    assert.equal(score, 96);
  });

  it("never returns a value outside 0–100", () => {
    const low = calculateComfortIndex({
      temperature: -40,
      humidity: 100,
      windSpeed: 50,
      cloudiness: 100,
    });
    const high = calculateComfortIndex(idealInput);

    assert.ok(low >= 0);
    assert.ok(high <= 100);
  });
});
