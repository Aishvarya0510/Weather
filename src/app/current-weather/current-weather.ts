import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService } from '../weather-service';
import { Observable, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';
import { WeatherData } from '../weather.interfaces';
import { WeatherIconPipe } from '../weather-icon.pipe';

@Component({
  selector: 'app-current-weather',
  imports: [CommonModule, WeatherIconPipe],
  templateUrl: './current-weather.html',
  styleUrl: './current-weather.css',
})
export class CurrentWeather {
  weatherData$: Observable<WeatherData | null>;
  units$: Observable<'metric' | 'imperial'>;
  selectedPlace$: Observable<any | null>;

  constructor(private weatherService: WeatherService) {
    this.units$ = this.weatherService.units$;
    this.selectedPlace$ = this.weatherService.selectedPlace$;
    this.weatherData$ = combineLatest([
      this.weatherService.weatherData$,
      this.units$
    ]).pipe(
      map(([data, units]) => {
        if (data) {
          return this.convertWeatherData(data, units);
        }
        return null;
      })
    );
  }

  private convertWeatherData(data: WeatherData, units: 'metric' | 'imperial'): WeatherData {
    if (units === 'metric') {
      return data;
    }

    const convertedData = JSON.parse(JSON.stringify(data));

    // Convert current weather
    convertedData.current.temperature_2m = this.celsiusToFahrenheit(data.current.temperature_2m);
    convertedData.current.apparent_temperature = this.celsiusToFahrenheit(data.current.apparent_temperature);
    convertedData.current.wind_speed_10m = this.kmhToMph(data.current.wind_speed_10m);
    convertedData.current.precipitation = this.mmToInches(data.current.precipitation);

    return convertedData;
  }

  private celsiusToFahrenheit(celsius: number): number {
    return (celsius * 9 / 5) + 32;
  }

  private kmhToMph(kmh: number): number {
    return kmh * 0.621371;
  }

  private mmToInches(mm: number): number {
    return mm / 25.4;
  }
}
