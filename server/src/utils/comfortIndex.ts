interface ComfortInput {
  temperature: number;
  humidity: number;
  windSpeed: number;
  cloudiness: number;
  visibility: number;
}

// Temperature is the biggest factor because it has the strongest
// impact on how comfortable the weather feels.
function calculateTemperatureScore(temperature: number): number {
  const idealTemperature = 22;
  const difference = Math.abs(temperature - idealTemperature);

  return Math.max(0, 100 - difference);
}

// We consider around 50% humidity to be the most comfortable.
// The further it moves away from 50%, the lower the score becomes.
function calculateHumidityScore(humidity: number): number {
  const idealHumidity = 50;
  const difference = Math.abs(humidity - idealHumidity);

  return Math.max(0, 100 - difference);
}

// A light wind is generally more comfortable than very strong wind.
// Around 3 m/s is treated as our comfortable point.
function calculateWindScore(windSpeed: number): number {
  const idealWindSpeed = 3;
  const difference = Math.abs(windSpeed - idealWindSpeed);

  return Math.max(0, 100 - difference);
}

// We use 30% cloudiness as the preferred level.
// Too much or too little cloudiness reduces the score slightly.
function calculateCloudinessScore(cloudiness: number): number {
  const idealCloudiness = 30;
  const difference = Math.abs(cloudiness - idealCloudiness);

  return Math.max(0, 100 - difference);
}

// Good visibility makes outdoor conditions more pleasant,
// so we also include visibility in the overall comfort calculation.
// Visibility from the weather API is expected to be in meters.
function calculateVisibilityScore(visibility: number): number {
  const idealVisibility = 10000; // 10 km
  const difference = Math.abs(visibility - idealVisibility);

  // Convert the visibility difference into a 0–100 score.
  // A 10 km visibility is treated as the ideal condition.
  return Math.max(0, 100 - difference / 100);
}

export function calculateComfortIndex(input: ComfortInput): number {
  // First, calculate an individual score for each weather condition.
  const temperatureScore = calculateTemperatureScore(input.temperature);
  const humidityScore = calculateHumidityScore(input.humidity);
  const windScore = calculateWindScore(input.windSpeed);
  const cloudinessScore = calculateCloudinessScore(input.cloudiness);
  const visibilityScore = calculateVisibilityScore(input.visibility);

  // Each condition has a different level of influence on the final
  // comfort score. Temperature has the highest weight.
  const score =
    temperatureScore * 0.35 + // 35% - temperature
    humidityScore * 0.25 + // 25% - humidity
    windScore * 0.20 + // 20% - wind
    cloudinessScore * 0.10 + // 10% - cloudiness
    visibilityScore * 0.10; // 10% - visibility

  // Finally, keep the result between 0 and 100 and round it
  // so the dashboard can display a clean whole-number score.
  return Math.round(Math.min(100, Math.max(0, score)));
}