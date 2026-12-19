
import { createFeatureSelector, createSelector } from "@ngrx/store";
import { ManagementState } from "./management.reducers";


export const managementSelector = createFeatureSelector<ManagementState>("management")


export const selectEntityStatuses = createSelector(managementSelector, (state) => state.entityStatus);
export const selectEntityStatusLoaded = createSelector(selectEntityStatuses, (options) => options !== null);

export const selectEntityTypes = createSelector(managementSelector, (state) => state.entityTypes);
export const selectEntityTypesLoaded = createSelector(selectEntityTypes, (options) => options !== null);

export const selectSubPlans = createSelector(managementSelector, (state) => state.subPlans);
export const selectSubPlansLoaded = createSelector(selectSubPlans, (options) => options !== null);

export const selectPlansDropdown = createSelector(managementSelector, (state) => state.subPlansDropdown);
export const selectPlansDropdownLoaded = createSelector(selectSubPlans, (options) => options !== null);


export const selectSessions = createSelector(managementSelector, (state) => state?.sessions);
export const selectSessionsLoaded = createSelector(selectSessions, (sessions) => sessions !== null);
export const selectSessionsDropdown = createSelector(managementSelector, (state) => state?.sessionsDropdown);

export const selectTerms = createSelector(managementSelector, (state) => state?.terms);
export const selectTermsLoaded = createSelector(selectTerms, (terms) => terms !== null);