import { createReducer, on } from "@ngrx/store";
import { IKeyValue, UserProfile } from "@models/app.models";
import { ManagementActions } from "./management.actions";
import { ISessionDto, SubPlanForm } from "../tenant/tenant.models";

export class ManagementState {
    entityStatus: IKeyValue[] | null = null
    entityTypes: IKeyValue[] | null = null
    subPlans: SubPlanForm[] | null = null
    subPlansDropdown: IKeyValue[] | null = null
    sessions: ISessionDto[] | null = null
    terms: IKeyValue[] | null = null
    
    sessionsDropdown: IKeyValue[] | null = null
}

export const managementState: ManagementState = new ManagementState()

export const managementStateReducer = createReducer(managementState,
    on(ManagementActions.entityStatusLoaded, (state, {options})=> ({
        ...state,
        entityStatus: options
    })),
    on(ManagementActions.subPlansLoaded, (state, {plans})=> ({
        ...state,
        subPlans: plans
    })),
    on(ManagementActions.plansDropdownLoaded, (state, {plans})=> ({
        ...state,
        subPlansDropdown: plans
    })),on(ManagementActions.sessionsLoaded, (state, {sessions})=> ({
        ...state,
        sessions: sessions
    })),
    on(ManagementActions.sessionsDropdownLoaded, (state, {options})=> ({
        ...state,
        sessionsDropdown: options
    })),
    on(ManagementActions.termsLoaded, (state, {options})=> ({
        ...state,
        terms: options
    })),
)
