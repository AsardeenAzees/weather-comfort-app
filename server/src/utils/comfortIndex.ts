interface ComfortInput {
  temperature: number;
  humidity: number;
  windSpeed: number;
  cloudiness: number;
}

function calculateTemperatureScore(temperature: number): number {
  const idealTemperature = 22;

  const difference = Math.abs(temperature - idealTemperature);

  return Math.max(0, 100 - difference * 5);
}

function calculateHumidityScore(humidity: number): number {
  const idealHumidity = 50;

  const difference = Math.abs(humidity - idealHumidity);

  return Math.max(0, 100 - difference * 2);
}

function calculateWindScore(windSpeed: number): number {
  const idealWindSpeed = 3;

  const difference = Math.abs(windSpeed - idealWindSpeed);

  return Math.max(0, 100 - difference * 15);
}

function calculateCloudinessScore(cloudiness: number): number {
  const idealCloudiness = 30;

  const difference = Math.abs(cloudiness - idealCloudiness);

  return Math.max(0, 100 - difference);
}

export function calculateComfortIndex(input: ComfortInput): number {
  const temperatureScore = calculateTemperatureScore(input.temperature);
  const humidityScore = calculateHumidityScore(input.humidity);
  const windScore = calculateWindScore(input.windSpeed);
  const cloudinessScore = calculateCloudinessScore(input.cloudiness);

  const score =
    temperatureScore * 0.4 +
    humidityScore * 0.3 +
    windScore * 0.2 +
    cloudinessScore * 0.1;

  return Math.round(Math.min(100, Math.max(0, score)));
}