import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { ForgetPasswordComponent } from './forget-password/forget-password.component';
import { OtpVerifyComponent } from './otp-verify/otp-verify.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';

export const authRoutes: Routes = [
  {
    path: 'login',
    component: LoginComponent,
    title: 'Login',
  },
  {
    path: 'forget-password',
    component: ForgetPasswordComponent,
    title: 'Forget Password',
  },
  {
    path: 'otp-verify',
    component: OtpVerifyComponent,
    title: 'OTP Verification',
  },
  {
    path: 'reset-password',
    component: ResetPasswordComponent,
    title: 'Reset Password',
  },
];
