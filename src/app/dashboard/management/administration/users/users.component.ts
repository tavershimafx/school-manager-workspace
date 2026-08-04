import { Component, inject, OnInit } from '@angular/core';
import { DialogService } from '@services/dialog-service';
import { IUserListDto } from '../administration.models';
import { QueryForm, SmartTableResult } from '@models/app.models';
import { AdministrationServices } from '../administration.services';
import { Store } from '@ngrx/store';
import { AdministrationState } from '../store/administration.reducers';
import { AdministrationActions } from '../store/administration.actions';
import { selectUserSearchOptions } from '../store/administration.selectors';
import { DeleteDialogModal } from '@modals/delete-dialog/delete-dialog.component';

@Component({
  selector: 'users',
  standalone: false,
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent implements OnInit {
  store: Store<AdministrationState> = inject(Store<AdministrationState>)
  userResult?: SmartTableResult<IUserListDto>
  usst: IUserListDto[] = []
  searchOptions = this.store.selectSignal(selectUserSearchOptions)

  queryForm: QueryForm = new QueryForm()

  constructor(private dialogService: DialogService, private identityService: AdministrationServices) {

  }

  ngOnInit(): void {
    this.getUsers()
    this.store.dispatch(AdministrationActions.loadUserSearchOptions())
  }

  showDelete(id: string) {
    let tdl = this.userResult?.items?.find(n => n.id == id)
    this.dialogService.showValueDialog(DeleteDialogModal, { message: tdl?.fullName, title: "Delete User" })?.subscribe({
      next: x => {
        if (x == true) {
          this.deleteUser(id)
        }
      }
    })
  }

  private deleteUser(id: any) {
    this.identityService.deleteUser(id).subscribe({
      next: res => { this.getUsers() }
    })
  }

  changePage(page: number) {
    this.queryForm.page = page
    this.getUsers()
  }

  private getUsers() {
    this.identityService.getUsers(this.queryForm).subscribe({
      next: res => {
        this.userResult = res
        this.usst = res.items

        if (this.userResult?.items.length == 0) this.queryForm.page = 1
      },
    })
  }

  search(q: any) {
    if (q.query && q.query.trim() != "") {
      this.usst = this.userResult!.items.filter(n => n.fullName.toLowerCase().includes(q.query.toLowerCase()) ||
        n.email.toLowerCase().includes(q.query.toLowerCase()))
      return
    }

    this.usst = this.userResult?.items!
  }

  searchAll(q: any) {
    this.queryForm.size = q.pageSize
    this.queryForm.query = q.query
    this.queryForm.para = q.option
    this.getUsers()
  }
}
