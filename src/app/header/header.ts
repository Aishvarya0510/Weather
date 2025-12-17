import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService } from '../weather-service';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  imports: [CommonModule, FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  searchTerm: string = '';
  searchResults: any[] = [];
  showResults: boolean = false;
  private searchSubject = new Subject<string>();

  constructor(public weatherService: WeatherService) {}

  ngOnInit() {
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(term => this.weatherService.searchLocation(term))
    ).subscribe(results => {
      this.searchResults = results;
      this.showResults = true;
    });
  }

  search() {
    if (this.searchTerm) {
      this.searchSubject.next(this.searchTerm);
    } else {
      this.searchResults = [];
      this.showResults = false;
    }
  }

  selectPlace(place: any) {
    this.weatherService.selectPlace(place);
    this.searchTerm = '';
    this.showResults = false;
  }

  toggleUnits() {
    this.weatherService.toggleUnits();
  }
}
