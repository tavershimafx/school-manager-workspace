import { provideState, Store } from "@ngrx/store";
import { ManagementState, managementStateReducer } from "./store/management.reducers";
import { provideEffects } from "@ngrx/effects";
import { ManagementEffects } from "./store/management.effects";
import { ActivatedRouteSnapshot, ResolveFn, RouterStateSnapshot } from "@angular/router";
import { inject } from "@angular/core";
import { ManagementActions } from "./store/management.actions";

export const managementProviders = [
  provideState("management", managementStateReducer),
  provideEffects(ManagementEffects)
];


export const ManagementResolver: ResolveFn<boolean> = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const store = inject(Store<ManagementState>);

  store.dispatch(ManagementActions.loadEntityStatus())
  store.dispatch(ManagementActions.loadSubPlans())
    store.dispatch(ManagementActions.loadSessions());
    store.dispatch(ManagementActions.loadTerms());
  return true
};
