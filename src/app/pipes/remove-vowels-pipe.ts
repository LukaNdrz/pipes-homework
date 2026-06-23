import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'removeVowels',
  standalone: true
})
export class RemoveVowelsPipe implements PipeTransform {
  transform(value: string): string {
    return value.replace(/[aeiouAEIOU]/g, '');
  }
}