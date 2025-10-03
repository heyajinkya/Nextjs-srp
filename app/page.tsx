"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { FileSpreadsheet, Settings, FolderOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProjectForm } from "@/components/project-form"
import { MotorProcessForm } from "@/components/motor-process-form"
import { ProjectList } from "@/components/project-list"
import type { ProjectFormData, MotorProcessData, Project, PropertyPair } from "@/types"
import { exportCombinedToExcel } from "@/lib/excel-export"
import { useLocalStorage } from "@/hooks/use-local-storage"
import Link from "next/link"

export default function Home() {
  const searchParams = useSearchParams()

  // Project form state
  const [formData, setFormData] = useState<ProjectFormData>({
    name: "",
    code: "",
    date: "",
    objective: "",
    scopeLab: "",
    scopeSRP: "",
    drdsOfficers: [""],
    drtcOfficers: [""],
    gocoManpower: [""],
  })

  const [photo, setPhoto] = useState<File | null>(null)
  const [projects, setProjects] = useLocalStorage<Project[]>("srp-projects", [])

  // Motor process panel toggle
  const [showMotorProcess, setShowMotorProcess] = useState(false)

  // Motor process state
  const [motorData, setMotorData] = useState<MotorProcessData>({
    projectName: "",
    motorName: "",
    motorNameDetails: "",
    dateOfReceipt: "",
    dateOfInspection: "",
    hardwareReadiness: "",
    rawMaterialProcessingDate: "",
    rawMaterialProcessingText: "",
    batchQualificationDate: "",
    qualificationProperties: Array(5)
      .fill(null)
      .map(() => ({ key: "", value: "" })),
    masterBatchMixing: "",
    masterBatchMixingDescription: "",
    castingOfPropellant: "",
    castingofpropellantdetails: "",
    curingOfMotor: "",
    curingofmotordetails: "",
    postCureOperation: "",
    postcureoperationdetails: "",
    postCureTrimming: "",
    postcuretrimmingdetails: "",
    looseFlapFilling: "",
    looseflapfillinginhibition: "",
    propellantMotorProperties: Array(5)
      .fill(null)
      .map(() => ({ key: "", value: "" })),
    mainMotorNDT: "",
    mainmotorndt: "",
    dateOfReadinessForDispatch: "",
    dateOfDispatch: "",
    motorStatusDate: "",
    motorStatusText: "",
  })

  const [currentProjectId, setCurrentProjectId] = useState<string | null>(null)
  const [originalProjectName, setOriginalProjectName] = useState<string>("")

  useEffect(() => {
    const loadProjectParam = searchParams.get("loadProject")
    if (loadProjectParam) {
      try {
        const project: Project = JSON.parse(decodeURIComponent(loadProjectParam))
        handleProjectLoad(project)
        window.history.replaceState({}, "", "/")
      } catch (error) {
        console.error("Error loading project from URL:", error)
      }
    }
  }, [searchParams])

  const handleProjectLoad = (project: Project) => {
    setCurrentProjectId(project._id)
    setOriginalProjectName(project.name)

    setFormData({
      name: project.name,
      code: project.code,
      date: project.date,
      objective: project.objective,
      scopeLab: project.scopeLab,
      scopeSRP: project.scopeSRP,
      drdsOfficers: project.drdsOfficers.length > 0 ? project.drdsOfficers : [""],
      drtcOfficers: project.drtcOfficers.length > 0 ? project.drtcOfficers : [""],
      gocoManpower: project.gocoManpower.length > 0 ? project.gocoManpower : [""],
    })

    if (project.motorProcessData) {
      setMotorData(project.motorProcessData)
    } else {
      setMotorData({
        projectName: project.name,
        motorName: "",
        motorNameDetails: "",
        dateOfReceipt: "",
        dateOfInspection: "",
        hardwareReadiness: "",
        rawMaterialProcessingDate: "",
        rawMaterialProcessingText: "",
        batchQualificationDate: "",
        qualificationProperties: Array(5)
          .fill(null)
          .map(() => ({ key: "", value: "" })),
        masterBatchMixing: "",
        masterBatchMixingDescription: "",
        castingOfPropellant: "",
        castingofpropellantdetails: "",
        curingOfMotor: "",
        curingofmotordetails: "",
        postCureOperation: "",
        postcureoperationdetails: "",
        postCureTrimming: "",
        postcuretrimmingdetails: "",
        looseFlapFilling: "",
        looseflapfillinginhibition: "",
        propellantMotorProperties: Array(5)
          .fill(null)
          .map(() => ({ key: "", value: "" })),
        mainMotorNDT: "",
        mainmotorndt: "",
        dateOfReadinessForDispatch: "",
        dateOfDispatch: "",
        motorStatusDate: "",
        motorStatusText: "",
      })
    }

    setPhoto(null)

    const motorDataMessage = project.motorProcessData ? " (including motor process data)" : ""
    alert(`Project "${project.name}" loaded successfully${motorDataMessage}! You can now modify and export the data.`)
  }

  const handleFormReset = () => {
    setCurrentProjectId(null)
    setOriginalProjectName("")

    setFormData({
      name: "",
      code: "",
      date: "",
      objective: "",
      scopeLab: "",
      scopeSRP: "",
      drdsOfficers: [""],
      drtcOfficers: [""],
      gocoManpower: [""],
    })

    setPhoto(null)
    setMotorData({
      projectName: "",
      motorName: "",
      motorNameDetails: "",
      dateOfReceipt: "",
      dateOfInspection: "",
      hardwareReadiness: "",
      rawMaterialProcessingDate: "",
      rawMaterialProcessingText: "",
      batchQualificationDate: "",
      qualificationProperties: Array(5)
        .fill(null)
        .map(() => ({ key: "", value: "" })),
      masterBatchMixing: "",
      masterBatchMixingDescription: "",
      castingOfPropellant: "",
      castingofpropellantdetails: "",
      curingOfMotor: "",
      curingofmotordetails: "",
      postCureOperation: "",
      postcureoperationdetails: "",
      postCureTrimming: "",
      postcuretrimmingdetails: "",
      looseFlapFilling: "",
      looseflapfillinginhibition: "",
      propellantMotorProperties: Array(5)
        .fill(null)
        .map(() => ({ key: "", value: "" })),
      mainMotorNDT: "",
      mainmotorndt: "",
      dateOfReadinessForDispatch: "",
      dateOfDispatch: "",
      motorStatusDate: "",
      motorStatusText: "",
    })
  }

  const handleProjectChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const newFormData = { ...formData, [e.target.name]: e.target.value }
    setFormData(newFormData)

    if (e.target.name === "name") {
      setMotorData((prev) => ({
        ...prev,
        projectName: e.target.value,
      }))
    }
  }

  const handleProjectArrayChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
    field: keyof ProjectFormData,
  ) => {
    const next = [...(formData[field] as string[])]
    next[index] = e.target.value
    setFormData({ ...formData, [field]: next })
  }

  const addProjectArrayItem = (field: keyof ProjectFormData) => {
    const currentArray = formData[field] as string[]
    setFormData({ ...formData, [field]: [...currentArray, ""] })
  }

  const removeProjectArrayItem = (field: keyof ProjectFormData, index: number) => {
    const currentArray = formData[field] as string[]
    const next = currentArray.filter((_, i) => i !== index)
    setFormData({ ...formData, [field]: next })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhoto(e.target.files?.[0] || null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const isEditingExisting = currentProjectId && formData.name === originalProjectName

      if (isEditingExisting) {
        // Update existing project
        const updatedProjects = projects.map((project) =>
          project._id === currentProjectId
            ? {
                ...project,
                name: formData.name,
                code: formData.code,
                date: formData.date,
                objective: formData.objective,
                scopeLab: formData.scopeLab,
                scopeSRP: formData.scopeSRP,
                drdsOfficers: formData.drdsOfficers.filter((officer) => officer.trim()),
                drtcOfficers: formData.drtcOfficers.filter((officer) => officer.trim()),
                gocoManpower: formData.gocoManpower.filter((worker) => worker.trim()),
                motorProcessData: motorData.motorName.trim() || motorData.dateOfReceipt.trim() ? motorData : undefined,
              }
            : project,
        )
        setProjects(updatedProjects)
        alert("Project updated successfully!")
      } else {
        // Create new project (either no project was loaded or name was changed)
        const newProject: Project = {
          _id: Date.now().toString(),
          name: formData.name,
          code: formData.code,
          date: formData.date,
          objective: formData.objective,
          scopeLab: formData.scopeLab,
          scopeSRP: formData.scopeSRP,
          drdsOfficers: formData.drdsOfficers.filter((officer) => officer.trim()),
          drtcOfficers: formData.drtcOfficers.filter((officer) => officer.trim()),
          gocoManpower: formData.gocoManpower.filter((worker) => worker.trim()),
          motorProcessData: motorData.motorName.trim() || motorData.dateOfReceipt.trim() ? motorData : undefined,
        }

        const updatedProjects = [...projects, newProject]
        setProjects(updatedProjects)
        alert("New project created successfully!")

        setCurrentProjectId(newProject._id)
        setOriginalProjectName(newProject.name)
      }

      // Don't reset form after save to allow continued editing
    } catch (err) {
      console.error(err)
      alert("Error saving project")
    }
  }

  const handleMotorChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setMotorData({ ...motorData, [e.target.name]: e.target.value })
  }

  const handleMotorArrayChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
    field: keyof MotorProcessData,
    subField?: "key" | "value",
  ) => {
    const currentArray = motorData[field] as PropertyPair[]
    const next = [...currentArray]

    if (subField) {
      next[index] = { ...next[index], [subField]: e.target.value }
    } else {
      ;(next as any)[index] = e.target.value
    }

    setMotorData({ ...motorData, [field]: next })
  }

  const addMotorArrayItem = (field: keyof MotorProcessData) => {
    const currentArray = motorData[field] as PropertyPair[]
    setMotorData({ ...motorData, [field]: [...currentArray, { key: "", value: "" }] })
  }

  const removeMotorArrayItem = (field: keyof MotorProcessData, index: number) => {
    const currentArray = motorData[field] as PropertyPair[]
    const next = currentArray.filter((_, i) => i !== index)
    setMotorData({ ...motorData, [field]: next })
  }

  const handleMotorSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (formData.name.trim()) {
        if (currentProjectId) {
          const updatedProjects = projects.map((project) =>
            project._id === currentProjectId ? { ...project, motorProcessData: motorData } : project,
          )
          setProjects(updatedProjects)
          alert("Motor process details updated successfully!")
        } else {
          const existingProjectIndex = projects.findIndex((p) => p.name === formData.name)
          if (existingProjectIndex >= 0) {
            const updatedProjects = [...projects]
            updatedProjects[existingProjectIndex] = {
              ...updatedProjects[existingProjectIndex],
              motorProcessData: motorData,
            }
            setProjects(updatedProjects)
            alert("Motor process details saved and linked to project!")
          } else {
            alert("Motor process details saved! Save the project to permanently store this data.")
          }
        }
      } else {
        alert("Motor process details saved! Add a project name to link this data.")
      }

      console.log("Motor data:", motorData)
    } catch (err) {
      console.error(err)
      alert("Error saving motor process details")
    }
  }

  const handleCombinedExport = () => {
    if (!formData.name.trim() || !motorData.projectName.trim()) {
      alert("Please fill in both project and motor process details before exporting combined data")
      return
    }
    exportCombinedToExcel(formData, motorData)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-background to-blue-50 dark:from-background dark:via-background dark:to-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-foreground mb-4">SRP Tracker System</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive project management and motor process tracking system with Excel export capabilities
          </p>
          <div className="mt-6">
            <Link href="/projects">
              <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                <FolderOpen size={16} />
                View All Projects
              </Button>
            </Link>
            <Link href="/tot">
              <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                <FolderOpen size={16} />
                Tot
              </Button>
            </Link>
          </div>
        </div>

        {currentProjectId && (
          <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <p className="text-sm text-blue-700 dark:text-blue-300">
              <strong>Editing Mode:</strong> You are currently editing "{originalProjectName}". Changes will update the
              existing project unless you change the project name.
            </p>
          </div>
        )}

        {/* Project Form */}
        <ProjectForm
          formData={formData}
          photo={photo}
          projects={projects}
          onFormChange={handleProjectChange}
          onArrayChange={handleProjectArrayChange}
          onAddArrayItem={addProjectArrayItem}
          onRemoveArrayItem={removeProjectArrayItem}
          onFileChange={handleFileChange}
          onSubmit={handleSubmit}
          onProjectLoad={handleProjectLoad}
          onFormReset={handleFormReset}
        />

        {/* Motor Process Toggle and Combined Export */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => setShowMotorProcess(!showMotorProcess)}
            className="flex items-center justify-center gap-3 px-8 py-4"
            size="lg"
          >
            <Settings size={20} />
            {showMotorProcess ? "Hide" : "Show"} Motor Process Details
          </Button>

          <Button
            onClick={handleCombinedExport}
            className="flex items-center justify-center gap-3 px-8 py-4 bg-purple-600 hover:bg-purple-700"
            size="lg"
          >
            <FileSpreadsheet size={20} />
            Export Combined Data
          </Button>
        </div>

        {/* Motor Process Form */}
        {showMotorProcess && (
          <MotorProcessForm
            motorData={motorData}
            onMotorChange={handleMotorChange}
            onMotorArrayChange={handleMotorArrayChange}
            onAddMotorArrayItem={addMotorArrayItem}
            onRemoveMotorArrayItem={removeMotorArrayItem}
            onMotorSubmit={handleMotorSubmit}
          />
        )}

        {/* Project List */}
        <ProjectList projects={projects} onProjectLoad={handleProjectLoad} />
      </div>
    </div>
  )
}
