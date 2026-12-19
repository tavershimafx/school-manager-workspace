import { AfterViewInit, Component, inject, OnInit } from '@angular/core';
import { DeleteDialogModal } from '@modals/delete-dialog/delete-dialog.component';
import { TenantServices } from '../tenant.services';
import { DialogService } from '@services/dialog-service';
import { IAdminTab } from '@workspace/tab-context';
import { Router } from '@angular/router';
import { selfRegisterTab, WorkspaceManager } from '@workspace/tab-manager';
import { Store } from '@ngrx/store';
import { selectSessions } from '../../store/management.selectors';
import { ManagementActions } from '../../store/management.actions';
import { NewSessionModal } from '../modals/new-session/new-session.component';

@Component({
  selector: 'school-years',
  standalone: false,
  templateUrl: './school-years.component.html',
  styleUrl: './school-years.component.css'
})
export class SchoolYearsComponent implements IAdminTab, AfterViewInit, OnInit {
  private workspace = inject(WorkspaceManager);
  private readonly store = inject(Store);
  sessions = this.store.selectSignal(selectSessions)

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
    
  }

  ngAfterViewInit(): void {
    this.workspace.updateTabName(this.tabId, "Sessions")
    
  }

  executeCommand(command: string, data: any): void {

  }

  loadTabContext(): void {

  }

  newSession(id?: number){
    this.dialogService.showValueDialog(NewSessionModal, id)?.subscribe({
      next: x => {
        if (x == true) {
          this.store.dispatch(ManagementActions.reloadSessions())
        }
      }
    })
  }

  showDelete(id: string) {
    let tdl = this.sessions()?.find(n => n.id == id)
    this.dialogService.showValueDialog(DeleteDialogModal, { message: tdl?.name, title: "Delete Session" })?.subscribe({
      next: x => {
        if (x == true) {
          this.deleteSession(id)
        }
      }
    })
  }

  private deleteSession(id: any) {
    this.tenantService.deleteSession(id).subscribe({
      next: res => { this.store.dispatch(ManagementActions.reloadSessions()) }
    })
  }
}
