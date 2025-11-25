import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { WaitlistService, WaitlistEntry } from '../waitlist.service';

@Component({
  selector: 'app-waitlist-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './waitlist-modal.component.html',
  styleUrls: ['./waitlist-modal.component.scss']
})
export class WaitlistModalComponent {

  // ❗ Keep this path during development. Move to /src/assets for production and update path.
  public heroImage = '/mnt/data/6B5B0BBA-9371-48B6-870E-B2C1166609DC.png';

  @Output() close = new EventEmitter<void>();

  form: FormGroup;
  submitting = false;

  // Primary messages
  successMessage = '';
  errorMessage = '';

  // Backwards-compatible alias used by older templates
  get submitError(): string {
    return this.errorMessage;
  }

  varieties = ['Kesar', 'Langra', 'Banganapalli', 'Totapuri', 'Neelam'];

  constructor(private fb: FormBuilder, private waitlist: WaitlistService) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      pincode: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],
      variety: ['', Validators.required]
    });
  }

  hasErr(name: string) {
    const field = this.form.get(name);
    return !!(field?.touched && field.invalid);
  }

  closeModal() {
    this.close.emit();
  }

  async submit() {
    // reset messages
    this.errorMessage = '';
    this.successMessage = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting = true;

    const fv = this.form.value;
    const payload: WaitlistEntry = {
      name: fv.name!.trim(),
      phone: fv.phone!.trim(),
      pincode: fv.pincode!.trim(),
      variety: fv.variety!.trim()
    };

    try {
      await this.waitlist.add(payload);

      // SUCCESS: friendly message
      this.successMessage = 'Thank you for supporting us! We will contact you as soon as mango season starts.';

      // clear form
      this.form.reset();

      // auto-close after short delay
      setTimeout(() => this.closeModal(), 5000);
    } catch (err: any) {
      console.error(err);
      // err could be Error with message normalized in service
      this.errorMessage = err?.message || 'Something went wrong. Please try again later.';
    } finally {
      this.submitting = false;
    }
  }
}