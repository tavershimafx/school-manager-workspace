import { AfterViewInit, Component, inject, OnInit } from '@angular/core';
import { DeleteDialogModal } from '@modals/delete-dialog/delete-dialog.component';
import { TenantServices } from '../tenant.services';
import { DialogService } from '@services/dialog-service';
import { SubPlanForm } from '../tenant.models';
import { IAdminTab } from '@workspace/tab-context';
import { Router } from '@angular/router';
import { selfRegisterTab, WorkspaceManager } from '@workspace/tab-manager';
import { Store } from '@ngrx/store';
import { selectSubPlans } from '../../store/management.selectors';
import { ManagementActions } from '../../store/management.actions';
import { Actions, ofType } from '@ngrx/effects';

@Component({
  selector: 'sub-plans',
  standalone: false,
  templateUrl: './sub-plans.component.html',
  styleUrl: './sub-plans.component.css'
})
export class SubPlansComponent implements IAdminTab, AfterViewInit, OnInit {
  private workspace = inject(WorkspaceManager);
  private readonly store = inject(Store);
  private actions$ = inject(Actions)
  plans = this.store.selectSignal(selectSubPlans)

  usst?:SubPlanForm[] | null = this.plans()
  q = ""

  name: string = "Dashboard"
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
    // if(this.plans()){
    //   this.usst = this.plans()
    // }else{
    //   this.actions$.pipe(ofType(ManagementActions.subPlansLoaded)).subscribe(x => {
    //     this.usst = this.plans()
    //   })
    // }
  }

  ngAfterViewInit(): void {
    this.workspace.updateTabName(this.tabId, "Plans")
    // if(this.data){
    //   this.planResult = this.data
    //   this.usst = this.planResult
    // }else{
    //   this.getPlans()
    //   this.workspace.updateTabName(this.tabId, "Plans")
    // }
  }

  executeCommand(command: string, data: any): void {

  }

  loadTabContext(): void {

  }

  showDelete(id: string) {
    let tdl = this.plans()?.find(n => n.id == id)
    this.dialogService.showValueDialog(DeleteDialogModal, { message: tdl?.name, title: "Delete Plan" })?.subscribe({
      next: x => {
        if (x == true) {
          this.deletePlan(id)
        }
      }
    })
  }

  private deletePlan(id: any) {
    this.tenantService.deletePlan(id).subscribe({
      next: res => { this.store.dispatch(ManagementActions.reloadSubPlans()) }
    })
  }

  search(q: any) {
    if (q && q.trim() != "") {
      this.usst = this.plans()!.filter(n => n.name.toLowerCase().includes(q.toLowerCase()) ||
        n.status.toLowerCase().includes(q.toLowerCase()))
      return
    }

    this.usst = this.plans()
  }
}
