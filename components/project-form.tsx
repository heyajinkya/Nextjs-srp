"use client"

import type React from "react"
import { Plus, Minus, Download, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ProjectAutocomplete } from "@/components/project-autocomplete"
import type { ProjectFormData, Project } from "@/types"
import { exportProjectToExcel } from "@/lib/excel-export"

interface ProjectFormProps {
  formData: ProjectFormData
  photo: File | null
  projects: Project[]
  onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  onArrayChange: (e: React.ChangeEvent<HTMLInputElement>, index: number, field: keyof ProjectFormData) => void
  onAddArrayItem: (field: keyof ProjectFormData) => void
  onRemoveArrayItem: (field: keyof ProjectFormData, index: number) => void
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onSubmit: (e: React.FormEvent) => void
  onProjectLoad: (project: Project) => void
  onFormReset: () => void
}

export const ProjectForm: React.FC<ProjectFormProps> = ({
  formData,
  photo,
  projects,
  onFormChange,
  onArrayChange,
  onAddArrayItem,
  onRemoveArrayItem,
  onFileChange,
  onSubmit,
  onProjectLoad,
  onFormReset,
}) => {
  const handleExportToExcel = () => {
    if (!formData.name.trim()) {
      alert("Please fill in the project name before exporting")
      return
    }
    exportProjectToExcel(formData)
  }

  const handleProjectNameChange = (value: string) => {
    onFormChange({
      target: { name: "name", value },
    } as React.ChangeEvent<HTMLInputElement>)
  }

  const handleProjectSelect = (project: Project) => {
    onProjectLoad(project)
  }

  const renderArrayField = (fieldName: keyof ProjectFormData, label: string, placeholder: string, values: string[]) => (
    <div className="space-y-3">
      <Label className="text-sm font-semibold text-foreground">{label}:</Label>
      <div className="space-y-3">
        {values.map((value, index) => (
          <div key={`${fieldName}-${index}`} className="flex gap-3">
            <Input
              type="text"
              placeholder={placeholder}
              value={value}
              onChange={(e) => onArrayChange(e, index, fieldName)}
              className="flex-1"
            />
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => onRemoveArrayItem(fieldName, index)}
              className="text-destructive hover:text-destructive-foreground hover:bg-destructive"
            >
              <Minus size={20} />
            </Button>
          </div>
        ))}
      </div>
      <Button
        type="button"
        variant="outline"
        onClick={() => onAddArrayItem(fieldName)}
        className="flex items-center gap-2"
      >
        <Plus size={18} />
        Add {label.split(" ")[0]}
      </Button>
    </div>
  )

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-2xl font-bold">Add New Project/Assignment/DICOE</CardTitle>
        <div className="flex gap-2">
          <Button
            type="button"
            onClick={onFormReset}
            variant="outline"
            className="flex items-center gap-2 bg-transparent"
          >
            <RotateCcw size={20} />
            Reset Form
          </Button>
          <Button
            type="button"
            onClick={handleExportToExcel}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
          >
            <Download size={20} />
            Export to Excel
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="col-span-full">
            <Label htmlFor="name">Project Name</Label>
            <ProjectAutocomplete
              projects={projects}
              value={formData.name}
              onValueChange={handleProjectNameChange}
              onProjectSelect={handleProjectSelect}
              placeholder="Type to search existing projects or enter new project name..."
            />
          </div>

          <div className="col-span-full">
            <Label htmlFor="code">Project Code</Label>
            <Input
              id="code"
              name="code"
              placeholder="Project Code"
              value={formData.code}
              onChange={onFormChange}
              required
            />
          </div>

          <div className="md:col-span-1">
            <Label htmlFor="date">Project Date</Label>
            <Input id="date" name="date" type="date" value={formData.date} onChange={onFormChange} />
          </div>

          <div className="col-span-full">
            <Label htmlFor="objective">Objective as per PDR</Label>
            <Textarea
              id="objective"
              name="objective"
              placeholder="Objective as per PDR"
              value={formData.objective}
              onChange={onFormChange}
              className="min-h-[100px]"
            />
          </div>

          <div className="col-span-full">
            <Label htmlFor="scopeLab">Scope of Work of Laboratory</Label>
            <Textarea
              id="scopeLab"
              name="scopeLab"
              placeholder="Scope of Work of Laboratory"
              value={formData.scopeLab}
              onChange={onFormChange}
              className="min-h-[100px]"
            />
          </div>

          <div className="col-span-full">
            <Label htmlFor="scopeSRP">Scope of SRP</Label>
            <Textarea
              id="scopeSRP"
              name="scopeSRP"
              placeholder="Scope of SRP"
              value={formData.scopeSRP}
              onChange={onFormChange}
              className="min-h-[100px]"
            />
          </div>

          <div className="col-span-full">
            {renderArrayField("drdsOfficers", "DRDS Officers", "Enter DRDS Officer Name", formData.drdsOfficers)}
          </div>

          <div className="col-span-full">
            {renderArrayField("drtcOfficers", "DRTC Officers", "Enter DRTC Officer Name", formData.drtcOfficers)}
          </div>

          <div className="col-span-full">
            {renderArrayField("gocoManpower", "GoCo Manpower", "Enter Worker Name", formData.gocoManpower)}
          </div>

          <div className="col-span-full">
            <Label htmlFor="photo">Project Photo (JPEG only)</Label>
            <Input
              id="photo"
              type="file"
              accept="image/jpeg"
              onChange={onFileChange}
              className="file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-secondary file:text-secondary-foreground hover:file:bg-secondary/80"
            />
            {photo && <p className="mt-2 text-sm text-muted-foreground">Selected file: {photo.name}</p>}
          </div>

          <Button type="submit" className="col-span-full py-4 text-lg font-semibold">
            Add Project
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
