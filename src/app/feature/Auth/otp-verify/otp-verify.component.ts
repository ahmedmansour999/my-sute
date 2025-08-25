import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { OtpComponent } from '../../../shared/components/Auth/otp/otp.component';

@Component({
  selector: 'app-otp-verify',
  imports: [CommonModule, ReactiveFormsModule, OtpComponent],
  templateUrl: './otp-verify.component.html',
  styleUrl: './otp-verify.component.css',
})
export class OtpVerifyComponent {
  code: string = '';
  onResend() {
    // TODO: hook into resend API
    console.log('Resend requested');
  }
  verify(code: string) {
    this.setOtp(code);
  }
  resetForm!: FormGroup;
  isSending!: boolean;
  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.resetForm = this.fb.group({
      otp: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
    });
  }

  onSubmit(): void {
    if (this.resetForm.valid) {
      console.log('OTP submitted:', this.resetForm.value.otp);
      // Add your login logic here
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.resetForm.controls).forEach((key) => {
      const control = this.resetForm.get(key);
      control?.markAsTouched();
    });
  }

  onOtpChange(value: string): void {
    this.code = value;
    this.setOtp(value, /*emit*/ false);
  }

  private setOtp(value: string, emit: boolean = true): void {
    const ctrl = this.resetForm.get('otp');
    ctrl?.setValue(value, { emitEvent: emit });
    ctrl?.updateValueAndValidity({ emitEvent: emit });
  }
}
