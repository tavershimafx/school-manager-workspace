import { createReducer, on } from "@ngrx/store";
import { IResource, IUserListDto, SettingGroupDto } from "../administration.models";
import { IBasicListDto, IKeyValue, SmartTableResult } from "@models/app.models";
import { AdministrationActions } from "./administration.actions";

export class AdministrationState {
    users: SmartTableResult<IUserListDto> | null = null
    roles: Array<IBasicListDto> | null = null
    userSearchOptions: IKeyValue[] | null = null
    resources: IResource[] | null = null
    logOptions: IKeyValue[] | null = null
    settingGroups: SettingGroupDto[] | null = null
}

export const initialState: AdministrationState = new AdministrationState()

export const administrationStateReducer = createReducer(initialState,
    // on(AdministrationActions.usersLoaded, (state, {result})=> ({
    //     ...state,
    //     users: result
    // })),
    on(AdministrationActions.userSearchOptionsLoaded, (state, {options})=> ({
        ...state,
        userSearchOptions: options
    })),
    on(AdministrationActions.rolesLoaded, (state, {roles})=> ({
        ...state,
        roles: roles
    })),
    on(AdministrationActions.resourcesLoaded, (state, {resources})=> ({
        ...state,
        resources: resources
    })),
    on(AdministrationActions.logOptionsLoaded, (state, {options})=> ({
        ...state,
        logOptions: options
    })),
    on(AdministrationActions.settingGroupsLoaded, (state, {groups})=> ({
        ...state,
        settingGroups: groups
    }))
)