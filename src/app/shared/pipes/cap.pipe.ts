import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'cap'
})
export class CapPipe implements PipeTransform {

  transform(value: string, ...args: any[]): string {
    return value.toUpperCase();
  }

}
