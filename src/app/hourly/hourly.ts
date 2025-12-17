import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService } from '../weather-service';
import { Observable, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';
import { WeatherData } from '../weather.interfaces';
import { FormsModule } from '@angular/forms';
import { WeatherIconPipe } from '../weather-icon.pipe';

@Component({
  selector: 'app-hourly',
  imports: [CommonModule, FormsModule, WeatherIconPipe],
  templateUrl: './hourly.html',
  styleUrl: './hourly.css',
})
export class Hourly {
  weatherData$: Observable<WeatherData | null>;
  selectedDay: string = '';

  constructor(private weatherService: WeatherService) {
    this.weatherData$ = combineLatest([
      this.weatherService.weatherData$,
      this.weatherService.units$
    ]).pipe(
      map(([data, units]) => {
        if (data) {
          const convertedData = this.convertWeatherData(data, units);
          const days = this.getDays(convertedData);
          if (!this.selectedDay || !days.includes(this.selectedDay)) {
            this.selectedDay = days[0];
          }
          return convertedData;
        }
        return null;
      })
    );
  }

  getDays(data: WeatherData): string[] {
    return Object.keys(this.groupHourlyDataByDay(this.transformHourlyData(data)));
  }

  transformHourlyData(data: WeatherData) {
    return data.hourly.time.map((time, index) => {
      return {
        time: time,
        temperature_2m: data.hourly.temperature_2m[index],
        weather_code: data.hourly.weather_code[index],
      };
    });
  }

  groupHourlyDataByDay(hourlyData: any[]) {
    const groups: { [key: string]: any[] } = {};
    hourlyData.forEach(hour => {
      const date = new Date(hour.time);
      const day = date.toISOString().split('T')[0];
      if (!groups[day]) {
        groups[day] = [];
      }
      groups[day].push(hour);
    });
    return groups;
  }

  private convertWeatherData(data: WeatherData, units: 'metric' | 'imperial'): WeatherData {
    if (units === 'metric') {
      return data;
    }

    const convertedData = JSON.parse(JSON.stringify(data));

    // Convert hourly weather
    convertedData.hourly.temperature_2m = data.hourly.temperature_2m.map(this.celsiusToFahrenheit);
    convertedData.hourly.apparent_temperature = data.hourly.apparent_temperature.map(this.celsiusToFahrenheit);
    convertedData.hourly.wind_speed_10m = data.hourly.wind_speed_10m.map(this.kmhToMph);
    convertedData.hourly.precipitation = data.hourly.precipitation.map(this.mmToInches);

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
