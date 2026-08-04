import { Component, inject, OnInit } from '@angular/core';
import { DialogService } from '@services/dialog-service';
import { AdministrationServices } from '../administration.services';
import { AdministrationState } from '../store/administration.reducers';
import { Store } from '@ngrx/store';
import { selectRoles } from '../store/administration.selectors';
import { AdministrationActions } from '../store/administration.actions';
import { DeleteDialogModal } from '@modals/delete-dialog/delete-dialog.component';
import { IBasicListDto } from '@models/app.models';


@Component({
  selector: 'roles',
  standalone: false,
  templateUrl: './roles.component.html',
  styleUrl: './roles.component.css'
})
export class RolesComponent implements OnInit {

  store: Store<AdministrationState> = inject(Store<AdministrationState>)
  roles = this.store.selectSignal(selectRoles)

  constructor(private dialogService: DialogService, private identityService: AdministrationServices){
   
  }
  
  ngOnInit(): void {
      this.store.dispatch(AdministrationActions.loadRoles({reload: false}))
  }

  showDelete(id: string){
      let tdl  = this.roles()?.find(n => n.id == id)
       this.dialogService.showValueDialog(DeleteDialogModal, {message: tdl?.name, title: "Delete Role"})?.subscribe({
        next: x => {
          if (x == true) {
            this.deleteRole(id)
          }
        }
      })
    }

  private deleteRole(id: string) {
    this.identityService.deleteRole(id).subscribe({
        next: res =>{
            this.store.dispatch(AdministrationActions.roleDeleted())
        }
    })
  }
}
