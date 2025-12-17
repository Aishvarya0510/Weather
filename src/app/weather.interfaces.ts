export interface WeatherData {
    latitude: number;
    longitude: number;
    generationtime_ms: number;
    utc_offset_seconds: number;
    timezone: string;
    timezone_abbreviation: string;
    elevation: number;
    current_units: Units;
    current: CurrentWeather;
    hourly_units: Units;
    hourly: HourlyWeather;
    daily_units: DailyUnits;
    daily: DailyWeather;
  }

  export interface Units {
    time: string;
    interval?: string;
    temperature_2m: string;
    relative_humidity_2m?: string;
    apparent_temperature?: string;
    weather_code: string;
    wind_speed_10m?: string;
    precipitation?: string;
  }

  export interface CurrentWeather {
    time: string;
    interval: number;
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    weather_code: number;
    wind_speed_10m: number;
    precipitation: number;
  }

  export interface HourlyWeather {
    time: string[];
    temperature_2m: number[];
    relative_humidity_2m: number[];
    apparent_temperature: number[];
    weather_code: number[];
    wind_speed_10m: number[];
    precipitation: number[];
  }

  export interface DailyUnits {
    time: string;
    weather_code: string;
    temperature_2m_max: string;
    temperature_2m_min: string;
  }

  export interface DailyWeather {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  }
