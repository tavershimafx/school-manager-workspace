import { Component, inject, Input, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { DialogService } from '@services/dialog-service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TenantServices } from '../../tenant.services';

@Component({
  selector: 'new-session',
  standalone: false,
  templateUrl: './new-session.component.html',
  styleUrl: './new-session.component.css'
})
export class NewSessionModal implements OnInit {
  @Input() data?: number

  store = inject(Store)
  isSubmitting = false

  form: FormGroup = new FormGroup({
    "id": new FormControl("0"),
    "name": new FormControl("", Validators.compose([Validators.required])),
  })

  constructor(private dialogService: DialogService, private tenantService: TenantServices) {
  }

  ngOnInit(): void {
    this.getSession()
  }

  closeDialog(s: boolean) {
    this.dialogService.closeDialog(s)
  }

  confirm() {
    this.isSubmitting = true
    if (this.form.valid) {
      if (this.data) {
        this.tenantService.updateSession(this.form.value).subscribe({
          next: res => this.dialogService.closeDialog(true)
        })
      } else {
        this.tenantService.addSession(this.form.value).subscribe({
          next: res => this.dialogService.closeDialog(true)
        })
      }
    }
  }

  getSession() {
    if (this.data) {
      this.tenantService.findSession(this.data).subscribe({
        next: res => this.form.patchValue(res)
      })
    }
  }
}
