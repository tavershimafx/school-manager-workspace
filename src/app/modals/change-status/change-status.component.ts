import { Component, inject, Input } from '@angular/core';
import { Store } from '@ngrx/store';
import { DialogService } from '@services/dialog-service';
import { selectEntityStatuses } from '../../dashboard/management/store/management.selectors';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'change-status',
  standalone: false,
  templateUrl: './change-status.component.html',
  styleUrl: './change-status.component.css'
})
export class ChangeStatusModal {
  @Input() data?: { message: string, title: string }

  store = inject(Store)
  statuses = this.store.selectSignal(selectEntityStatuses)
  isSubmitting = false
  
  form: FormGroup = new FormGroup({
    "status": new FormControl("", Validators.compose([Validators.required])),
  })
  constructor(private dialogService: DialogService) {
  }

  closeDialog(s: boolean) {
    this.dialogService.closeDialog(s)
  }

  confirm() {
    this.isSubmitting = true
    if (this.form.valid) {
      this.dialogService.closeDialog(this.form.value.status)
    }
  }
}
