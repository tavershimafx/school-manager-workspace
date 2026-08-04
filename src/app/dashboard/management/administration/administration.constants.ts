export const TenantLogoUri = "TenantLogoUri";
export const DashboardLogoUri = "DashboardLogoUri";

export const AdministrationRoutes = {
      // roles
    roles:{
        find: "admin/roles/find",
        all: "admin/roles/all",
        add: "admin/roles/add",
        update: "admin/roles/update",
        delete: "admin/roles/delete",
        apiResources: "admin/roles/api-resources",
    },

    // users
    users: {
        find: "admin/users/find",
        search: "admin/users/search",
        add: "admin/users/create",
        update: "admin/users/update",
        delete: "admin/users/delete",
        searchOptions: "admin/users/search-options",
    },

    auditLogs:{
        search: "admin/app-audit/search",
        searchOptions: "admin/app-audit/search-options"
    },

    appSettings:{
        groups: "admin/app-settings/all",
        find: "admin/app-settings/find",
        update: "admin/app-settings/update",
    },

    dashboard:{
        tenantLogo: "admin/app-settings/tenant-logo",
        logo: "admin/app-settings/dashboard-logo",
        system: "admin/app-settings/system-logos",
    },
}