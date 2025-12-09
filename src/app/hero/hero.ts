import { Component, ElementRef, ViewChild } from '@angular/core';
import { WeatherService } from '../weather-service';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, map, switchMap } from 'rxjs/operators';
@Component({
  selector: 'app-hero',
  imports: [CommonModule,FormsModule],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {

  geoData?: any;
  searchValue: any;
  lat:any;
  lon:any;
  weatherData: any;
  locations: any = [];
  searchText = '';
  showNotFound: boolean = false;
  private searchSubject = new Subject<string>();
  @ViewChild('dropdown') dropdown!: ElementRef;

  constructor(private weatherService: WeatherService) {}

  ngOnInit() {
    this.searchSubject.pipe(
      debounceTime(100),
      distinctUntilChanged(),
      switchMap(text => this.weatherService.searchLocation(text)),
      map((data: any) => this.extractLocationInfo(data?.results))
      ).subscribe((locationInfo: any) => {
        this.locations = locationInfo || [];
        this.showNotFound = this.locations.length === 0 && this.searchText.length >= 2;
      })
  }

extractLocationInfo(locations: any[]): any[] {
  return locations && locations.map((location: any) => ({
      city: location.name,
      state: location.admin1,
      country: location.country,
      latitude:location.latitude,
      longitude:location.longitude
  }));
}
  onSearch(text: any) {
    this.searchText = text;
    console.log('Searching for:', text);

    if(text.length < 2) {
      this.locations = [];
      this.showNotFound = false;
      return;
    }
    this.searchSubject.next(text);

         // this.getWeatherApiData();
  }
  
 selectLocation(item: any) {
    this.searchText = item.city;
    this.locations = [];
    this.showNotFound = false;
 }
 trackByFn(index: number, item: any) {
    return item.place_id ?? index;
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
