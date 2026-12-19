import { HttpClient } from "@angular/common/http"
import { Injectable } from "@angular/core"
import { IKeyValue, QueryForm, SmartTableResult, TaskResult } from "@models/app.models"
import { map, Observable } from "rxjs"
import { ISessionDto, PayoutAccountDto, PayoutDto, SchoolListDto, SubPlanForm, SubscriptionList } from "./tenant.models"
import { TenantRoutes } from "./tenant.constants"


@Injectable({ providedIn: "root" })
export class TenantServices {

    constructor(private httpClient: HttpClient) {

    }

    //#region schools
    getSchool(id: any): Observable<any> {
        return this.httpClient.get<TaskResult<any>>(TenantRoutes.schools.find + `/${id}`).pipe(map(x => x.value))
    }

    getSchools(q: QueryForm): Observable<SmartTableResult<SchoolListDto>> {
        return this.httpClient.get<TaskResult<SmartTableResult<SchoolListDto>>>(TenantRoutes.schools.search + `/?q=${q.query}&p=${q.page}&s=${q.size}`).pipe(map(x => x.value))
    }

    createSchool(data: any): Observable<any> {
        return this.httpClient.post<TaskResult<any>>(TenantRoutes.schools.add, data).pipe(map(x => x.value))
    }

    updateSchool(data: any): Observable<any> {
        return this.httpClient.put<TaskResult<any>>(TenantRoutes.schools.update, data).pipe(map(x => x.value))
    }

    changeStatus(id: any, status: string): Observable<any> {
        return this.httpClient.put<TaskResult<any>>(TenantRoutes.schools.changeStatus + `/?id=${id}&status=${status}`, {}).pipe(map(x => x.value))
    }

    resetSuperPass(data: any): Observable<any> {
        return this.httpClient.put<TaskResult<any>>(TenantRoutes.schools.resetSuperPass, data).pipe(map(x => x.value))
    }

    deleteSchool(id: any): Observable<any> {
        return this.httpClient.delete<TaskResult<any>>(TenantRoutes.schools.delete + `/${id}`).pipe(map(x => x.value))
    }
    //#endregion

    //#region sessions

    getSessions(): Observable<any> {
        return this.httpClient.get<TaskResult<any>>(TenantRoutes.sessions.all).pipe(map(x => x.value))
    }


    findSession(id: any): Observable<ISessionDto> {
        return this.httpClient.get<TaskResult<ISessionDto>>(TenantRoutes.sessions.find + `/${id}`).pipe(map(x => x.value))
    }

    addSession(data: any): Observable<any> {
        return this.httpClient.post<TaskResult<any>>(TenantRoutes.sessions.add, data).pipe(map(x => x.value))
    }

    updateSession(data: any): Observable<any> {
        return this.httpClient.put<TaskResult<any>>(TenantRoutes.sessions.update, data).pipe(map(x => x.value))
    }

    deleteSession(id: any): Observable<any> {
        return this.httpClient.delete<TaskResult<any>>(TenantRoutes.sessions.delete + `/${id}`).pipe(map(x => x.value))
    }

    getTerms(): Observable<IKeyValue[]> {
        return this.httpClient.get<TaskResult<IKeyValue[]>>(TenantRoutes.sessions.terms).pipe(map(x => x.value))
    }

    //#region Subscription plans
    getPlan(id: any): Observable<SubPlanForm> {
        return this.httpClient.get<TaskResult<SubPlanForm>>(TenantRoutes.plans.find + `/${id}`).pipe(map(x => x.value))
    }

    getPlans(): Observable<Array<SubPlanForm>> {
        return this.httpClient.get<TaskResult<Array<SubPlanForm>>>(TenantRoutes.plans.all ).pipe(map(x => x.value))
    }

    planResources(): Observable<Array<any>> {
        return this.httpClient.get<TaskResult<Array<any>>>(TenantRoutes.plans.resources ).pipe(map(x => x.value))
    }

