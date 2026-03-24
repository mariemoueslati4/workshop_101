import { AbstractControl, ValidationErrors } from '@angular/forms';

export function futureDateValidator(control: AbstractControl): ValidationErrors | null {
  const raw = control.value;
  if (!raw) {
    return null;
  }

  const inputDate = new Date(raw);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  inputDate.setHours(0, 0, 0, 0);

  return inputDate > today ? null : { futureDate: true };
}
