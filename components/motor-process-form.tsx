"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { Plus, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { MotorProcessData, PropertyPair } from "@/types"
import { exportMotorProcessToExcel } from "@/lib/excel-export"

interface MotorProcessFormProps {
  motorData: MotorProcessData
  onMotorChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  onMotorArrayChange: (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
    field: keyof MotorProcessData,
    subField?: "key" | "value",
  ) => void
  onAddMotorArrayItem: (field: keyof MotorProcessData) => void
  onRemoveMotorArrayItem: (field: keyof MotorProcessData, index: number) => void
  onMotorSubmit: (e: React.FormEvent) => void
}

export const MotorProcessForm: React.FC<MotorProcessFormProps> = ({
  motorData,
  onMotorChange,
  onMotorArrayChange,
  onAddMotorArrayItem,
  onRemoveMotorArrayItem,
  onMotorSubmit,
}) => {
  const [customMotor, setCustomMotor] = useState("")

  useEffect(() => {
    if (motorData.motorName !== "Other") {
      setCustomMotor("")
    }
  }, [motorData.motorName])

  const handleCustomMotorChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCustomMotor(e.target.value)
  }

  const handleMotorNameSubmit = () => {
    if (motorData.motorName === "Other" && customMotor.trim()) {
      onMotorChange({
        target: {
          name: "motorName",
          value: customMotor,
        },
      } as React.ChangeEvent<HTMLInputElement>)
    }
  }

  const handleExportToExcel = () => {
    if (!motorData.projectName.trim()) {
      alert("Please fill in the project name before exporting")
      return
    }
    exportMotorProcessToExcel(motorData)
  }

  const renderPropertyDropdowns = (fieldName: keyof MotorProcessData, label: string, values: PropertyPair[]) => (
    <div className="col-span-full space-y-4">
      <Label className="text-sm font-semibold text-foreground">{label}</Label>
      <div className="space-y-4">
        {values.slice(0, 3).map((property, index) => (
          <div key={`${fieldName}-${index}`} className="grid grid-cols-2 gap-3">
            <Input
              type="text"
              value={property.key}
              onChange={(e) => onMotorArrayChange(e, index, fieldName, "key")}
              placeholder="Enter Property Name"
            />
            <Input
              type="text"
              value={property.value}
              onChange={(e) => onMotorArrayChange(e, index, fieldName, "value")}
              placeholder="Enter Property Value"
            />
          </div>
        ))}
      </div>
      <Button
        type="button"
        variant="outline"
        onClick={() => onAddMotorArrayItem(fieldName)}
        className="flex items-center gap-2"
      >
        <Plus size={16} />
        Add Property
      </Button>
    </div>
  )

  return (
    <Card className="w-full mt-8">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-2xl font-bold">Motor Process Details</CardTitle>
        <Button
          type="button"
          onClick={handleExportToExcel}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
        >
          <Download size={20} />
          Export to Excel
        </Button>
      </CardHeader>
      <CardContent>
        <form onSubmit={onMotorSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="projectName">Project Name</Label>
            <Input
              id="projectName"
              name="projectName"
              value={motorData.projectName}
              onChange={onMotorChange}
              placeholder="Enter Project Name"
            />
          </div>

          <div>
            <Label htmlFor="motorName">Motor Name</Label>
            <Textarea
              id="motorName"
              name="motorName"
              value={motorData.motorName}
              onChange={onMotorChange}
              placeholder="Enter Motor Name"
            />
            {motorData.motorName === "Other" && (
              <Textarea
                className="mt-3"
                placeholder="Enter custom motor name"
                value={customMotor}
                onChange={handleCustomMotorChange}
                onBlur={handleMotorNameSubmit}
              />
            )}
          </div>

          <div>
            <Label htmlFor="dateOfReceipt">Date of Receipt of Hardware</Label>
            <Input
              id="dateOfReceipt"
              name="dateOfReceipt"
              type="date"
              value={motorData.dateOfReceipt}
              onChange={onMotorChange}
            />
          </div>

          <div>
            <Label htmlFor="dateOfInspection">Date of Hardware Inspection</Label>
            <Input
              id="dateOfInspection"
              name="dateOfInspection"
              type="date"
              value={motorData.dateOfInspection}
              onChange={onMotorChange}
            />
          </div>

          <div>
            <Label htmlFor="hardwareReadiness">Hardware Readiness</Label>
            <Input
              id="hardwareReadiness"
              name="hardwareReadiness"
              type="date"
              value={motorData.hardwareReadiness}
              onChange={onMotorChange}
            />
          </div>

          <div>
            <Label htmlFor="rawMaterialProcessingDate">Raw Material Processing (Date)</Label>
            <Input
              id="rawMaterialProcessingDate"
              name="rawMaterialProcessingDate"
              type="date"
              value={motorData.rawMaterialProcessingDate}
              onChange={onMotorChange}
            />
          </div>

          <div>
            <Label htmlFor="rawMaterialProcessingText">Raw Material Processing (Details)</Label>
            <Input
              id="rawMaterialProcessingText"
              name="rawMaterialProcessingText"
              value={motorData.rawMaterialProcessingText}
              onChange={onMotorChange}
              placeholder="Notes / vendor / lot / etc."
            />
          </div>

          <div>
            <Label htmlFor="batchQualificationDate">Batch Qualification Date</Label>
            <Input
              id="batchQualificationDate"
              name="batchQualificationDate"
              type="date"
              value={motorData.batchQualificationDate}
              onChange={onMotorChange}
            />
          </div>

          {renderPropertyDropdowns(
            "qualificationProperties",
            "Qualification Properties",
            motorData.qualificationProperties,
          )}

          <div>
            <Label>Master Batch Mixing</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Master batch mixing details"
                name="masterBatchMixingDescription"
                value={motorData.masterBatchMixingDescription}
                onChange={onMotorChange}
              />
              <Input
                type="date"
                name="masterBatchMixing"
                value={motorData.masterBatchMixing}
                onChange={onMotorChange}
              />
            </div>
          </div>

          <div>
            <Label>Casting of Propellant</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Casting of propellant details"
                name="castingofpropellantdetails"
                value={motorData.castingofpropellantdetails}
                onChange={onMotorChange}
              />
              <Input
                type="date"
                name="castingOfPropellant"
                value={motorData.castingOfPropellant}
                onChange={onMotorChange}
              />
            </div>
          </div>

          <div>
            <Label>Curing of Motor</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Curing of Motor details"
                name="curingofmotordetails"
                value={motorData.curingofmotordetails}
                onChange={onMotorChange}
              />
              <Input type="date" name="curingOfMotor" value={motorData.curingOfMotor} onChange={onMotorChange} />
            </div>
          </div>

          <div>
            <Label>Post-Cure Operation</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Post-Cure Operation details"
                name="postcureoperationdetails"
                value={motorData.postcureoperationdetails}
                onChange={onMotorChange}
              />
              <Input
                type="date"
                name="postCureOperation"
                value={motorData.postCureOperation}
                onChange={onMotorChange}
              />
            </div>
          </div>

          <div>
            <Label>Post-Cure Trimming</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Post-Cure Trimming details"
                name="postcuretrimmingdetails"
                value={motorData.postcuretrimmingdetails}
                onChange={onMotorChange}
              />
              <Input type="date" name="postCureTrimming" value={motorData.postCureTrimming} onChange={onMotorChange} />
            </div>
          </div>

          <div>
            <Label>Loose Flap Filling & Inhibition</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Loose Flap Filling & Inhibition"
                name="looseflapfillinginhibition"
                value={motorData.looseflapfillinginhibition}
                onChange={onMotorChange}
              />
              <Input type="date" name="looseFlapFilling" value={motorData.looseFlapFilling} onChange={onMotorChange} />
            </div>
          </div>

          {renderPropertyDropdowns(
            "propellantMotorProperties",
            "Propellant Motor Properties",
            motorData.propellantMotorProperties,
          )}

          <div>
            <Label>Main Motor NDT</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Main motor NDT"
                name="mainmotorndt"
                value={motorData.mainmotorndt}
                onChange={onMotorChange}
              />
              <Input type="date" name="mainMotorNDT" value={motorData.mainMotorNDT} onChange={onMotorChange} />
            </div>
          </div>

          <div>
            <Label htmlFor="dateOfReadinessForDispatch">Date of Readiness for Dispatch</Label>
            <Input
              id="dateOfReadinessForDispatch"
              name="dateOfReadinessForDispatch"
              type="date"
              value={motorData.dateOfReadinessForDispatch}
              onChange={onMotorChange}
            />
          </div>

          <div>
            <Label htmlFor="dateOfDispatch">Date of Dispatch to Project</Label>
            <Input
              id="dateOfDispatch"
              name="dateOfDispatch"
              type="date"
              value={motorData.dateOfDispatch}
              onChange={onMotorChange}
            />
          </div>

          <div>
            <Label htmlFor="motorStatusDate">Status Date</Label>
            <Input
              id="motorStatusDate"
              name="motorStatusDate"
              type="date"
              value={motorData.motorStatusDate}
              onChange={onMotorChange}
            />
          </div>

          <div>
            <Label htmlFor="motorStatusText">Status Details</Label>
            <Textarea
              id="motorStatusText"
              name="motorStatusText"
              value={motorData.motorStatusText}
              onChange={onMotorChange}
              placeholder="Status generation notes / observations / approvals"
              className="min-h-[100px]"
            />
          </div>

          <Button type="submit" className="col-span-full py-4 text-lg font-semibold">
            Save Motor Process Details
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
