import fs from "fs";
import path from "path";

interface City {
  CityCode: string;
  CityName: string;
  Temp: string;
  Status: string;
}

interface CitiesFile {
  List: City[];
}

export function getCityIds(): string[] {
  const filePath = path.resolve(process.cwd(), "../cities.json");

  const fileContent = fs.readFileSync(filePath, "utf-8");

  const cities: CitiesFile = JSON.parse(fileContent);

  return cities.List.map((city) => city.CityCode);
}