
import { Actions, createEffect } from "@ngrx/effects"
import { Store } from "@ngrx/store"
import { ManagementActions } from "./management.actions";
import * as selectors from "./management.selectors";
import { ManagementServices } from "../management.services";
import { createLoadIfNeededEffect } from "@store/utility.effects";
import { IKeyValue } from "@models/app.models";
import { inject, Injectable } from "@angular/core";
import { ISessionDto, SubPlanForm } from "../tenant/tenant.models";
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

    loadSessionIfNeeded$ = createEffect(() =>
        createLoadIfNeededEffect<
            ReturnType<typeof ManagementActions.loadSessions>,
            any,
            Array<ISessionDto>
        >(this.actions$, this.store, {
            triggerAction: ManagementActions.loadSessions,
            selectLoaded: selectors.selectSessionsLoaded,

            fetch: () => this.tenantService.getSessions(),

            successAction: (sessions) => [
                ManagementActions.sessionsLoaded({ sessions: sessions }),
                ManagementActions.sessionsDropdownLoaded({ options: sessions.map(p => ({ key: p.id, value: p.name })) })
            ]
        })
    );

    reloadSessions$ = createEffect(() =>
        createLoadIfNeededEffect<
            ReturnType<typeof ManagementActions.reloadSessions>,
            any,
            Array<ISessionDto>
        >(this.actions$, this.store, {
            triggerAction: ManagementActions.reloadSessions,
            selectLoaded: selectors.selectSessionsLoaded,

            fetch: () => this.tenantService.getSessions(),

            successAction: (sessions) =>[
                ManagementActions.sessionsLoaded({ sessions: sessions }),
                ManagementActions.sessionsDropdownLoaded({ options: sessions.map(p => ({ key: p.id, value: p.name })) })
            ]
        }, true)
    );

    loadTermsIfNeeded$ = createEffect(() =>
        createLoadIfNeededEffect<
            ReturnType<typeof ManagementActions.loadTerms>,
            any,
            Array<IKeyValue>
        >(this.actions$, this.store, {
            triggerAction: ManagementActions.loadTerms,
            selectLoaded: selectors.selectTermsLoaded,

            fetch: () => this.tenantService.getTerms(),

            successAction: (options) =>
                ManagementActions.termsLoaded({ options: options }),
        })
    );

}