import { IBasicListDto, IKeyValue } from "@models/app.models";
import { createActionGroup, emptyProps, props } from "@ngrx/store";
import { IResource, SettingGroupDto } from "../administration.models";


export const AdministrationActions = createActionGroup({
    source: "Identity",
    events: {
        "Load User Search Options": emptyProps,
        "User Search Options Loaded": props<{options: IKeyValue[]}>(),

        "Load Roles": props<{reload: boolean}>(),
        "Roles Loaded": props<{roles: Array<IBasicListDto>}>(),
        "Role Deleted": emptyProps,

        "Load Resources": emptyProps,
        "Resources Loaded": props<{resources: IResource[]}>(),

        "Load LogOptions": emptyProps,
        "LogOptions Loaded": props<{options: IKeyValue[]}>(),

        "Load Setting Groups": emptyProps,
        "Setting Groups Loaded": props<{groups: SettingGroupDto[]}>(),
    }
})
