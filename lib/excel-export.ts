import * as XLSX from "xlsx"
import type { ProjectFormData, MotorProcessData } from "@/types"

export const exportProjectToExcel = (formData: ProjectFormData) => {
  const workbook = XLSX.utils.book_new()

  // Create project data sheet
  const projectData = [
    ["Field", "Value"],
    ["Project Name", formData.name],
    ["Project Code", formData.code],
    ["Date", formData.date],
    ["Objective as per PDR", formData.objective],
    ["Scope of Work of Laboratory", formData.scopeLab],
    ["Scope of SRP", formData.scopeSRP],
    ["", ""],
    ["DRDS Officers", ""],
    ...formData.drdsOfficers
      .filter((officer) => officer.trim())
      .map((officer, index) => [`Officer ${index + 1}`, officer]),
    ["", ""],
    ["DRTC Officers", ""],
    ...formData.drtcOfficers
      .filter((officer) => officer.trim())
      .map((officer, index) => [`Officer ${index + 1}`, officer]),
    ["", ""],
    ["GoCo Manpower", ""],
    ...formData.gocoManpower.filter((worker) => worker.trim()).map((worker, index) => [`Worker ${index + 1}`, worker]),
  ]

  const worksheet = XLSX.utils.aoa_to_sheet(projectData)
  XLSX.utils.book_append_sheet(workbook, worksheet, "Project Details")

  // Export file
  const fileName = `${formData.name || "Project"}_${new Date().toISOString().split("T")[0]}.xlsx`
  XLSX.writeFile(workbook, fileName)
}

export const exportMotorProcessToExcel = (motorData: MotorProcessData) => {
  const workbook = XLSX.utils.book_new()

  // Create motor process data sheet
  const motorProcessData = [
    ["Field", "Value"],
    ["Project Name", motorData.projectName],
    ["Motor Name", motorData.motorName],
    ["Date of Receipt of Hardware", motorData.dateOfReceipt],
    ["Date of Hardware Inspection", motorData.dateOfInspection],
    ["Hardware Readiness", motorData.hardwareReadiness],
    ["Raw Material Processing Date", motorData.rawMaterialProcessingDate],
    ["Raw Material Processing Details", motorData.rawMaterialProcessingText],
    ["Batch Qualification Date", motorData.batchQualificationDate],
    ["", ""],
    ["Qualification Properties", ""],
    ...motorData.qualificationProperties
      .filter((prop) => prop.key.trim() || prop.value.trim())
      .map((prop) => [prop.key, prop.value]),
    ["", ""],
    ["Master Batch Mixing Description", motorData.masterBatchMixingDescription],
    ["Master Batch Mixing Date", motorData.masterBatchMixing],
    ["Casting of Propellant Details", motorData.castingofpropellantdetails],
    ["Casting of Propellant Date", motorData.castingOfPropellant],
    ["Curing of Motor Details", motorData.curingofmotordetails],
    ["Curing of Motor Date", motorData.curingOfMotor],
    ["Post-Cure Operation Details", motorData.postcureoperationdetails],
    ["Post-Cure Operation Date", motorData.postCureOperation],
    ["Post-Cure Trimming Details", motorData.postcuretrimmingdetails],
    ["Post-Cure Trimming Date", motorData.postCureTrimming],
    ["Loose Flap Filling Details", motorData.looseflapfillinginhibition],
    ["Loose Flap Filling Date", motorData.looseFlapFilling],
    ["", ""],
    ["Propellant Motor Properties", ""],
    ...motorData.propellantMotorProperties
      .filter((prop) => prop.key.trim() || prop.value.trim())
      .map((prop) => [prop.key, prop.value]),
    ["", ""],
    ["Main Motor NDT Details", motorData.mainmotorndt],
    ["Main Motor NDT Date", motorData.mainMotorNDT],
    ["Date of Readiness for Dispatch", motorData.dateOfReadinessForDispatch],
    ["Date of Dispatch to Project", motorData.dateOfDispatch],
    ["Status Date", motorData.motorStatusDate],
    ["Status Details", motorData.motorStatusText],
  ]

  const worksheet = XLSX.utils.aoa_to_sheet(motorProcessData)
  XLSX.utils.book_append_sheet(workbook, worksheet, "Motor Process")

  // Export file
  const fileName = `MotorProcess_${motorData.projectName || "Motor"}_${new Date().toISOString().split("T")[0]}.xlsx`
  XLSX.writeFile(workbook, fileName)
}

