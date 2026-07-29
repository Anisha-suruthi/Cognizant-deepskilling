import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'creditLabel',
  standalone: true
})
export class CreditLabelPipe implements PipeTransform {
  /**
   * Transforms a numeric credit value into a human-readable string format.
   * Handles edge cases such as null, undefined, or 0 credits.
   * Example: 1 -> '1 Credit', 3 -> '3 Credits', 0/null -> 'No Credits'
   */
  transform(value: number | null | undefined): string {
    if (value === null || value === undefined || value === 0) {
      return 'No Credits';
    }
    if (value === 1) {
      return '1 Credit';
    }
    return `${value} Credits`;
  }
}
