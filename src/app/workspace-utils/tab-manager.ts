import { inject, Injectable, signal } from '@angular/core';
import { Router } from "@angular/router";
import { IAdminTab, ITab, ITabContext, ITenantTab } from './tab-context';
import { DialogService } from '@services/dialog-service';
import { NewTabDialogModal } from '@modals/newtab-dialog/newtab-dialog.component';
import WorkspaceStorage from './local-storage';


const statekey = "tabstate"

@Injectable({
    providedIn: "root"
})
export class WorkspaceManager {
    activeTabContext?: ITabContext;
    tabs = signal<Map<number, ITab>>(new Map());

    private activeTab?: ITab;

    constructor(private router: Router, private dialogService: DialogService, private storage: WorkspaceStorage) {
        //this.storage.clear()
        let s = storage.getItem(statekey)
        if (s) {
            this.restoreTabs(s!)
        } else {
            this.addAdminTab()
        }
    }

    restoreTabs(t: any[]) {
        t.forEach((x) => {
            this.tabs().set(x.tabId, x as ITab)
        })

        let a = Array.from(this.tabs().values()).find(k => k.isActive == true)
        if (a) {
            this.gotoTab(a.tabId)
        } else {
            this.gotoTab(t[0].tabId)
        }
    }

    newTab() {
        this.dialogService.showDialog(NewTabDialogModal)?.subscribe({
            next: x => {
                this.addAdminTab()
            }
        })
    }

    addTenantTab(tenantId: string, tenantName: string) {
        let id = Math.floor(Math.random() * 1000000000)
        this.tabs().set(id,
            {
                tabId: id,
                tenantId: tenantId,
                tenantName: tenantName,
                route: "/dashboard",
                name: "Dashboard",
                isActive: true
            } as ITenantTab)

        this.gotoTab(id)
    }

    addAdminTab() {
        let id = Math.floor(Math.random() * 1000000000)
        this.tabs().set(id,
            {
                tabId: id,
                route: "/dashboard",
                name: "Dashboard",
                isActive: true
            } as IAdminTab)

        this.gotoTab(id)
    }

    gotoTab(tabId: number) {
        const currentMap = this.tabs();
        currentMap.forEach((tab) => {
            tab.isActive = false;
        });

        this.tabs.set(new Map(currentMap));

        //if (this.tabs().get(tabId)) {
        this.tabs().get(tabId)!.isActive = true

        this.activeTabContext = this.tabs().get(tabId)
        this.saveTabState()
        this.tabNavigate(this.activeTabContext!.route, this.tabs().get(tabId)?.data)
        //}
    }

    closeTab(tabId: number) {
        const currentMap = this.tabs();
        const allTabIds = Array.from(currentMap.keys());

        // 3. Find the sequence index of the tabId we want to close
        const sequenceIndex = allTabIds.indexOf(tabId);
        const isActive = currentMap.get(tabId)?.isActive

        // 4. Create a new Map copy, delete the entry, and update the signal
        const updatedMap = new Map<number, ITab>(currentMap);
        updatedMap.delete(tabId);
        this.tabs.set(updatedMap);

        // 5. Determine the target tabId to navigate to
        let prevTabId = 0;

        if (sequenceIndex > 0) {
            // Select the tab key that is positioned right before it
            prevTabId = allTabIds[sequenceIndex - 1];
        } else if (sequenceIndex === 0 && allTabIds.length > 1) {
            // Edge case: If closing the first tab, fall forward to the next available tab key
            prevTabId = allTabIds[1];
        }

        // 6. Navigate to the calculated tab if it exists
        if (isActive) {
            if (prevTabId !== 0) {
                this.gotoTab(prevTabId);
            } else {
                this.addAdminTab()
            }
        }
    }

    registerActiveComponent(component: ITab) {
        this.activeTab = component;
        //this.activeTab.loadTabContext()
    }

    executeCommand(command: string, payload?: any) {
        this.activeTab?.executeCommand(command, payload);
    }

    navigate(route: string) {
        if (!this.activeTabContext) {
            throw "Cannot navigate to the requested route"
        }

        this.activeTabContext!.route = route
        this.tabs.update(map => {
            map.get(this.activeTabContext!.tabId)!.route = route
            return map
        })

        this.saveTabState()
        this.tabNavigate(route, null);
    }

    private saveTabState() {
        let s: ITabContext[] = Array.from(this.tabs().values()).map(tab => {
            // Destructure 'data' out, and collect the rest of the fields into 'cleanTab'
            const { data, ...cleanTab } = tab as ITab;
            return cleanTab;
        });

        this.storage.setItem(statekey, s)
    }

    private tabNavigate(route: string, data: any) {
        this.router.navigate([route], {
            state: {
                tabId: this.activeTabContext?.tabId,
                name: this.activeTabContext?.name,
                data: data,
                route: route,
            }
        });
    }

    updateTabName(tabId: number, name: string) {
        this.tabs.update(map => {
            map.get(tabId)!.name = name
            return map
        })
    }

    setData(tabId: number, data: any) {
        this.tabs.update(map => {
            map.get(tabId)!.data = data
            return map
        })
    }
}

export function selfRegisterTab(component: ITab) {
    const workspace = inject(WorkspaceManager);
    workspace.registerActiveComponent(component);
}