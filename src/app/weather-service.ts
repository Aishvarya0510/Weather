import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, map, switchMap, take } from 'rxjs/operators';
import { WeatherData } from './weather.interfaces';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private geoLocation = 'https://geocoding-api.open-meteo.com/v1/search';

  private weatherDataSubject = new BehaviorSubject<WeatherData | null>(null);
  weatherData$ = this.weatherDataSubject.asObservable();

  private selectedPlaceSubject = new BehaviorSubject<any | null>(null);
  selectedPlace$ = this.selectedPlaceSubject.asObservable();

  private unitsSubject = new BehaviorSubject<'metric' | 'imperial'>('metric');
  units$ = this.unitsSubject.asObservable();

  constructor(private http: HttpClient) {
    this.selectedPlace$.pipe(
      switchMap(place => {
        if (place) {
          return this.fetchWeatherData(place.latitude, place.longitude);
        }
        return of(null);
      })
    ).subscribe(data => this.weatherDataSubject.next(data));
  }

  searchLocation(place: string): Observable<any[]> {
    if (!place || place.length < 2) {
      return of([]);
    }
    const params = new HttpParams()
      .set('name', place)
      .set('format', 'json')
      .set('count', '5')
      .set('language', 'en');

    return this.http.get<{ results: any[] }>(this.geoLocation, { params }).pipe(
      map(response => response.results || []),
      catchError(() => of([]))
    );
  }

  selectPlace(place: any) {
    this.selectedPlaceSubject.next(place);
  }

  toggleUnits() {
    this.units$.pipe(take(1)).subscribe(units => {
      if (units === 'metric') {
        this.unitsSubject.next('imperial');
      } else {
        this.unitsSubject.next('metric');
      }
    });
  }

  private fetchWeatherData(lat: number, lon: number): Observable<WeatherData | null> {
    const params = new HttpParams()
      .set('latitude', lat.toString())
      .set('longitude', lon.toString())
      .set('daily', 'weather_code,temperature_2m_max,temperature_2m_min')
      .set('hourly', 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,precipitation')
      .set('current', 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,precipitation')
      .set('temperature_unit', 'celsius')
      .set('wind_speed_unit', 'kmh')
      .set('precipitation_unit', 'mm');

    return this.http.get<WeatherData>('https://api.open-meteo.com/v1/forecast', { params }).pipe(
      catchError(err => {
        console.error('Error fetching weather data', err);
        return of(null);
      })
    );
  }
}
