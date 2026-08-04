import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { DialogService } from '@services/dialog-service';
import { NewTenantModal } from '../new-tenant/new-tenant.component';
import { QueryForm, SmartTableResult } from '@models/app.models';
import { TenantServices } from '../tenant.services';
import { SchoolListDto } from '../tenant.models';
import { DeleteDialogModal } from '@modals/delete-dialog/delete-dialog.component';
import { ChangeStatusModal } from '@modals/change-status/change-status.component';
import { ResetPasswordModal } from '../modals/reset-pass/reset-pass.component';

@Component({
  selector: 'tenants',
  standalone: false,
  templateUrl: './tenants.component.html',
  styleUrl: './tenants.component.css'
})
export class TenantsComponent {

  private readonly store = inject(Store);

  schResult?: SmartTableResult<SchoolListDto>
  usst: SchoolListDto[] = []

  queryForm: QueryForm = new QueryForm()

  constructor(private dialogService: DialogService, private tenantService: TenantServices) {

  }

  ngOnInit(): void {
    this.getSchools()
  }

  showDelete(id: string) {
    let tdl = this.schResult?.items?.find(n => n.id == id)
    this.dialogService.showValueDialog(DeleteDialogModal, { message: tdl?.name, title: "Delete School" })?.subscribe({
      next: x => {
        if (x == true) {
          this.deleteSchool(id)
        }
      }
    })
  }

  private deleteSchool(id: any) {
    this.tenantService.deleteSchool(id).subscribe({
      next: res => { this.getSchools() }
    })
  }

  changePage(page: number) {
    this.queryForm.page = page
    this.getSchools()
  }

  private getSchools() {
    this.tenantService.getSchools(this.queryForm).subscribe({
      next: res => {
        this.schResult = res
        this.usst = res.items

        if (this.schResult?.items.length == 0) this.queryForm.page = 1
      },
    })
  }

  search(q: any) {
    if (q.query && q.query.trim() != "") {
      this.usst = this.schResult!.items.filter(n => n.name.toLowerCase().includes(q.query.toLowerCase()) ||
        n.abbreviation.toLowerCase().includes(q.query.toLowerCase()) || n.shortCode.toLowerCase().includes(q.query.toLowerCase()))
      return
    }

    this.usst = this.schResult?.items!
  }

  searchAll(q: any) {
    this.queryForm.size = q.pageSize
    this.queryForm.query = q.query
    this.queryForm.para = q.option
    this.getSchools()
  }

  newSchool(id?: any) {
    this.dialogService.showValueDialog(NewTenantModal, id)?.subscribe({
      next: x => {
        if (x == true) {
          this.getSchools()
        }
      }
    })
  }

  resetSuperPass(id?: any) {
    this.dialogService.showValueDialog(ResetPasswordModal, { title: "Reset Super Password" })?.subscribe({
      next: x => {
        if (x != false) {
          this.tenantService.resetSuperPass({id: id, password: x}).subscribe({
            next: res => {
              this.dialogService.showNotification("Reset Successful", "Password reset successfully", "success")
            }
          })
        }
      }
    })
  }

  changeStatus(id?: any) {
    this.dialogService.showValueDialog(ChangeStatusModal, { title: "Change School Status" })?.subscribe({
      next: x => {
        if (x != false) {
          this.tenantService.changeStatus(id, x).subscribe({
            next: res => {
              this.getSchools()
            }
          })
        }
      }
    })
  }
}
