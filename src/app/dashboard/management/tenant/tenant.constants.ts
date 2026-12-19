
export const TenantRoutes = {
    schools: {
        find: "admin/schools/find",
        search: "admin/schools/search",
        add: "admin/schools/add",
        update: "admin/schools/update",
        delete: "admin/schools/delete",
        changeStatus: "admin/schools/change-status",
        resetSuperPass: "admin/schools/reset-super",
    },
    
    plans: {
        find: "admin/sub-plans/find",
        all: "admin/sub-plans/all",
        add: "admin/sub-plans/add",
        update: "admin/sub-plans/update",
        delete: "admin/sub-plans/delete",
        resources: "admin/sub-plans/resources",
    },

    subscriptions: {
        find: "admin/subscription/find",
        search: "admin/subscription/search",
        add: "admin/subscription/add",
        update: "admin/subscription/update",
        delete: "admin/subscription/delete",
    },

    // sessions
    sessions:{
        find: "admin/school-years/find",
        changeStatus: "admin/school-years/update-term-status",
        all: "admin/school-years/all",
        add: "admin/school-years/add",
        update: "admin/school-years/update",
        delete: "admin/school-years/delete",
        terms: "admin/school-years/terms",
    },
        payoutAccount:{
            search: "admin/settlement/accounts",
            find: "admin/settlement/find",
            create: "admin/settlement/add-account",
            changeStatus: "admin/settlement/change-status",
            history: "admin/settlement/history",
            printHistory: "admin/settlement/print-history",
            getBanks: "admin/settlement/get-banks",
            nameInquiry: "admin/settlement/name-inquiry",
        },

    misc:{
        
    }
}
