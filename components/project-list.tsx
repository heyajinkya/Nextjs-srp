"use client"

import type React from "react"
import { Calendar, Code, FileText, Edit } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Project } from "@/types"

interface ProjectListProps {
  projects: Project[]
  onProjectLoad: (project: Project) => void
}

export const ProjectList: React.FC<ProjectListProps> = ({ projects, onProjectLoad }) => {
  if (!projects?.length) {
    return (
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Projects</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">No projects found. Add your first project above.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle>Existing Projects</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          {projects.map((project) => (
            <div
              key={project._id}
              className="p-6 border border-border rounded-lg hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <FileText size={18} className="text-primary" />
                    {project.name}
                  </h4>
                  <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Code size={14} />
                      {project.code}
                    </span>
                    {project.date && (
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {new Date(project.date).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
                <Button
                  onClick={() => onProjectLoad(project)}
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <Edit size={16} />
                  Load Project
                </Button>
              </div>
              {project.objective && (
                <p className="mt-3 text-sm text-muted-foreground line-clamp-2">{project.objective}</p>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
