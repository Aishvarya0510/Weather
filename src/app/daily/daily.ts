import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService } from '../weather-service';
import { Observable, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';
import { WeatherData } from '../weather.interfaces';
import { WeatherIconPipe } from '../weather-icon.pipe';

@Component({
  selector: 'app-daily',
  imports: [CommonModule, WeatherIconPipe],
  templateUrl: './daily.html',
  styleUrl: './daily.css',
})
export class Daily {
  weatherData$: Observable<WeatherData | null>;

  constructor(private weatherService: WeatherService) {
    this.weatherData$ = combineLatest([
      this.weatherService.weatherData$,
      this.weatherService.units$
    ]).pipe(
      map(([data, units]) => {
        if (data) {
          return this.convertWeatherData(data, units);
        }
        return null;
      })
    );
  }

  transformDailyData(data: WeatherData) {
    return data.daily.time.map((time, index) => {
      return {
        time: time,
        weather_code: data.daily.weather_code[index],
        temp_max: data.daily.temperature_2m_max[index],
        temp_min: data.daily.temperature_2m_min[index]
      }
    });
  }

  private convertWeatherData(data: WeatherData, units: 'metric' | 'imperial'): WeatherData {
    if (units === 'metric') {
      return data;
    }

    const convertedData = JSON.parse(JSON.stringify(data));

    // Convert daily weather
    convertedData.daily.temperature_2m_max = data.daily.temperature_2m_max.map(this.celsiusToFahrenheit);
    convertedData.daily.temperature_2m_min = data.daily.temperature_2m_min.map(this.celsiusToFahrenheit);

    return convertedData;
  }

  private celsiusToFahrenheit(celsius: number): number {
    return (celsius * 9 / 5) + 32;
  }
}
