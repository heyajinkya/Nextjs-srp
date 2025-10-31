export interface ProjectFormData {
  name: string
  code: string
  date: string
  objective: string
  scopeLab: string
  scopeSRP: string
  drdsOfficers: string[]
  drtcOfficers: string[]
  gocoManpower: string[]
}

export interface Project extends ProjectFormData {
  _id: string
  motorProcessData?: MotorProcessData
}

export interface PropertyPair {
  key: string
  value: string
}

export interface MotorProcessData {
  projectName: string
  motorName: string
  motorNameDetails: string
  dateOfReceipt: string
  dateOfInspection: string
  hardwareReadiness: string
  rawMaterialProcessingDate: string
  rawMaterialProcessingText: string
  batchQualificationDate: string
  qualificationProperties: PropertyPair[]
  masterBatchMixing: string
  masterBatchMixingDescription: string
  castingOfPropellant: string
  castingofpropellantdetails: string
  curingOfMotor: string
  curingofmotordetails: string
  postCureOperation: string
  postcureoperationdetails: string
  postCureTrimming: string
  postcuretrimmingdetails: string
  looseFlapFilling: string
  looseflapfillinginhibition: string
  propellantMotorProperties: PropertyPair[]
  mainMotorNDT: string
  mainmotorndt: string
  dateOfReadinessForDispatch: string
  dateOfDispatch: string
  motorStatusDate: string
  motorStatusText: string
}



export type UserRole = "admin" | "viewer"

export interface User {
  id: string
  email: string
  password: string
  role: UserRole
  createdAt: string
}

export interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string, role: UserRole) => Promise<void>
  logout: () => void
}
