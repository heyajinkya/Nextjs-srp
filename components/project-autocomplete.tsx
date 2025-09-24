"use client"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import type { Project } from "@/types"

interface ProjectAutocompleteProps {
  projects: Project[]
  value: string
  onValueChange: (value: string) => void
  onProjectSelect: (project: Project) => void
  placeholder?: string
}

export function ProjectAutocomplete({
  projects,
  value,
  onValueChange,
  onProjectSelect,
  placeholder = "Search projects...",
}: ProjectAutocompleteProps) {
  const [open, setOpen] = React.useState(false)

  const selectedProject = projects.find((project) => project.name.toLowerCase() === value.toLowerCase())

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between bg-transparent"
        >
          {value || placeholder}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0">
        <Command>
          <CommandInput placeholder={placeholder} value={value} onValueChange={onValueChange} />
          <CommandList>
            <CommandEmpty>No projects found.</CommandEmpty>
            <CommandGroup>
              {projects
                .filter(
                  (project) =>
                    project.name.toLowerCase().includes(value.toLowerCase()) ||
                    project.code.toLowerCase().includes(value.toLowerCase()),
                )
                .map((project) => (
                  <CommandItem
                    key={project._id}
                    value={project.name}
                    onSelect={() => {
                      onValueChange(project.name)
                      onProjectSelect(project)
                      setOpen(false)
                    }}
                  >
                    <Check
                      className={cn("mr-2 h-4 w-4", selectedProject?._id === project._id ? "opacity-100" : "opacity-0")}
                    />
                    <div className="flex flex-col">
                      <span className="font-medium">{project.name}</span>
                      <span className="text-sm text-muted-foreground">
                        {project.code} • {new Date(project.date).toLocaleDateString()}
                      </span>
                    </div>
                  </CommandItem>
                ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
