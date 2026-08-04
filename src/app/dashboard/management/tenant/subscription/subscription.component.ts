import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { NewSubscriptionModal } from '../new-subscription/new-subscription.component';
import { DialogService } from '@services/dialog-service';
import { QueryForm, SmartTableResult } from '@models/app.models';
import { DeleteDialogModal } from '@modals/delete-dialog/delete-dialog.component';
import { SubscriptionList } from '../tenant.models';
import { TenantServices } from '../tenant.services';
import { generateBrightColors } from '@services/utilities';

@Component({
  selector: 'subscriptions',
  standalone: false,
  templateUrl: './subscription.component.html',
  styleUrl: './subscription.component.css'
})
export class SubscriptionComponent {

  private readonly store = inject(Store);
  subResult?: SmartTableResult<SubscriptionList>
    usst: SubscriptionList[] = []
    colors: string[] = []
    queryForm: QueryForm = new QueryForm()
  
    constructor(private dialogService: DialogService, private tenantServices: TenantServices) {
  
    }
  
    ngOnInit(): void {
      this.getSubs()
    }
  
    showDelete(id: number) {
      let tdl = this.subResult?.items?.find(n => n.id == id)
      this.dialogService.showValueDialog(DeleteDialogModal, { message: `${tdl?.schoolName} ${tdl?.planName} subscription`, title: "Delete Subscription" })?.subscribe({
        next: x => {
          if (x == true) {
            this.deleteSub(id)
          }
        }
      })
    }
  
    private deleteSub(id: any) {
      this.tenantServices.deleteSubscription(id).subscribe({
        next: res => { this.getSubs() }
      })
    }
  
    changePage(page: number) {
      this.queryForm.page = page
      this.getSubs()
    }
  
    private getSubs() {
      this.tenantServices.getSubscriptions(this.queryForm).subscribe({
        next: res => {
          this.subResult = res
          this.usst = res.items
          this.colors = generateBrightColors(this.subResult.items.length)
          if (this.subResult?.items.length == 0) this.queryForm.page = 1
        },
      })
    }
  
    search(q: any) {
      if (q.query && q.query.trim() != "") {
        this.usst = this.subResult!.items.filter(n => n.schooCode.toLowerCase().includes(q.query.toLowerCase()) ||
          n.schoolName.toLowerCase().includes(q.query.toLowerCase()) || n.planName.toLowerCase().includes(q.query.toLowerCase()))
        return
      }
  
      this.usst = this.subResult?.items!
    }
  
    searchAll(q: any) {
      this.queryForm.size = q.pageSize
      this.queryForm.query = q.query
      this.queryForm.para = q.option
      this.getSubs()
    }

  addSub(id?: any) {
    this.dialogService.showValueDialog(NewSubscriptionModal, id)?.subscribe({
      next: x => {
        if (x == true) {
          this.getSubs()
        }
      }
    })
  }

}
