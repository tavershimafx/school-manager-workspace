import { IKeyValue, UserProfile } from "@models/app.models";
import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { ISessionDto, SubPlanForm } from "../tenant/tenant.models";


export const ManagementActions = createActionGroup({
    source: "Dashboard",
    events: {
        "Loading": props<{loading: boolean}>(),
        "User Loaded": props<{profile: UserProfile}>(),

        "Load Entity Status": emptyProps,
        "Entity Status Loaded": props<{options: IKeyValue[]}>(),

        "Load Subscriptions": emptyProps,
        "Subscriptions Loaded": props<{subs: IKeyValue[]}>(),

        "Load SubPlans": emptyProps,
        "Reload SubPlans": emptyProps,
        "SubPlans Loaded": props<{plans: SubPlanForm[]}>(),
        "Plans Dropdown Loaded": props<{plans: IKeyValue[]}>(),

        "Load Sessions": emptyProps,
        "Sessions Loaded": props<{sessions: ISessionDto[]}>(),
        "Sessions Dropdown Loaded": props<{options: Array<IKeyValue>}>(),
        "Reload Sessions": emptyProps,

        "Load Terms": emptyProps,
        "Terms Loaded": props<{options: IKeyValue[]}>(),
    }
})
