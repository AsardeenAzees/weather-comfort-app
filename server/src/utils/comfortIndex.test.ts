import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { calculateComfortIndex } from "./comfortIndex";

describe("calculateComfortIndex", () => {
  test("returns a high score for ideal weather conditions", () => {
    const score = calculateComfortIndex({
      temperature: 22,
      humidity: 50,
      windSpeed: 3,
      cloudiness: 30,
      visibility: 10000,
    });

    // All weather conditions are at their ideal values,
    // so every individual score should be 100.
    assert.equal(score, 100);
  });

  test("returns a low score when weather conditions are very poor", () => {
    const score = calculateComfortIndex({
      temperature: 122,
      humidity: 0,
      windSpeed: 103,
      cloudiness: 100,
      visibility: 0,
    });

    // The overall score should remain low when several
    // weather conditions are far away from their ideal values.
    assert.ok(score < 20);
  });

  test("gives temperature the highest weight at 35 percent", () => {
    const score = calculateComfortIndex({
      temperature: 32,
      humidity: 50,
      windSpeed: 3,
      cloudiness: 30,
      visibility: 10000,
    });

    // 32°C is 10°C away from the ideal 22°C.
    // Temperature score = 100 - 10 = 90.
    //
    // 90 * 0.35 = 31.5
    // 100 * 0.25 = 25
    // 100 * 0.20 = 20
    // 100 * 0.10 = 10
    // 100 * 0.10 = 10
    //
    // Total = 96.5 → rounded to 97.
    assert.equal(score, 97);
  });

  test("weights humidity correctly at 25 percent", () => {
    const score = calculateComfortIndex({
      temperature: 22,
      humidity: 0,
      windSpeed: 3,
      cloudiness: 30,
      visibility: 10000,
    });

    // Humidity 0% is 50 points away from the ideal 50%.
    // Humidity score = 50.
    //
    // 100 * 0.35 = 35
    // 50 * 0.25 = 12.5
    // 100 * 0.20 = 20
    // 100 * 0.10 = 10
    // 100 * 0.10 = 10
    //
    // Total = 87.5 → rounded to 88.
    assert.equal(score, 88);
  });

  test("weights wind speed correctly at 20 percent", () => {
    const score = calculateComfortIndex({
      temperature: 22,
      humidity: 50,
      windSpeed: 10,
      cloudiness: 30,
      visibility: 10000,
    });

    // Wind speed 10 m/s is 7 m/s away from the ideal 3 m/s.
    // Wind score = 100 - 7 = 93.
    //
    // 100 * 0.35 = 35
    // 100 * 0.25 = 25
    // 93 * 0.20 = 18.6
    // 100 * 0.10 = 10
    // 100 * 0.10 = 10
    //
    // Total = 98.6 → rounded to 99.
    assert.equal(score, 99);
  });

  test("weights cloudiness correctly at 10 percent", () => {
    const score = calculateComfortIndex({
      temperature: 22,
      humidity: 50,
      windSpeed: 3,
      cloudiness: 0,
      visibility: 10000,
    });

    // Cloudiness 0% is 30 points away from the ideal 30%.
    // Cloudiness score = 70.
    //
    // 100 * 0.35 = 35
    // 100 * 0.25 = 25
    // 100 * 0.20 = 20
    // 70 * 0.10 = 7
    // 100 * 0.10 = 10
    //
    // Total = 97.
    assert.equal(score, 97);
  });

  test("includes visibility in the comfort calculation at 10 percent", () => {
    const score = calculateComfortIndex({
      temperature: 22,
      humidity: 50,
      windSpeed: 3,
      cloudiness: 30,
      visibility: 5000,
    });

    // 5,000m visibility is 5,000m away from the ideal 10,000m.
    // Using the visibility formula:
    //
    // Visibility score = 100 - (5000 / 100)
    //                  = 50
    //
    // The other four conditions are ideal and score 100.
    //
    // 100 * 0.35 = 35
    // 100 * 0.25 = 25
    // 100 * 0.20 = 20
    // 100 * 0.10 = 10
    // 50  * 0.10 = 5
    //
    // Total = 95.
    assert.equal(score, 95);
  });

  test("returns a lower score when visibility becomes poor", () => {
    const goodVisibility = calculateComfortIndex({
      temperature: 22,
      humidity: 50,
      windSpeed: 3,
      cloudiness: 30,
      visibility: 10000,
    });

    const poorVisibility = calculateComfortIndex({
      temperature: 22,
      humidity: 50,
      windSpeed: 3,
      cloudiness: 30,
      visibility: 1000,
    });

    // Everything except visibility remains ideal.
    // Lower visibility should therefore reduce the final score.
    assert.ok(poorVisibility < goodVisibility);
  });

  test("always keeps the comfort score between 0 and 100", () => {
    const low = calculateComfortIndex({
      temperature: -40,
      humidity: 100,
      windSpeed: 50,
      cloudiness: 100,
      visibility: 0,
    });

    const high = calculateComfortIndex({
      temperature: 22,
      humidity: 50,
      windSpeed: 3,
      cloudiness: 30,
      visibility: 10000,
    });

    // The comfort index should never go below 0
    // or above 100 regardless of the input values.
    assert.ok(low >= 0 && low <= 100);
    assert.ok(high >= 0 && high <= 100);
  });
});