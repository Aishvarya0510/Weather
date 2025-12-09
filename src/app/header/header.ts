import { Component } from '@angular/core';
import { WeatherService } from '../weather-service';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  filterUnit: any;
  weatherData: any;
   geoData?: any;
   searchValue: any;
  constructor(private weatherService: WeatherService) {}

  ngOnInit() {
       localStorage.setItem('filterValue','C');
    this.weatherService.searchLocation('los angels, ca');
  }
  onUnitChange(event: Event) {
   this.filterUnit = (event.target as HTMLSelectElement).value;  
   localStorage.setItem('filterValue',this.filterUnit);
   this.weatherService.searchLocation('los angels, ca');
    this.getWeatherApiData();
  }
  
   getWeatherApiData() {
    this.weatherService.getWeatherData().subscribe({
      next: (weatherData:any) => {
          this.weatherData = weatherData;
          console.log(this.weatherData);
      },
      error: (err) => console.error('Error', err)
    });
   }
}
