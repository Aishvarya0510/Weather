import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'weatherIcon',
  standalone: true,
})
export class WeatherIconPipe implements PipeTransform {
  transform(value: number | undefined | null): string {
    if (value === null || typeof value === 'undefined') {
      return '../../assets/images/icon-sunny.webp';
    }
    if (value === 0) {
      return '../../assets/images/icon-sunny.webp';
    } else if (value >= 1 && value <= 3) {
      return '../../assets/images/icon-cloudy.webp';
    } else if (value >= 45 && value <= 48) {
      return '../../assets/images/icon-fog.webp';
    } else if (
      (value >= 51 && value <= 67) ||
      (value >= 80 && value <= 82)
    ) {
      return '../../assets/images/icon-rain.webp';
    } else if (
      (value >= 71 && value <= 77) ||
      (value >= 85 && value <= 86)
    ) {
      return '../../assets/images/icon-snow.webp';
    } else if (value >= 95 && value <= 99) {
      return '../../assets/images/icon-thunderstorm.webp';
    }
    return '../../assets/images/icon-sunny.webp';
  }
}
