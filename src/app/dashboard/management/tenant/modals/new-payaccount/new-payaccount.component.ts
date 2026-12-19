import { Component, inject, Input, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { DialogService } from '@services/dialog-service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TenantServices } from '../../tenant.services';
import { IKeyValue } from '@models/app.models';

@Component({
  selector: 'new-payaccount',
  standalone: false,
  templateUrl: './new-payaccount.component.html',
  styleUrl: './new-payaccount.component.css'
})
export class NewPayAccountModal implements OnInit {
  @Input() data?: number

  store = inject(Store)
  isSubmitting = false
  banks: Array<IKeyValue> | null = []

  form: FormGroup = new FormGroup({
    "id": new FormControl(""),
    "accountNumber": new FormControl("", Validators.compose([Validators.required])),
    "bankId": new FormControl("", Validators.compose([Validators.required])),
    "accountName": new FormControl("", Validators.compose([Validators.required])),
  })

  constructor(private dialogService: DialogService, private tenantService: TenantServices) {
  }

  ngOnInit(): void {
    this.getBanks()
  }

  closeDialog(s: boolean) {
    this.dialogService.closeDialog(s)
  }

  confirm() {
    if (!this.form.controls["accountName"].valid) {
      if (this.form.controls["bankId"].valid && this.form.controls["accountNumber"].valid) {
        this.nameInquiry()
      }
      return
    }

    this.isSubmitting = true
    if (this.form.valid) {
      this.tenantService.createPayoutAccount(this.form.value).subscribe({
          next: res => this.dialogService.closeDialog(true)
        })
    }
  }

  nameInquiry() {
    this.tenantService.nameInquiry(this.form.value.bankId, this.form.value.accountNumber).subscribe({
      next: res => {
        this.form.patchValue({accountName: res.accountName})
      }
    })
  }

  private getBanks() {
    this.tenantService.getBanks().subscribe({
      next: res => {
        this.banks = res
      }
    })
  }
}
