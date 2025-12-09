import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  

  private geoLocation = 'https://geocoding-api.open-meteo.com/v1/search';
  private weatherApi:any;


 
  constructor(private http: HttpClient) { }

  searchLocation(place: any) {
    const params = new HttpParams()
    .set('name', place)
    .set('format','json')
    .set('count', '10')
    .set('language','en')

    return  this.http.get<any[]>(this.geoLocation, {params});
    
  }

  getWeatherData() {
   
      const lat = localStorage.getItem('lat');
      const lon = localStorage.getItem('lon');
      const value = localStorage.getItem('filterValue');
      console.log('filter-- ',value,lat,lon);

    if(value === 'F') {
       var tempUnit = "fahrenheit";
       var windUnit = "mph";
       var precipUnit = "inch";
    }
    else {
       var tempUnit = "celsius";
       var windUnit = "mph";
       var precipUnit = "inch";
    }
   
    console.log('tempUnit',tempUnit);
     
    this.weatherApi = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=weather_code,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&wind_speed_unit=${windUnit}&temperature_unit=${tempUnit}&precipitation_unit=${precipUnit}
`;
    return this.http.get(this.weatherApi);
  }
}
