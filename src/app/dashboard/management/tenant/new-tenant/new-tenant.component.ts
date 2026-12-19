import { Component, ElementRef, inject, Input, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { DialogService } from '@services/dialog-service';
import { TenantServices } from '../tenant.services';
import { Store } from '@ngrx/store';
import { selectEntityStatuses, selectPlansDropdown, selectSessionsDropdown, selectTerms } from '../../store/management.selectors';

@Component({
  selector: 'new-tenant',
  standalone: false,
  templateUrl: './new-tenant.component.html',
  styleUrl: './new-tenant.component.css'
})
export class NewTenantModal implements OnInit {
  private readonly store = inject(Store);
  statuses = this.store.selectSignal(selectEntityStatuses)
  terms = this.store.selectSignal(selectTerms)
  plansDropdown = this.store.selectSignal(selectPlansDropdown)
  sessions = this.store.selectSignal(selectSessionsDropdown)
  @Input() data?: any

  isLoading = false
  isSubmitting = false
  logoFile: File | null = null;
  logoPreview?: string
  @ViewChild("fileInput", { static: true }) fileInput!: ElementRef

  tenantForm: FormGroup = new FormGroup({
    "id": new FormControl(""),
    "name": new FormControl("", Validators.compose([Validators.required])),
    "abbreviation": new FormControl("", Validators.compose([Validators.required])),
    "status": new FormControl("", Validators.compose([Validators.required])),
    "superUserEmail": new FormControl("", Validators.compose([Validators.required])),
    "primaryDomain": new FormControl("", Validators.compose([Validators.required])),
    "schoolTerm": new FormControl("", Validators.compose([Validators.required])),
    "schoolYearId": new FormControl("", Validators.compose([Validators.required])),
    "address": new FormControl(""),
    "subscriptionId": new FormControl(""),
    "logoFile": new FormControl("")
  })

  constructor(private dialogService: DialogService, private tenantServices: TenantServices) {
  }

  ngOnInit(): void {
    this.getTenant()
  }

  closeDialog(s: boolean) {
    this.dialogService.closeDialog(s)
  }

  onFileDropped(files: FileList) {
    this.logoFile = files[0];
    this.logoPreview = URL.createObjectURL(this.logoFile)
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.logoFile = input.files[0];
      this.logoPreview = URL.createObjectURL(this.logoFile)
    }
  }

  openFile() {
    this.fileInput.nativeElement.click()
  }

  submitSchool() {
    this.isSubmitting = true
    if (this.tenantForm.valid) {
      this.isLoading = true
      const formData = new FormData();

      Object.keys(this.tenantForm.value).forEach(key => {
        formData.append(key, this.tenantForm.value[key]);
      })

      if(this.logoFile){
        formData.append("Logo", this.logoFile);
      }

      this.tenantForm.disable()
      if (this.data) {
        this.tenantServices.updateSchool(formData).subscribe({
          next: res => {
            this.dialogService.showNotification("School Updated", "School information updated successfully", "success")
            this.closeDialog(true)
          },
          error: e => {
            this.tenantForm.enable()
            this.isSubmitting = false
            this.isLoading = false
          }
        })
      } else {
        this.tenantServices.createSchool(formData).subscribe({
          next: res => {
            this.dialogService.showNotification("School Added", "New school added successfully", "success")
            this.closeDialog(true)
          },
          error: e => {
            this.tenantForm.enable()
            this.isSubmitting = false
            this.isLoading = false
          }
        })
      }
    }
  }

  getTenant() {
    if (this.data) {
      this.tenantServices.getSchool(this.data).subscribe({
        next: res => {
          this.tenantForm.patchValue(res)
        }
      })
    }
  }
}
