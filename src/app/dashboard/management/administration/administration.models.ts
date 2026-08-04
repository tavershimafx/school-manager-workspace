import { IModelBase } from "@models/app.models"


export interface IRole extends IModelBase{
  id: string
  name: string
  description?: string
  status?: string
  privileges?: IResource[] 
}

export interface IUserListDto extends IModelBase{
  userName: string
  fullName: string
  email: string
  dateCreated: Date
  lastLogin: Date
  status: string
  profilePicture: string
  roles?: string[]
}

export class AddUserDto{
  id?: number
  concurrencyStamp?: string
  firstName: string = ""
  lastName: string = ""
  email?: string
  phoneNumber?: string
  password?: string
  status: string = ""
  roleIds?: number[]
}

export interface IRolePrivilege extends IModelBase{
  roleId: string
  roleName: string
  resources: IResource[]
}

export interface IResource extends IModelBase{
  resourceId: number
  name: string
  read: boolean
  create: boolean
  update: boolean
  delete: boolean
  export: boolean
  import: boolean
}

export interface AppsettingDto extends IModelBase{
  key: string
  value: string
}

export interface SettingGroupDto extends IModelBase{
  name: string
  description: string
  icon: string
  detailsPage: string
  appSettings: AppsettingDto[]
}

export interface IAuditLog{
  user: string
  action: string
  description: string
  errorMessage: string
  controller: string
  route: string
  ipAddress: string
  httpMethod: string
  statusCode: number
  dateCreated: string
}

export interface IApiKey extends IModelBase{
  name: string
  appId: string
  secretKey: string
  status: string
  dateCreated: Date
  isSystem: boolean
}