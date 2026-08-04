import { Component, inject } from '@angular/core';
import { DialogService } from '@services/dialog-service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { IBasicListDto } from '@models/app.models';
import { AdministrationServices } from '../administration.services';
import { AdministrationState } from '../store/administration.reducers';
import { Store } from '@ngrx/store';
import { AdministrationActions } from '../store/administration.actions';
import { selectRoles } from '../store/administration.selectors';
import { ActivatedRoute, Router } from '@angular/router';
import { Actions, ofType } from '@ngrx/effects';
import { AddUserDto } from '../administration.models';
import { selectEntityStatuses } from '../../store/management.selectors';

@Component({
  selector: 'new-user',
  standalone: false,
  templateUrl: './new-user.component.html',
  styleUrl: './new-user.component.css'
})
export class NewUserComponent {

  store: Store<AdministrationState> = inject(Store<AdministrationState>)
  private actions$ = inject(Actions);
  
  item: AddUserDto = {
    firstName: "",
    lastName: "",
    status: "Active",
  }

  id?: string
  isLoading = false
  isSubmitting = false
  roles: Array<IBasicListDto> | null = []
  roleSignal = this.store.selectSignal(selectRoles)
  userStatus = this.store.selectSignal(selectEntityStatuses)

  userForm: FormGroup = new FormGroup({
    "firstName": new FormControl("", Validators.compose([Validators.required])),
    "lastName": new FormControl("", Validators.compose([Validators.required])),
    "status": new FormControl("", Validators.compose([Validators.required])),
    "email": new FormControl("", Validators.compose([Validators.required])),

    "phoneNumber": new FormControl(""),
    "password": new FormControl(""),
  })

  constructor(private dialogService: DialogService, private identityService: AdministrationServices,
    activatedRoute: ActivatedRoute, private router: Router
  ) {
    activatedRoute.queryParamMap.subscribe({
      next: p => {
        this.id = p.get("id")!
      }
    })
  }

  ngOnInit(): void {
    this.store.dispatch(AdministrationActions.loadRoles({reload: false}))
    this.findItem()
    if (this.roleSignal()) {
      this.roles = (this.roleSignal() ?? []).map(x => ({
        ...x,
        selected: x.selected ?? false
      }));
    } else {
      this.actions$.pipe(
        ofType(AdministrationActions.rolesLoaded)
      ).subscribe(() => {
        this.roles = (this.roleSignal() ?? []).map(x => ({
          ...x,
          selected: x.selected ?? false
        }));

        if (this.item) {
          this.item.roleIds?.forEach((n) => {
            if (this.roles?.find(k => k.id == n) != undefined) {
              this.roles.find(k => k.id == n)!.selected = true
            }
          })
        }
      });
    }
  }

  submitForm() {
    this.isSubmitting = true
      if(this.userForm.valid){
        let stt = {
          ...this.userForm.value,
          id: this.item.id,
          roleIds: this.roles?.filter(n => n.selected).map((n) => n.id)
        }
        
        this.userForm.disable()
        this.isLoading = true
        if(this.item.id != undefined){
          this.identityService.updateUser(stt).subscribe({
          next: res =>{
            this.dialogService.showNotification("User updated", "User information updated", "success")
            this.router.navigateByUrl("/dashboard/mgmt/admin/users")
          }, error: x => {this.userForm.enable(); this.isLoading = false}})
        }else{
          this.identityService.createUser(stt).subscribe({
          next: res =>{
            this.dialogService.showNotification("User Created", "User created successfully", "success")
            this.router.navigateByUrl("/dashboard/mgmt/admin/users")
          }, error: x => {this.userForm.enable(); this.isLoading = false}})
        }
      }
  }

  private findItem() {
    if (this.id) {
      this.identityService.findUser(this.id).subscribe({
        next: res => {
          this.item = res
          this.userForm.patchValue(res)
          this.item.roleIds?.forEach((n) => {
            if (this.roles?.find(k => k.id == n) != undefined) {
              this.roles.find(k => k.id == n)!.selected = true
            }
          })
        }
      })
    }
  }

}
