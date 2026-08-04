import { provideEffects } from "@ngrx/effects";
import { provideState } from "@ngrx/store";
import { AdministrationEffects } from "./store/administration.effects";
import { administrationStateReducer } from "./store/administration.reducers";
import { managementStateReducer } from "../store/management.reducers";
import { ManagementEffects } from "../store/management.effects";

export const administrationProviders = [
  provideState('administration', administrationStateReducer),
  provideState('management', managementStateReducer),
  provideEffects(AdministrationEffects, ManagementEffects)
];