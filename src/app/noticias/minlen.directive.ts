import { Directive, Input } from "@angular/core";
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from "@angular/forms";

@Directive({
  selector: "[minlen]",
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: MinLenDirective,
      multi: true
    }
  ]
})
export class MinLenDirective implements Validator {
  @Input() minlen = "4";

  validate(control: AbstractControl): ValidationErrors | null {
    const valor = (control.value ?? "").toString().trim();
    if (!valor) {
      return null;
    }
    const minimo = Number(this.minlen) || 4;
    return valor.length >= minimo ? null : { minlen: { requiredLength: minimo, actualLength: valor.length } };
  }
}
