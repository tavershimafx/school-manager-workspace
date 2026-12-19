import { NgModule } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';
import { TenantsComponent } from './tenants/tenants.component';
import { AddonComponent } from './addon/addon.component';
import { SubscriptionComponent } from './subscription/subscription.component';
import { DashNavComponent } from './dash-nav/dash-nav.component';
import { SubPlansComponent } from './sub-plans/sub-plans.component';
import { NewPlanComponent } from './new-plan/new-plan.component';
import { SchoolYearsComponent } from './school-years/school-years.component';
import { PayoutAccountsComponent } from './payout-accounts/payout-accounts.component';

const routes: Routes = [
    { path: "", component: TenantsComponent },
    { path: "schools", component: TenantsComponent },
    //{ path: "dash-nav", component: DashNavComponent },
    { path: "subs", component: SubscriptionComponent },
    { path: "sub-plans", component: SubPlansComponent },
    { path: "new-plan", component: NewPlanComponent },
    { path: "edit-plan", component: NewPlanComponent },
    { path: "addons", component: AddonComponent },
    { path: "school-years", component: SchoolYearsComponent },
    { path: "payout-accounts", component: PayoutAccountsComponent },
]

@NgModule({
  imports: [],
  exports: [],
  providers: [provideRouter(routes)]
})
export class TenantRoutingModule {
  
}
