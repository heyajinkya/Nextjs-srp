"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { LogOut, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useAuth } from "../../hooks/user-auth"
import ProjectTimelineForm from "../../components/project-timeline-form"

export default function ToTPage() {
  const router = useRouter()
  const { user, logout, isLoading } = useAuth()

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

  const handleLogout = () => {
    logout()
    router.push("/auth")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-background to-blue-50 dark:from-background dark:via-background dark:to-background">
      <div className="container mx-auto px-4 py-8 max-w-full">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Transfer of Technology Timeline</h1>
            <p className="text-lg text-muted-foreground">Project timeline and milestone tracking</p>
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
              <strong>Viewer Mode:</strong> You can view the timeline and export data, but cannot create or modify
              entries.
            </p>
          </div>
        )}

        <ProjectTimelineForm isViewerMode={user.role === "viewer"} />

        {/* Navigation */}
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/">
            <Button variant="outline" className="flex items-center gap-2 bg-transparent">
              <Home size={16} />
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
