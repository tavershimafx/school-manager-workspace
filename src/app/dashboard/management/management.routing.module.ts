import { NgModule } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';
import { administrationProviders } from './administration/administration.providers';

const routes: Routes = [
    { path: "", loadChildren: () => import('./administration/administration.module').then(k => k.AdministrationModule),
        providers: administrationProviders,
      },
    { path: "admin", loadChildren: () => import('./administration/administration.module').then(k => k.AdministrationModule),
        providers: administrationProviders,
      },
    { path: "tenants", loadChildren: () => import('./tenant/tenant.module').then(k => k.TenantModule) }
]

@NgModule({
  imports: [],
  exports: [],
  providers: [provideRouter(routes)]
})
export class ManagementRoutingModule {
  
}
