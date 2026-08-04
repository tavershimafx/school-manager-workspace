import { Component, inject, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { DialogService } from '@services/dialog-service';
import { selectEntityStatuses, selectPlansDropdown } from '../../store/management.selectors';
import { TenantServices } from '../tenant.services';
import { IKeyValue, QueryForm } from '@models/app.models';

@Component({
  selector: 'new-subscription',
  standalone: false,
  templateUrl: './new-subscription.component.html',
  styleUrl: './new-subscription.component.css'
})
export class NewSubscriptionModal implements OnInit {
  @Input() data?: any
  private readonly store = inject(Store);
  statuses = this.store.selectSignal(selectEntityStatuses)
  plansDropdown = this.store.selectSignal(selectPlansDropdown)

  schools?: IKeyValue[] | null = []
  isLoading = false
  isSubmitting = false

  planForm: FormGroup = new FormGroup({
    "schoolId": new FormControl("", Validators.compose([Validators.required])),
    "planId": new FormControl("", Validators.compose([Validators.required])),
    "status": new FormControl("", Validators.compose([Validators.required])),
    "startDate": new FormControl("", Validators.compose([Validators.required])),
    "endDate": new FormControl("", Validators.compose([Validators.required])),
  })

  constructor(private dialogService: DialogService, private tenantServices: TenantServices) {
  }

  ngOnInit(): void {
    this.getSchools()
  }

  submitSub() {
    this.isSubmitting = true
    if (this.planForm.valid) {
      this.isLoading = true

      this.planForm.disable()
      if (this.data) {
        this.tenantServices.updateSubscriptions(this.planForm.value).subscribe({
          next: res => {
            this.dialogService.showNotification("Subscription Updated", "Subscription updated successfully", "success")
            this.closeDialog(true)
          },
          error: e => {
            this.planForm.enable()
            this.isSubmitting = false
            this.isLoading = false
          }
        })
      } else {
        this.tenantServices.createSubscriptions(this.planForm.value).subscribe({
          next: res => {
            this.dialogService.showNotification("Subscription Added", "New subscription added successfully", "success")
            this.closeDialog(true)
          },
          error: e => {
            this.planForm.enable()
            this.isSubmitting = false
            this.isLoading = false
          }
        })
      }
    }
  }

  getSub() {
    if (this.data) {
      this.tenantServices.getPlan(this.data).subscribe({
        next: res => {
          this.planForm.patchValue(res)
        }
      })
    }
  }

  private getSchools() {
    let queryForm: QueryForm = new QueryForm()
    this.tenantServices.getSchools(queryForm).subscribe({
      next: res => {
        this.schools = res.items.map(x => ({key: x.id, value: x.name}))
      }
    })
  }

  closeDialog(s: boolean) {
    this.dialogService.closeDialog(s)
  }
}