    createPlan(data: any): Observable<any> {
        return this.httpClient.post<TaskResult<any>>(TenantRoutes.plans.add, data).pipe(map(x => x.value))
    }

    updatePlan(data: any): Observable<any> {
        return this.httpClient.put<TaskResult<any>>(TenantRoutes.plans.update, data).pipe(map(x => x.value))
    }

    deletePlan(id: any): Observable<any> {
        return this.httpClient.delete<TaskResult<any>>(TenantRoutes.plans.delete + `/${id}`).pipe(map(x => x.value))
    }
    //#endregion
    

    //#region Subscriptions
    getSubscription(id: any): Observable<SubPlanForm> {
        return this.httpClient.get<TaskResult<SubPlanForm>>(TenantRoutes.subscriptions.find + `/${id}`).pipe(map(x => x.value))
    }

    getSubscriptions(q: QueryForm): Observable<SmartTableResult<SubscriptionList>> {
        return this.httpClient.get<TaskResult<SmartTableResult<SubscriptionList>>>(TenantRoutes.subscriptions.search + `/?q=${q.query}&para=${q.para}&p=${q.page}&s=${q.size}` ).pipe(map(x => x.value))
    }

    createSubscriptions(data: any): Observable<any> {
        return this.httpClient.post<TaskResult<any>>(TenantRoutes.subscriptions.add, data).pipe(map(x => x.value))
    }

    updateSubscriptions(data: any): Observable<any> {
        return this.httpClient.put<TaskResult<any>>(TenantRoutes.subscriptions.update, data).pipe(map(x => x.value))
    }

    deleteSubscription(id: any): Observable<any> {
        return this.httpClient.delete<TaskResult<any>>(TenantRoutes.subscriptions.delete + `/${id}`).pipe(map(x => x.value))
    }
    //#endregion

    //#region payout accounts
    getPayoutAccounts(q: QueryForm): Observable<SmartTableResult<PayoutAccountDto>> {
        return this.httpClient.get<TaskResult<SmartTableResult<PayoutAccountDto>>>(TenantRoutes.payoutAccount.search + `/?print=false&q=${q.query}&para=${q.para}&p=${q.page}&s=${q.size}`).pipe(map(x => x.value))
    }

    createPayoutAccount(data:any): Observable<any> {
        return this.httpClient.post<TaskResult<any>>(TenantRoutes.payoutAccount.create, data).pipe(map(x => x.value))
    }

    payoutHistory(q: QueryForm): Observable<SmartTableResult<PayoutDto>> {
        return this.httpClient.get<TaskResult<SmartTableResult<PayoutDto>>>(TenantRoutes.payoutAccount.history + `/?q=${q.query}&para=${q.para}&p=${q.page}&s=${q.size}`).pipe(map(x => x.value))
    }

    printPayoutHistory(q: QueryForm): Observable<any> {
        return this.httpClient.get(TenantRoutes.payoutAccount.printHistory + `/?print=false&q=${q.query}&para=${q.para}&p=${q.page}&s=${q.size}`, { responseType: "blob", observe: "response" })
    }

    changePayoutAccountStatus(id: number, enable: boolean): Observable<any> {
        return this.httpClient.put<TaskResult<any>>(TenantRoutes.payoutAccount.changeStatus + `/?id=${id}&en=${enable}`, {}).pipe(map(x => x.value))
    }

    getBanks(): Observable<IKeyValue[]> {
        return this.httpClient.get<TaskResult<IKeyValue[]>>(TenantRoutes.payoutAccount.getBanks).pipe(map(x => x.value))
    }

    nameInquiry(id: any, acct: string): Observable<any> {
        return this.httpClient.get<TaskResult<IKeyValue[]>>(TenantRoutes.payoutAccount.nameInquiry + `?id=${id}&acct=${acct}`).pipe(map(x => x.value))
    }

    //#endregion

    //#region Miscelleneous
    

    //#endregion
}
