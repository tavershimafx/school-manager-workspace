
import { Actions, createEffect } from "@ngrx/effects"
import { Store } from "@ngrx/store"
import { ManagementActions } from "./management.actions";
import * as selectors from "./management.selectors";
import { ManagementServices } from "../management.services";
import { createLoadIfNeededEffect } from "@store/utility.effects";
import { IKeyValue } from "@models/app.models";
import { inject, Injectable } from "@angular/core";
import { SubPlanForm } from "../tenant/tenant.models";
import { TenantServices } from "../tenant/tenant.services";


@Injectable()
export class ManagementEffects {
    actions$: Actions = inject(Actions)
    store: Store = inject(Store)
    constructor(private managementServices: ManagementServices,
        private tenantService: TenantServices
    ) {
        
    }

   loadStatusesIfNeeded$ = createEffect(() =>
        createLoadIfNeededEffect<
            ReturnType<typeof ManagementActions.loadEntityStatus>,
            any,
            IKeyValue[]
        >(this.actions$, this.store, {
            triggerAction: ManagementActions.loadEntityStatus,
            selectLoaded: selectors.selectEntityStatusLoaded,

            fetch: () => this.managementServices.getEntityStatus(),

            successAction: (options) =>
                ManagementActions.entityStatusLoaded({ options: options }),
        })
    );

   loadSubPlansIfNeeded$ = createEffect(() =>
        createLoadIfNeededEffect<
            ReturnType<typeof ManagementActions.loadSubPlans>,
            any,
            SubPlanForm[]
        >(this.actions$, this.store, {
            triggerAction: ManagementActions.loadSubPlans,
            selectLoaded: selectors.selectSubPlansLoaded,

            fetch: () => this.tenantService.getPlans(),

            successAction: (plans) =>[
                ManagementActions.subPlansLoaded({ plans: plans }),
                ManagementActions.plansDropdownLoaded({ plans: plans.map(p => ({ key: p.id, value: p.name, meta: p.description })) })
            ],
        })
    );

   reloadSubPlansIfNeeded$ = createEffect(() =>
        createLoadIfNeededEffect<
            ReturnType<typeof ManagementActions.reloadSubPlans>,
            any,
            SubPlanForm[]
        >(this.actions$, this.store, {
            triggerAction: ManagementActions.reloadSubPlans,
            selectLoaded: selectors.selectSubPlansLoaded,

            fetch: () => this.tenantService.getPlans(),

            successAction: (plans) =>[
                ManagementActions.subPlansLoaded({ plans: plans }),
                ManagementActions.plansDropdownLoaded({ plans: plans.map(p => ({ key: p.id, value: p.name, meta: p.description })) })
            ],
        }, true)
    );
}