export const exportCombinedToExcel = (formData: ProjectFormData, motorData: MotorProcessData) => {
  const workbook = XLSX.utils.book_new()

  // Project sheet
  const projectData = [
    ["Field", "Value"],
    ["Project Name", formData.name],
    ["Project Code", formData.code],
    ["Date", formData.date],
    ["Objective as per PDR", formData.objective],
    ["Scope of Work of Laboratory", formData.scopeLab],
    ["Scope of SRP", formData.scopeSRP],
    ["", ""],
    ["DRDS Officers", ""],
    ...formData.drdsOfficers
      .filter((officer) => officer.trim())
      .map((officer, index) => [`Officer ${index + 1}`, officer]),
    ["", ""],
    ["DRTC Officers", ""],
    ...formData.drtcOfficers
      .filter((officer) => officer.trim())
      .map((officer, index) => [`Officer ${index + 1}`, officer]),
    ["", ""],
    ["GoCo Manpower", ""],
    ...formData.gocoManpower.filter((worker) => worker.trim()).map((worker, index) => [`Worker ${index + 1}`, worker]),
  ]

  const projectWorksheet = XLSX.utils.aoa_to_sheet(projectData)
  XLSX.utils.book_append_sheet(workbook, projectWorksheet, "Project Details")

  // Motor process sheet
  const motorProcessData = [
    ["Field", "Value"],
    ["Project Name", motorData.projectName],
    ["Motor Name", motorData.motorName],
    ["Date of Receipt of Hardware", motorData.dateOfReceipt],
    ["Date of Hardware Inspection", motorData.dateOfInspection],
    ["Hardware Readiness", motorData.hardwareReadiness],
    ["Raw Material Processing Date", motorData.rawMaterialProcessingDate],
    ["Raw Material Processing Details", motorData.rawMaterialProcessingText],
    ["Batch Qualification Date", motorData.batchQualificationDate],
    ["", ""],
    ["Qualification Properties", ""],
    ...motorData.qualificationProperties
      .filter((prop) => prop.key.trim() || prop.value.trim())
      .map((prop) => [prop.key, prop.value]),
    ["", ""],
    ["Master Batch Mixing Description", motorData.masterBatchMixingDescription],
    ["Master Batch Mixing Date", motorData.masterBatchMixing],
    ["Casting of Propellant Details", motorData.castingofpropellantdetails],
    ["Casting of Propellant Date", motorData.castingOfPropellant],
    ["Curing of Motor Details", motorData.curingofmotordetails],
    ["Curing of Motor Date", motorData.curingOfMotor],
    ["Post-Cure Operation Details", motorData.postcureoperationdetails],
    ["Post-Cure Operation Date", motorData.postCureOperation],
    ["Post-Cure Trimming Details", motorData.postcuretrimmingdetails],
    ["Post-Cure Trimming Date", motorData.postCureTrimming],
    ["Loose Flap Filling Details", motorData.looseflapfillinginhibition],
    ["Loose Flap Filling Date", motorData.looseFlapFilling],
    ["", ""],
    ["Propellant Motor Properties", ""],
    ...motorData.propellantMotorProperties
      .filter((prop) => prop.key.trim() || prop.value.trim())
      .map((prop) => [prop.key, prop.value]),
    ["", ""],
    ["Main Motor NDT Details", motorData.mainmotorndt],
    ["Main Motor NDT Date", motorData.mainMotorNDT],
    ["Date of Readiness for Dispatch", motorData.dateOfReadinessForDispatch],
    ["Date of Dispatch to Project", motorData.dateOfDispatch],
    ["Status Date", motorData.motorStatusDate],
    ["Status Details", motorData.motorStatusText],
  ]

  const motorWorksheet = XLSX.utils.aoa_to_sheet(motorProcessData)
  XLSX.utils.book_append_sheet(workbook, motorWorksheet, "Motor Process")

  // Export file
  const fileName = `Combined_${formData.name || "Project"}_${new Date().toISOString().split("T")[0]}.xlsx`
  XLSX.writeFile(workbook, fileName)
}
