"use client"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProjectList } from "@/components/project-list"
import type { Project } from "@/types"
import { useLocalStorage } from "@/hooks/use-local-storage"

export default function ProjectsPage() {
  const router = useRouter()
  const [projects] = useLocalStorage<Project[]>("srp-projects", [])

  const handleProjectLoad = (project: Project) => {
    const projectData = encodeURIComponent(JSON.stringify(project))
    router.push(`/?loadProject=${projectData}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-background to-blue-50 dark:from-background dark:via-background dark:to-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button onClick={() => router.push("/")} variant="outline" size="sm" className="flex items-center gap-2">
            <ArrowLeft size={16} />
            Back to Main
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">All Projects</h1>
            <p className="text-muted-foreground">Browse and load existing projects into the main form</p>
          </div>
        </div>

        {/* Project List */}
        <ProjectList projects={projects} onProjectLoad={handleProjectLoad} />
      </div>
    </div>
  )
}
