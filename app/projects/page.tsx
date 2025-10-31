"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProjectList } from "@/components/project-list"
import type { Project } from "@/types"
import { useLocalStorage } from "@/hooks/use-local-storage"
import { useAuth } from "../../hooks/user-auth"

export default function ProjectsPage() {
  const router = useRouter()
  const { user, logout, isLoading } = useAuth()
  const [projects] = useLocalStorage<Project[]>("srp-projects", [])

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/auth")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-background to-blue-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const handleProjectLoad = (project: Project) => {
    const projectData = encodeURIComponent(JSON.stringify(project))
    router.push(`/?loadProject=${projectData}`)
  }

  const handleLogout = () => {
    logout()
    router.push("/auth")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-background to-blue-50 dark:from-background dark:via-background dark:to-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header with user info and logout */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <Button onClick={() => router.push("/")} variant="outline" size="sm" className="flex items-center gap-2">
              <ArrowLeft size={16} />
              Back to Main
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-foreground">All Projects</h1>
              <p className="text-muted-foreground">Browse and load existing projects into the main form</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="text-sm">
              <p className="text-muted-foreground">Logged in as:</p>
              <p className="font-semibold text-foreground">{user.email}</p>
              <p className="text-xs text-primary uppercase font-semibold">{user.role}</p>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="flex items-center gap-2 bg-transparent"
            >
              <LogOut size={16} />
              Logout
            </Button>
          </div>
        </div>

        {user.role === "viewer" && (
          <div className="mb-6 p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg">
            <p className="text-sm text-amber-700 dark:text-amber-300">
              <strong>Viewer Mode:</strong> You can view and export projects, but cannot create or modify data.
            </p>
          </div>
        )}

        {/* Project List */}
        <ProjectList projects={projects} onProjectLoad={handleProjectLoad} isViewerMode={user.role === "viewer"} />
      </div>
    </div>
  )
}
