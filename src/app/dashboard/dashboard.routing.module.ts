import { NgModule } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';
import { DashboardLayoutComponent } from './dashboard.component';
import { DashboardIndexComponent } from './index/index.component';
import { DefaultComponent } from './default/default.component';
import { managementProviders, ManagementResolver } from './management/management.providers';

const routes: Routes = [
  { path: "", component: DashboardLayoutComponent, children:[
  { path: "", component: DefaultComponent},
  { path: "index", component: DashboardIndexComponent},
  { path: "mgmt", loadChildren: () => import("./management/management.module").then(p => p.ManagementModule),
    providers: [managementProviders],
    resolve: { dropdowns: ManagementResolver }
  },
  { path: "account", loadChildren: () => import("./account/account.module").then(p => p.AccountModule)}
  ]},
]

@NgModule({
  imports: [],
  exports: [],
  providers: [provideRouter(routes)]
})
export class DashboardRoutingModule {
  
}
