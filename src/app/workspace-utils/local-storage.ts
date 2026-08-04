import { Injectable } from "@angular/core"

@Injectable({
    providedIn: "root"
})
export default class WorkspaceStorage{
    setItem(key: string, data: Object): any;
    setItem(key: string, data: string): any;

    setItem(key: string, data: object | string){
        if(data instanceof Object){
            localStorage.setItem(key, JSON.stringify(data))
        }else{
            localStorage.setItem(key, data)
        }
    }
    
    getItem(key: string): any{
        let d = localStorage.getItem(key)
        if(d && (d.startsWith("{") || d.startsWith("["))){
            return JSON.parse(d)
        }else{
            return d
        }
    }
    
    clear(){
        localStorage.clear()
    }
}