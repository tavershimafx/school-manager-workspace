import { Component, inject, OnInit } from '@angular/core';
import { QueryForm, SmartTableResult } from '@models/app.models';
import { AdministrationState } from '../store/administration.reducers';
import { Store } from '@ngrx/store';
import { selectLogOptions } from '../store/administration.selectors';
import { AdministrationServices } from '../administration.services';
import { AdministrationActions } from '../store/administration.actions';
import { IAuditLog } from '../administration.models';

@Component({
  selector: 'audit-logs',
  standalone: false,
  templateUrl: './audit-logs.component.html',
  styleUrl: './audit-logs.component.css'
})
export class AuditLogsComponent implements OnInit {

  store: Store<AdministrationState> = inject(Store<AdministrationState>)
  logResult?: SmartTableResult<IAuditLog>
  logs: IAuditLog[] = []
  searchOptions = this.store.selectSignal(selectLogOptions)

  q?: string
  option?: string
  queryForm: QueryForm = new QueryForm()

  constructor(private identityService: AdministrationServices) {

  }

onFilterChanged(newValue: any) {
  console.log('Selected action query:', newValue);
}


  ngOnInit(): void {
    this.getLogs()
    this.store.dispatch(AdministrationActions.loadLogOptions())
  }

  changePage(page: number) {
    this.queryForm.page = page
    this.getLogs()
  }

  search(q: any) {
    if (q && q.trim() != "") {
      q = q.toLowerCase()
      this.logs = this.logResult!.items.filter(n => n.description.toLowerCase().includes(q) ||
        n.user.toLowerCase().includes(q) || n.action.toLowerCase().includes(q))
      return
    }

    this.logs = this.logResult?.items!
  }

  searchAll() {
    this.queryForm.size = 100
    this.queryForm.query = this.q??""
    this.queryForm.para = this.option??""
    this.getLogs()
  }

  private getLogs() {
    this.identityService.getLogs(this.queryForm).subscribe({
      next: res => {
        this.logResult = res
        this.logs = this.logResult?.items!
      },
    })
  }
}
