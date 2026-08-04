import { Directive, ElementRef, Input, OnInit } from "@angular/core";

//export type classes = "bg-success-500" | "bg-warning-500" | "bg-danger-600" | "bg-primary-600"

@Directive({
    selector: "[badge]",
    standalone: false
})
export class BadgeDirective implements OnInit{
    bClass : string = "Active"
    @Input() showBackground: boolean = true
    @Input() get badge(){
        return this.bClass
    }

    set badge(cls: string){
        this.bClass = cls
        this.setBg()
    }
    constructor(private el: ElementRef){
        
    }

    ngOnInit(): void {
        this.setBg()
    }

    private setBg(){
        // we have to remove the previous classes else won't work
        this.el.nativeElement.classList.add(textColor(this.bClass))
        this.el.nativeElement.classList.add(borderColor(this.bClass))
        
        if(this.showBackground){
            this.el.nativeElement.classList.add(badgeBackground(this.bClass))
        }

        if(this.el.nativeElement.children.length > 1){
            this.el.nativeElement.children[0]?.classList.add(badgeDotColor(this.bClass))
        }
    }
}


export function badgeBackground(status: string): string {
    //status = status.split(" ")[0] text-green-700
    status = status.toLowerCase()
    switch (status) {
        case "active":
        case "assigned":
        case "published":
        case "completed":
        case "paid":
        case "200":
            return "bg-emerald-100"
        case "pending":
        case "suspended":
        case "400":
        case "404":
        case "archived":
            return "bg-amber-100"
        case "expired":
        case "unassigned":
        case "deleted":
        case "failed":
        case "500":
        case "401":
        case "system":
            return "bg-rose-100"
        case "taken":
        case "draft":
        case "partpayment":
            return "bg-blue-100";
        default:
            return "bg-surface-variant";
    }
}

export function textColor(status: string): string {
    //status = status.split(" ")[0]
    status = status.toLowerCase()
    switch (status) {
        case "active":
        case "assigned":
        case "published":
        case "paid":
        case "200":
        case "completed":
            return "text-emerald-700"
        case "pending":
        case "suspended":
        case "400":
        case "404":
        case "archived":
            return "text-yellow-700"
        case "expired":
        case "unassigned":
        case "deleted":
        case "failed":
        case "system":
        case "500":
        case "401":
            return "text-rose-700"
        case "taken":
        case "draft":
        case "partpayment":
            return "text-blue-700";
        default:
            return "text-on-surface-variant";
    }
}

export function badgeDotColor(status: string): string {
    //status = status.split(" ")[0]
    status = status.toLowerCase()
    switch (status) {
        case "active":
        case "assigned":
        case "published":
        case "paid":
        case "200":
        case "completed":
            return "bg-green-600"
        case "pending":
        case "suspended":
        case "archived":
        case "400":
        case "404":
        case "system":
            return "bg-orange-500"
        case "expired":
        case "unassigned":
        case "deleted":
        case "failed":
        case "500":
        case "401":
            return "bg-error"
        case "taken":
        case "draft":
        case "partpayment":
            return "bg-blue-600";
        default:
            return "bg-slate-400";
    }
}

export function borderColor(status: string): string {
    //status = status.split(" ")[0]
    status = status.toLowerCase()
    switch (status) {
        case "active":
        case "assigned":
        case "published":
        case "paid":
        case "200":
        case "completed":
            return "border-emerald-200"
        case "pending":
        case "suspended":
        case "archived":
        case "400":
        case "404":
        case "system":
            return "border-yellow-200"
        case "expired":
        case "unassigned":
        case "deleted":
        case "failed":
        case "500":
        case "401":
            return "border-rose-200"
        case "taken":
        case "draft":
        case "partpayment":
            return "border-blue-200";
        default:
            return "border-outline-variant";
    }
}
