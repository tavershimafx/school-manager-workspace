import { IModelBase } from "@models/app.models"

export interface SchoolListDto extends IModelBase{
    name: string
    logo: string
    primaryDomain: string
    shortCode: string
    abbreviation: string
    status: string
    email: string
    address: string
}

export interface SchoolForm extends IModelBase{
    name: string
    primaryDomain: string
    shortCode: string
    abbreviation: string
    status: string
    superUserEmail: string
    address: string
}

export interface SubPlanForm extends IModelBase{
    name: string
    description: string
    status: string
    unitCost:number
    resources: number[]
}

export interface ScmResourceListDto extends IModelBase{
  name: string
  status: string
  description: string
  children: ScmResourceListDto[]
}

export interface SubscriptionList{
    id: number
  schooCode: string
  schoolName: string
  planName: string
  startDate: Date
  endDate: Date
  status: string
}

export interface SubscriptionForm{
    id: number
  schoolId: number
  planId: number
  startDate: Date
  endDate: Date
  status: string
}

export interface ISessionDto extends IModelBase{
  name: string
  index: number
  status: string
  startDate?: Date
  endDate?: Date
}

export interface PayoutAccountDto extends IModelBase{
  accountName: string;
  accountNumber: string;
  bankName: string;
  bankCode: string;
  status: string
}

export interface PayoutDto extends IModelBase{
  accountName: string;
  accountNumber: string;
  bankName: string;
  amount: number;
  payoutStatus: string
}