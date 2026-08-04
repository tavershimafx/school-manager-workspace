
import { createFeatureSelector, createSelector } from "@ngrx/store";
import { AdministrationState } from "./administration.reducers";


export const administrationSelector = createFeatureSelector<AdministrationState>("administration")

export const selectRoles = createSelector(administrationSelector, (state) => state.roles);
export const selectRolesLoaded = createSelector(selectRoles, (roles) => roles !== null);

export const selectUserSearchOptions = createSelector(administrationSelector, (state) => state.userSearchOptions);
export const selectSearchOptionsLoaded = createSelector(selectUserSearchOptions, (options) => options !== null);

export const selectResources = createSelector(administrationSelector, (state) => state.resources);
export const selectResourcesLoaded = createSelector(selectResources, (resources) => resources !== null);

export const selectLogOptions = createSelector(administrationSelector, (state) => state.logOptions);
export const selectLogOptionsLoaded = createSelector(selectLogOptions, (options) => options !== null);

export const selectSettingGroups = createSelector(administrationSelector, (state) => state.settingGroups);
export const selectSettingGroupsLoaded = createSelector(selectSettingGroups, (groups) => groups !== null);

