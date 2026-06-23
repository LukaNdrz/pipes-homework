import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'firstLastCap',
  standalone: true
})
export class FirstLastCapPipe implements PipeTransform {
  transform(value: string): string {
    return value.split(' ').map(word => {
      if (word.length <= 1) return word.toUpperCase();
      return word[0].toUpperCase() + word.slice(1, -1) + word[word.length - 1].toUpperCase();
    }).join(' ');
  }
}