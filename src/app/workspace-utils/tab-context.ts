
export interface ITabContext {
    tabId: number
    name: string
    logo?: string
    route: string
    isActive: boolean
}

export interface ITab extends ITabContext {
    data?: any
    executeCommand(command: string, data: any): void;
    //loadTabContext(): void;
}

export interface IAdminTab extends ITab {
    
}

export interface ITenantTab extends ITab {
    tenantName: string
    tenantId: string
}