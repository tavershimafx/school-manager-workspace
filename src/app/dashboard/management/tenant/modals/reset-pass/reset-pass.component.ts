import { Component, inject, Input } from '@angular/core';
import { Store } from '@ngrx/store';
import { DialogService } from '@services/dialog-service';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'reset-pass',
  standalone: false,
  templateUrl: './reset-pass.component.html',
  styleUrl: './reset-pass.component.css'
})
export class ResetPasswordModal {
  @Input() data?: { message: string, title: string }

  store = inject(Store)
  isSubmitting = false
  
  form: FormGroup = new FormGroup({
    "password": new FormControl("", Validators.compose([Validators.required])),
  })
  constructor(private dialogService: DialogService) {
  }

  closeDialog(s: boolean) {
    this.dialogService.closeDialog(s)
  }

  confirm() {
    this.isSubmitting = true
    if (this.form.valid) {
      this.dialogService.closeDialog(this.form.value.password)
    }
  }
}
