import { AfterViewInit, Component, inject, OnInit } from '@angular/core';
import { DeleteDialogModal } from '@modals/delete-dialog/delete-dialog.component';
import { TenantServices } from '../tenant.services';
import { DialogService } from '@services/dialog-service';
import { PayoutAccountDto, SubPlanForm } from '../tenant.models';
import { IAdminTab } from '@workspace/tab-context';
import { Router } from '@angular/router';
import { selfRegisterTab, WorkspaceManager } from '@workspace/tab-manager';
import { Store } from '@ngrx/store';
import { selectSubPlans } from '../../store/management.selectors';
import { ManagementActions } from '../../store/management.actions';
import { Actions, ofType } from '@ngrx/effects';
import { QueryForm, SmartTableResult } from '@models/app.models';
import { NewPayAccountModal } from '../modals/new-payaccount/new-payaccount.component';
import { ConfirmSubmitModal } from '@modals/confirm-submit/confirm-submit.component';

@Component({
  selector: 'payout-accounts',
  standalone: false,
  templateUrl: './payout-accounts.component.html',
  styleUrl: './payout-accounts.component.css'
})
export class PayoutAccountsComponent implements IAdminTab, AfterViewInit, OnInit {
  private workspace = inject(WorkspaceManager);
  private readonly store = inject(Store);
  private actions$ = inject(Actions)

  accountResult?: SmartTableResult<PayoutAccountDto>
  ssd: PayoutAccountDto[] = []

  queryForm: QueryForm = new QueryForm()

  name: string = "Payment Accounts"
  tabId: number
  data?: any
  route: string
  isActive: boolean;

  constructor(private router: Router, private dialogService: DialogService, private tenantService: TenantServices) {

    const nav = this.router.currentNavigation();
    this.route = nav?.extras.state?.['route'];
    this.tabId = nav?.extras.state?.['tabId'];
    this.isActive = nav?.extras.state?.['isActive'];
    this.name = nav?.extras.state?.['name'];
    this.data = nav?.extras.state?.['data'];
    selfRegisterTab(this);
  }

  ngOnInit(): void {
    this.getAccounts()
  }

  ngAfterViewInit(): void {
    this.workspace.updateTabName(this.tabId, "Payment Accounts")
    
  }

  executeCommand(command: string, data: any): void {

  }

  loadTabContext(): void {

  }

  newAccount(){
    this.dialogService.showDialog(NewPayAccountModal)?.subscribe({
      next: x => {
        if (x == true) {
            this.getAccounts()
        }
      }
    })
  }

  showEdit(name: string, id: number, enable: boolean) {
    let msg = `You are about to ${enable? 'suspend' : 'enable'} the payment account: ${name}`
    this.dialogService.showValueDialog(ConfirmSubmitModal, { message: msg, title: "Change Account Status" })?.subscribe({
      next: x => {
        if (x == true) {
          this.changeStatus(id, enable)
        }
      }
    })
  }

  private changeStatus(id: number, enable: boolean) {
    this.tenantService.changePayoutAccountStatus(id, enable).subscribe({
        next: res =>{
            this.getAccounts()
        }
    })
  }

  changePage(page: number) {
    this.queryForm.page = page
    this.getAccounts()
  }

  search(q: any) {
    if (q.query && q.query.trim() != "") {
      this.ssd = this.accountResult!.items.filter(n => n.accountName.toLowerCase().includes(q.query.toLowerCase()) ||
        n.accountNumber.toString().includes(q.query.toLowerCase()) || n.bankName.toString().includes(q.query.toLowerCase()))

      return
    }

    this.ssd = this.accountResult?.items!
  }

  searchAll(q: any) {
    this.queryForm.size = q.pageSize
    this.queryForm.query = q.query
    this.queryForm.para = q.option
    this.getAccounts()
  }

  private getAccounts() {
    this.tenantService.getPayoutAccounts(this.queryForm).subscribe({
      next: res => {
        this.accountResult = res
        this.ssd = this.accountResult?.items!
      }
    })
  }
}
