import { Component, inject } from '@angular/core';
import { DialogService } from '@services/dialog-service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdministrationServices } from '../administration.services';
import { AdministrationState } from '../store/administration.reducers';
import { Store } from '@ngrx/store';
import { Actions, ofType } from '@ngrx/effects';
import { IResource, IRole } from '../administration.models';
import { selectResources } from '../store/administration.selectors';
import { AdministrationActions } from '../store/administration.actions';
import { selectEntityStatuses } from '../../store/management.selectors';

@Component({
  selector: 'new-role',
  standalone: false,
  templateUrl: './new-role.component.html',
  styleUrl: './new-role.component.css'
})
export class NewRoleComponent {
  store: Store<AdministrationState> = inject(Store<AdministrationState>)
  private actions$ = inject(Actions);

  role: IRole = { id: "", name: "", status: "", description: "" }

  id?: string | null
  isSubmitting = false
  resources: Array<IResource> | null = []
  resourcesSignal = this.store.selectSignal(selectResources)
  roleStatus = this.store.selectSignal(selectEntityStatuses)

  roleForm: FormGroup = new FormGroup({
    "name": new FormControl("", Validators.compose([Validators.required])),
    "status": new FormControl("", Validators.compose([Validators.required])),
    "description": new FormControl(""),
  })

  constructor(private dialogService: DialogService, private administrationServices: AdministrationServices,
    activatedRoute: ActivatedRoute, private router: Router
  ) {
    activatedRoute.queryParamMap.subscribe({
      next: p => {
        this.id = p.get("id")
      }
    })
  }

  ngOnInit(): void {
    this.store.dispatch(AdministrationActions.loadResources())
    this.findItem()
    if (this.resourcesSignal()) {
      this.resources = (this.resourcesSignal() ?? []).map(x => ({
        ...x,
        selected: x.selected ?? false
      }));
    } else {
      this.actions$.pipe(
        ofType(AdministrationActions.resourcesLoaded)
      ).subscribe(() => {
        this.resources = (this.resourcesSignal() ?? []).map(x => ({
          ...x,
          selected: x.selected ?? false
        }));

        if (this.role) {
          this.role.privileges?.forEach((n, i) => {
            let rs = this.resources?.find(k => k.resourceId == n.resourceId)
            if (rs) {
              rs.create = n.create
              rs.read = n.read
              rs.update = n.update
              rs.delete = n.delete
              rs.export = n.export
              rs.import = n.import
            }
          })
        }
      });
    }
  }

  selectAll() {
    if (this.role) {
      this.resources?.forEach((n, i) => {
        n.create = true
        n.read = true
        n.update = true
        n.delete = true
        n.export = true
        n.import = true
      })
    }
  }

  unSelectAll() {
    if (this.role) {
      this.resources?.forEach((rs, i) => {
        rs.create = false
        rs.read = false
        rs.update = false
        rs.delete = false
        rs.export = false
        rs.import = false
      })
    }
  }

  private filterEmpties() {
    return this.resources?.filter((n) => (n.create || n.read || n.update || n.delete || n.import || n.export != false))
  }

  submitForm() {
    this.isSubmitting = true
    if (this.roleForm.valid) {
      this.role.privileges = this.filterEmpties()
      let stt = {
        ...this.roleForm.value,
        id: this.id,
        privileges: this.role.privileges
      }

      this.roleForm.disable()
      if (this.id != undefined) {
        this.administrationServices.updateRole(stt).subscribe({
          next: res => {
            this.dialogService.showNotification("Role updated", "Role information updated", "success")
            this.store.dispatch(AdministrationActions.roleDeleted())
            this.router.navigateByUrl("/dashboard/mgmt/admin/roles")
          }, error: x => this.roleForm.enable()
        })
      } else {
        this.administrationServices.createRole(stt).subscribe({
          next: res => {
            this.dialogService.showNotification("Role Created", "Role created successfully", "success")
            this.store.dispatch(AdministrationActions.roleDeleted())
            this.router.navigateByUrl("/dashboard/mgmt/admin/roles")
          }, error: x => this.roleForm.enable()
        })
      }
    }
  }

  private findItem() {
    if (this.id) {
      this.administrationServices.findRole(this.id).subscribe({
        next: res => {
          this.role = res
          this.roleForm.patchValue(res)
          this.role.privileges?.forEach((n, i) => {
            let rs = this.resources?.find(k => k.resourceId == n.resourceId)
            if (rs) {
              rs.create = n.create
              rs.read = n.read
              rs.update = n.update
              rs.delete = n.delete
              rs.export = n.export
              rs.import = n.import
            }
          })
        }
      })
    }
  }
}
