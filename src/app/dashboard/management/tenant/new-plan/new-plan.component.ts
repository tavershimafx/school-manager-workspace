import { Component, inject, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { DialogService } from '@services/dialog-service';
import { selectEntityStatuses } from '../../store/management.selectors';
import { TenantServices } from '../tenant.services';
import { ScmResourceListDto, SubPlanForm } from '../tenant.models';
import { ActivatedRoute, Router } from '@angular/router';
import { ManagementActions } from '../../store/management.actions';
import { numberValidator } from '@validators/app.validators';
import { IKeyValue, QueryForm } from '@models/app.models';

@Component({
  selector: 'new-plan',
  standalone: false,
  templateUrl: './new-plan.component.html',
  styleUrl: './new-plan.component.css'
})
export class NewPlanComponent implements OnInit {
  private readonly store = inject(Store);
  statuses = this.store.selectSignal(selectEntityStatuses)

  id?: string | null
  isLoading = false
  isSubmitting = false
  resources: Array<ScmResourceListDto> | null = []
  subPlan?: SubPlanForm
  accounts: IKeyValue[] = []

  planForm: FormGroup = new FormGroup({
    "id": new FormControl("0"),
    "name": new FormControl("", Validators.compose([Validators.required])),
    "description": new FormControl(""),
    "status": new FormControl("", Validators.compose([Validators.required])),
    "payoutAccountId": new FormControl("", Validators.compose([Validators.required])),
    "unitCost": new FormControl("", Validators.compose([Validators.required, numberValidator(), Validators.min(0)])),
  })

  constructor(private dialogService: DialogService, private tenantServices: TenantServices,
    snapshot: ActivatedRoute, private router: Router
  ) {
    snapshot.queryParamMap.subscribe({
      next: x => {
        this.id = x.get("id")
      }
    })
  }

  ngOnInit(): void {
    this.getResources()
    this.getPlan()
    this.getAccounts()
  }

  private filterEmpties(): ScmResourceListDto[] {
    let k = this.resources?.flatMap(({ children, ...parent }) => [
      { ...parent, children: [] },
      ...(children ?? [])
    ]);

    return k!.filter((n) => (n.selected == true))
  }

  submitPlan() {
    this.isSubmitting = true
    if (this.planForm.valid) {
      this.isLoading = true

      let vl = {
        ...this.planForm.value,
        resources: this.filterEmpties().map(x => (x.id))
      }

      this.planForm.disable()
      if (this.subPlan) {
        this.tenantServices.updatePlan(vl).subscribe({
          next: res => {
            this.store.dispatch(ManagementActions.reloadSubPlans())
            this.dialogService.showNotification("Plan Updated", "Plan updated successfully", "success")
            this.router.navigateByUrl("/dashboard/mgmt/tenants/sub-plans")
          },
          error: e => {
            this.planForm.enable()
            this.isSubmitting = false
            this.isLoading = false
          }
        })
      } else {
        this.tenantServices.createPlan(vl).subscribe({
          next: res => {
            this.store.dispatch(ManagementActions.reloadSubPlans())
            this.router.navigateByUrl("/dashboard/mgmt/tenants/sub-plans")
            this.dialogService.showNotification("Plan Added", "New plan added successfully", "success")
          },
          error: e => {
            this.planForm.enable()
            this.isSubmitting = false
            this.isLoading = false
          }
        })
      }
    }
  }

  getPlan() {
    if (this.id) {
      this.tenantServices.getPlan(this.id).subscribe({
        next: res => {
          this.subPlan = res
          this.planForm.patchValue(res)
          this.planForm.patchValue({unitCost: Number(res.unitCost) / 100})
          this.setResources()
        }
      })
    }
  }

  selectAll() {
    if (this.resources) {
      this.resources?.forEach((n, i) => {
        n.selected = true
        if(n.children){
          n.children.forEach(z => {
            z.selected = true
          })
        }
      })
    }
  }

  unSelectAll() {
    if (this.resources) {
      this.resources?.forEach((n, i) => {
        n.selected = false
        if(n.children){
          n.children.forEach(z => {
            z.selected = false
          })
        }
      })
    }
  }

  private getResources() {
    this.tenantServices.planResources().subscribe({
      next: res => {
        this.resources = res
        this.setResources()
      }
    })
  }

  private setResources() {
    if (this.subPlan) {
      this.resources?.forEach(x => {
        if (this.subPlan?.resources.find(z => x.id == z) != undefined) {
          x.selected = true
        }

        if (x.children) {
          x.children.forEach(y => {
            if (this.subPlan?.resources.find(z => y.id == z) != undefined) {
              y.selected = true
            }
          })
        }
      })
    }
  }

  private getAccounts() {
    let queryForm = new QueryForm()
    this.tenantServices.getPayoutAccounts(queryForm).subscribe({
      next: res => {
        this.accounts = res?.items.map(v => ({ key: v.id, value: v.accountName, meta: v.accountNumber}))
      }
    })
  }
}
