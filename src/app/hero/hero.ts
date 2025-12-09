import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { WeatherService } from '../weather-service';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, map, switchMap, takeUntil } from 'rxjs/operators';
@Component({
  selector: 'app-hero',
  imports: [CommonModule,FormsModule],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class HeroComponent implements OnInit, OnDestroy {

  weatherData: any;
  locations: any = [] = [];
  searchText = '';
  showNotFound: boolean = false;
  private searchSubject = new Subject<string>();
  private destroy$ = new Subject<void>();

  @ViewChild('dropdown') dropdown!: ElementRef;

  constructor(private weatherService: WeatherService) {}

  ngOnInit(): void {
    this.searchSubject.pipe(
      debounceTime(100), // Waits 100ms after the user stops typing before making API calls 
      distinctUntilChanged(), //Skips duplicate search terms
      switchMap(text => this.weatherService.searchLocation(text)),
      map((data: any) => this.extractLocationInfo(data?.results)),
      takeUntil(this.destroy$)  
      ).subscribe((locationInfo: any) => {
        this.locations = locationInfo || [];
        this.showNotFound = this.locations.length === 0 && this.searchText.length >= 2;
      })
  }

extractLocationInfo(locations: any[]): any[] {
  if(!locations || locations.length === 0) {
    return [];
  }
  return  locations.map((location: any) => ({
      id: location.id,
      city: location.name,
      state: location.admin1,
      country: location.country,
      latitude:location.latitude,
      longitude:location.longitude
  }));
}
  onSearch(text: any): void {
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
  
 selectLocation(location: any): void {
    this.searchText = location.city;
    this.locations = [];
    this.showNotFound = false;
    localStorage.setItem('lat',location.latitude);
    localStorage.setItem('lon',location.longitude);
 }

  getWeatherApiData(): void {
    this.weatherService.getWeatherData().subscribe({
      next: (weatherData:any) => {
          this.weatherData = weatherData;
          console.log(this.weatherData);
      },
      error: (err) => console.error('Error', err)
    });
   }
   ngOnDestroy(): void {
    this.destroy$.next();
   }
}
