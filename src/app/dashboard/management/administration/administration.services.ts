import { HttpClient } from "@angular/common/http"
import { Injectable } from "@angular/core"
import { AdministrationRoutes } from "./administration.constants"
import { IKeyValue, TaskResult, IBasicListDto, SmartTableResult, QueryForm } from "@models/app.models"
import { map, Observable } from "rxjs"
import { AddUserDto, IResource, IRole, IUserListDto } from "./administration.models"


@Injectable({ providedIn: "root" })
export class AdministrationServices {

    constructor(private httpClient: HttpClient) {

    }

    //#region users

    getUsers(q: QueryForm): Observable<SmartTableResult<IUserListDto>> {
        return this.httpClient.get<TaskResult<SmartTableResult<IUserListDto>>>(AdministrationRoutes.users.search + `/?q=${q.query}&para=${q.para}&p=${q.page}&s=${q.size}`).pipe(map(x => x.value))
    }

    findUser(id: any): Observable<AddUserDto> {
        return this.httpClient.get<TaskResult<AddUserDto>>(AdministrationRoutes.users.find + `/${id}`).pipe(map(x => x.value))
    }

    createUser(data: any): Observable<any> {
        return this.httpClient.post<TaskResult<any>>(AdministrationRoutes.users.add, data).pipe(map(x => x.value))
    }

    updateUser(data: any): Observable<any> {
        return this.httpClient.put<TaskResult<any>>(AdministrationRoutes.users.update, data).pipe(map(x => x.value))
    }

    deleteUser(id: any): Observable<any> {
        return this.httpClient.delete<TaskResult<any>>(AdministrationRoutes.users.delete + `/${id}`).pipe(map(x => x.value))
    }

    getUserSearchOptions(): Observable<IKeyValue[]> {
        return this.httpClient.get<TaskResult<IKeyValue[]>>(AdministrationRoutes.users.searchOptions).pipe(map(x => x.value))
    }
    //#endregion

    //#region roles
    findRole(id: any): Observable<IRole> {
        return this.httpClient.get<TaskResult<IRole>>(AdministrationRoutes.roles.find + `/${id}`).pipe(map(x => x.value))
    }

    getRoles(): Observable<any> {
        return this.httpClient.get<TaskResult<IBasicListDto[]>>(AdministrationRoutes.roles.all).pipe(map(x => x.value))
    }

    createRole(data: any): Observable<any> {
        return this.httpClient.post<TaskResult<any>>(AdministrationRoutes.roles.add, data).pipe(map(x => x.value))
    }

    updateRole(data: any): Observable<any> {
        return this.httpClient.put<TaskResult<any>>(AdministrationRoutes.roles.update, data).pipe(map(x => x.value))
    }

    deleteRole(id: string): Observable<any> {
        return this.httpClient.delete<TaskResult<any>>(AdministrationRoutes.roles.delete + `/${id}`).pipe(map(x => x.value))
    }

    getResources(): Observable<Array<IResource>> {
        return this.httpClient.get<TaskResult<IBasicListDto[]>>(AdministrationRoutes.roles.apiResources).pipe(map(n => n.value.map(k => {
            return { resourceId: k.id, name: k.name, read: false, create: false, update: false, delete: false, export: false, import: false }
        })))
    }

    //#endregion

    //#region  logs
    getLogs(q: QueryForm): Observable<any> {
        return this.httpClient.get<TaskResult<any>>(AdministrationRoutes.auditLogs.search + `/?q=${q.query}&para=${q.para}&p=${q.page}&s=${q.size}`).pipe(map(x => x.value))
    }

    getLogOptions(): Observable<IKeyValue[]> {
        return this.httpClient.get<TaskResult<IKeyValue[]>>(AdministrationRoutes.auditLogs.searchOptions).pipe(map(x => x.value))
    }
    //#endregion

    //#region app settings
    getGroups(): Observable<any> {
        return this.httpClient.get<any>(AdministrationRoutes.appSettings.groups).pipe(map(x => x.value))
    }

    getGroupDetails(id: string): Observable<any> {
        return this.httpClient.get<any>(AdministrationRoutes.appSettings.find + `/${id}`).pipe(map(x => x.value))
    }

    updateGroup(group: any): Observable<any> {
        return this.httpClient.put<TaskResult<any>>(AdministrationRoutes.appSettings.update, group).pipe(map(x => x.value))
    }

    uploadLogo(data: FormData): Observable<any> {
        return this.httpClient.put<TaskResult<any>>(AdministrationRoutes.dashboard.system, data).pipe(map(x => x.value))
    }

    //#endregion

}
