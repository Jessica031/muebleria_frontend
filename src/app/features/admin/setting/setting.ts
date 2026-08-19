import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';

import { TabsModule } from 'primeng/tabs';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { InputText } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ToggleSwitchModule } from 'primeng/toggleswitch';

// Validador custom: confirma que 'newPassword' y 'confirmPassword' coincidan
function passwordsMatchValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const newPassword = control.get('newPassword')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;
    return newPassword && confirmPassword && newPassword !== confirmPassword
      ? { mismatch: true }
      : null;
  };
}

@Component({
  selector: 'app-setting',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TabsModule,
    ButtonModule,
    SelectModule,
    InputText,
    PasswordModule,
    ToggleSwitchModule,
  ],
  templateUrl: './setting.html',
})
export class SettingsComponent {
  private fb = inject(FormBuilder);

  logoPreviewUrl: string | null = null;

  currencyOptions = [
    { label: 'Peso Argentino (ARS)', value: 'ARS' },
    { label: 'Dólar (USD)', value: 'USD' },
  ];

  languageOptions = [
    { label: 'Español', value: 'es' },
    { label: 'Inglés', value: 'en' },
  ];

  // TODO: precargar con datos reales desde un SettingsService
  generalForm = this.fb.group({
    storeName: ['Dream House Decor', [Validators.required, Validators.minLength(2)]],
    contactEmail: ['', [Validators.required, Validators.email]],
    currency: ['ARS', Validators.required],
    language: ['es', Validators.required],
    logoFile: [null as File | null],
  });

  notifications = {
    lowStock: true,
    newOrders: true,
    weeklySummary: false,
  };

  passwordForm = this.fb.group(
    {
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
    },
    { validators: passwordsMatchValidator() }
  );

  onLogoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    this.generalForm.patchValue({ logoFile: file });

    const reader = new FileReader();
    reader.onload = () => (this.logoPreviewUrl = reader.result as string);
    reader.readAsDataURL(file);
  }

  onSaveGeneral(): void {
    if (this.generalForm.invalid) {
      this.generalForm.markAllAsTouched();
      return;
    }
    // TODO: this.settingsService.saveGeneral(this.generalForm.value)
    console.log('Guardar configuración general', this.generalForm.value);
  }

  onSaveNotifications(): void {
    // TODO: this.settingsService.saveNotifications(this.notifications)
    console.log('Guardar preferencias de notificación', this.notifications);
  }

  onChangePassword(): void {
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }
    // TODO: this.authService.changePassword(this.passwordForm.value)
    console.log('Cambiar contraseña');
    this.passwordForm.reset();
  }
}