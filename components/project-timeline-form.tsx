"use client"
import { useState, useEffect } from "react"
import { Plus, Trash2, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"

export type MilestoneKey =
  | "ToT Initiation & Identification of Technology (T0)"
  | "Presentation to Committee (T0+1)"
  | "CEC Constitution (T0+2)"
  | "TAC Constitution (T0+3)"
  | "Conduct & Minutes Preparation (T0+6)"
  | "Approval of CEC & TAC (T0+9)"
  | "EOI n. TNF (T0+10)"
  | "EOI b. CEC (T0+10)"
  | "One Page write-up (T0+10)"
  | "Correspondence with D12TM (T0+11)"
  | "Posting on Website (T0+14)"
  | "Vendor Response (T0+17)"
  | "TAC Capacity (T0+19)"
  | "TAC Reports (T0+21)"
  | "Reports DG (ACE to D12TM) (T0+23)"
  | "Draft LATOT by Division (T0+24)"
  | "Draft Approval (T0+26)"
  | "LATOT Signatures (T0+28)"

const MILESTONES: MilestoneKey[] = [
  "ToT Initiation & Identification of Technology (T0)",
  "Presentation to Committee (T0+1)",
  "CEC Constitution (T0+2)",
  "TAC Constitution (T0+3)",
  "Conduct & Minutes Preparation (T0+6)",
  "Approval of CEC & TAC (T0+9)",
  "EOI n. TNF (T0+10)",
  "EOI b. CEC (T0+10)",
  "One Page write-up (T0+10)",
  "Correspondence with D12TM (T0+11)",
  "Posting on Website (T0+14)",
  "Vendor Response (T0+17)",
  "TAC Capacity (T0+19)",
  "TAC Reports (T0+21)",
  "Reports DG (ACE to D12TM) (T0+23)",
  "Draft LATOT by Division (T0+24)",
  "Draft Approval (T0+26)",
  "LATOT Signatures (T0+28)",
]

type ProjectRow = {
  id: string
  project: string
  currentStatus: string
  cells: Record<MilestoneKey, string>
}

const emptyRow = (id: string): ProjectRow => {
  const cells = {} as Record<MilestoneKey, string>
  MILESTONES.forEach((m) => (cells[m] = ""))
  return { id, project: "", currentStatus: "", cells }
}

const STORAGE_KEY = "project-timeline-data"

interface ProjectTimelineFormProps {
  isViewerMode?: boolean
}

export default function ProjectTimelineForm({ isViewerMode = false }: ProjectTimelineFormProps) {
  const [rows, setRows] = useState<ProjectRow[]>([emptyRow("r1")])

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        const parsed: ProjectRow[] = JSON.parse(saved)
        if (parsed.length) setRows(parsed)
      } catch (e) {
        console.error("Failed to parse saved data", e)
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rows))
  }, [rows])

  function updateCell(rowId: string, milestone: MilestoneKey, value: string) {
    setRows((prev) => prev.map((r) => (r.id === rowId ? { ...r, cells: { ...r.cells, [milestone]: value } } : r)))
  }

  function updateProjectField(rowId: string, field: "project" | "currentStatus", value: string) {
    setRows((prev) => {
      return prev.map((r) => {
        if (r.id === rowId) {
          let newRow = { ...r, [field]: value }

          // Auto-fill if project name matches saved project
          if (field === "project" && value.trim()) {
            const saved = localStorage.getItem(STORAGE_KEY)
            if (saved) {
              try {
                const parsed: ProjectRow[] = JSON.parse(saved)
                const match = parsed.find((p) => p.project.toLowerCase() === value.toLowerCase())
                if (match) {
                  newRow = { ...match, id: r.id }
                }
              } catch (e) {
                console.error("Auto-fill parse error", e)
              }
            }
          }
          return newRow
        }
        return r
      })
    })
  }

  function addRow() {
    setRows((p) => [...p, emptyRow(`r${p.length + 1}`)])
  }

  function removeRow(id: string) {
    setRows((p) => p.filter((r) => r.id !== id))
  }

  function duplicateRow(row: ProjectRow) {
    const newId = `r${rows.length + 1}`
    setRows((p) => [...p, { ...row, id: newId }])
  }

  function calculateCompletion(row: ProjectRow): string {
    const total = MILESTONES.length
    const filled = MILESTONES.filter((m) => (row.cells[m] || "").trim() !== "").length
    if (filled === total) return "ToT Completed"
    return `${((filled / total) * 100).toFixed(2)}% Completed`
  }

  async function exportToExcel() {
    const XLSX = await import("xlsx")
    const headerCols = ["Project", "Current Status", ...MILESTONES]
    const data = rows.map((r) => {
      const obj: Record<string, string> = {
        Project: r.project,
        "Current Status": calculateCompletion(r),
      }
      MILESTONES.forEach((m) => (obj[m] = r.cells[m] || ""))
      return obj
    })

    const ws = XLSX.utils.json_to_sheet(data, { header: headerCols })
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, "Timeline")

    const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" })
    const blob = new Blob([wbout], { type: "application/octet-stream" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `project-timeline-${new Date().toISOString().split("T")[0]}.xlsx`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="p-6 max-w-full mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2 text-foreground">Project Timeline Form</h2>
        <p className="text-sm text-muted-foreground">
          Fill the cells and export to Excel. Completion status auto-calculated. Data is saved locally in your browser.
        </p>
      </div>

      <div className="flex gap-2 mb-4">
        {!isViewerMode && (
          <Button onClick={addRow} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white">
            <Plus size={16} />
            Add Row
          </Button>
        )}
        <Button onClick={exportToExcel} className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white">
          Export to Excel
        </Button>
      </div>

      <div className="overflow-auto border border-border rounded-lg">
        <table className="min-w-full table-auto">
          <thead className="bg-muted sticky top-0">
            <tr>
              <th className="p-2 border-b border-border text-left text-sm font-semibold">Project</th>
              <th className="p-2 border-b border-border text-left text-sm font-semibold">Status</th>
              {MILESTONES.map((m) => (
                <th key={m} className="p-2 border-b border-border max-w-[220px] text-left text-sm font-semibold">
                  <div className="whitespace-normal text-xs">{m}</div>
                </th>
              ))}
              {!isViewerMode && <th className="p-2 border-b border-border text-left text-sm font-semibold">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-border hover:bg-muted/50">
                <td className="p-2 border-r border-border w-40">
                  <input
                    value={r.project}
                    onChange={(e) => updateProjectField(r.id, "project", e.target.value)}
                    disabled={isViewerMode}
                    className="w-full border border-border rounded px-2 py-1 text-sm bg-background disabled:bg-muted disabled:cursor-not-allowed"
                    placeholder="Project name"
                  />
                </td>
                <td className="p-2 border-r border-border w-40 text-sm font-semibold text-foreground">
                  {calculateCompletion(r)}
                </td>
                {MILESTONES.map((m) => (
                  <td key={m} className="p-1 border-r border-border align-top min-w-[140px]">
                    <textarea
                      value={r.cells[m]}
                      onChange={(e) => updateCell(r.id, m, e.target.value)}
                      disabled={isViewerMode}
                      className="w-full h-16 text-xs resize-none border border-border rounded p-1 bg-background disabled:bg-muted disabled:cursor-not-allowed"
                      placeholder="enter notes / percent / dates"
                    />
                  </td>
                ))}
                {!isViewerMode && (
                  <td className="p-2 border-l border-border">
                    <div className="flex flex-col gap-2">
                      <Button
                        onClick={() => removeRow(r.id)}
                        size="sm"
                        variant="destructive"
                        className="flex items-center gap-1"
                      >
                        <Trash2 size={14} />
                        Remove
                      </Button>
                      <Button
                        onClick={() => duplicateRow(r)}
                        size="sm"
                        variant="outline"
                        className="flex items-center gap-1"
                      >
                        <Copy size={14} />
                        Duplicate
                      </Button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-sm text-muted-foreground">
        Notes: Data is saved locally in your browser (LocalStorage). Typing a known project name will auto-fill its
        details.
      </p>
    </div>
  )
}
