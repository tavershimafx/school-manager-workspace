
import { Actions, createEffect } from "@ngrx/effects"
import { Store } from "@ngrx/store"
import { AdministrationActions } from "./administration.actions";
import * as selectors from "./administration.selectors";
import { AdministrationServices } from "../administration.services";
import { createLoadIfNeededEffect } from "@store/utility.effects";
import { IBasicListDto, IKeyValue } from "@models/app.models";
import { inject, Injectable } from "@angular/core";
import { IResource, SettingGroupDto } from "../administration.models";

@Injectable()
export class AdministrationEffects {
    actions$: Actions = inject(Actions)
    store: Store = inject(Store)
    constructor(private administrationServices: AdministrationServices) {
        
    }

    loadRolesIfNeeded$ = createEffect(() =>
        createLoadIfNeededEffect<
            ReturnType<typeof AdministrationActions.loadRoles>,
            any,
            Array<IBasicListDto>
        >(this.actions$, this.store, {
            triggerAction: AdministrationActions.loadRoles,
            selectLoaded: selectors.selectRolesLoaded,

            fetch: () => this.administrationServices.getRoles(),

            successAction: (roles) =>
                AdministrationActions.rolesLoaded({ roles: roles }),
        })
    );

    loadRolesIfDeleted$ = createEffect(() =>
        createLoadIfNeededEffect<
            ReturnType<typeof AdministrationActions.roleDeleted>,
            any,
            Array<IBasicListDto>
        >(this.actions$, this.store, {
            triggerAction: AdministrationActions.roleDeleted,
            selectLoaded: selectors.selectRolesLoaded,

            fetch: () => this.administrationServices.getRoles(),

            successAction: (roles) =>
                AdministrationActions.rolesLoaded({ roles: roles })
        }, true)
    );

    loadUserSearchOptions$ = createEffect(() =>
        createLoadIfNeededEffect<
            ReturnType<typeof AdministrationActions.loadUserSearchOptions>,
            any,
            IKeyValue[]
        >(this.actions$, this.store, {
            triggerAction: AdministrationActions.loadUserSearchOptions,
            selectLoaded: selectors.selectSearchOptionsLoaded,

            fetch: (action) => this.administrationServices.getUserSearchOptions(),

            successAction: (options) =>
                AdministrationActions.userSearchOptionsLoaded({ options: options }),
        })
    );

    loadResourcesIfNeeded$ = createEffect(() =>
        createLoadIfNeededEffect<
            ReturnType<typeof AdministrationActions.loadResources>,
            any,
            IResource[]
        >(this.actions$, this.store, {
            triggerAction: AdministrationActions.loadResources,
            selectLoaded: selectors.selectResourcesLoaded,

            fetch: () => this.administrationServices.getResources(),

            successAction: (resources) =>
                AdministrationActions.resourcesLoaded({ resources: resources }),
        })
    );

    loadLogOptions$ = createEffect(() =>
        createLoadIfNeededEffect<
            ReturnType<typeof AdministrationActions.loadLogOptions>,
            any,
            IKeyValue[]
        >(this.actions$, this.store, {
            triggerAction: AdministrationActions.loadLogOptions,
            selectLoaded: selectors.selectLogOptionsLoaded,

            fetch: (action) => this.administrationServices.getLogOptions(),

            successAction: (options) =>
                AdministrationActions.logOptionsLoaded({ options: options })
        })
    );

    loadSettingGroups$ = createEffect(() =>
        createLoadIfNeededEffect<
            ReturnType<typeof AdministrationActions.loadSettingGroups>,
            any,
            SettingGroupDto[]
        >(this.actions$, this.store, {
            triggerAction: AdministrationActions.loadSettingGroups,
            selectLoaded: selectors.selectSettingGroupsLoaded,

            fetch: (action) => this.administrationServices.getGroups(),

            successAction: (groups) =>
                AdministrationActions.settingGroupsLoaded({ groups: groups })
        })
    );
}