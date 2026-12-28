import { useState } from 'react'
import { FolderKanban, Plus, Trash2 } from 'lucide-react'
import { Button, Card, EmptyState, Field, Input, Select, Textarea } from '@/components/ui'
import { PageHeader } from '@/components/ui/page'
import { useCreateProject, useDeleteProject, useProjects } from '@/hooks/queries'
import { useToast } from '@/context/ToastContext'
import { formatDate } from '@/lib/utils'

export default function ProjectsPage() {
  const { notify } = useToast()
  const { data: projects, isLoading } = useProjects()
  const create = useCreateProject()
  const remove = useDeleteProject()
  const [adding, setAdding] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState<'planning' | 'active' | 'completed'>('planning')

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (title.trim().length < 3 || description.trim().length < 10) {
      notify('Add a title (3+ chars) and description (10+ chars)', 'error')
      return
    }
    try {
      await create.mutateAsync({ title: title.trim(), description: description.trim(), status, collaboratorIds: [], ideaId: undefined })
      notify('Project created')
      setTitle(''); setDescription(''); setStatus('planning'); setAdding(false)
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Could not create project', 'error')
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="01 / Workspace"
        title="My Projects"
        description="Track the work and collaborations you’re building on Brainiac."
        actions={<Button onClick={() => setAdding((v) => !v)} size="sm"><Plus className="h-4 w-4" /> New project</Button>}
      />

      {adding && (
        <Card className="editorial-frame p-5">
          <p className="eyebrow">New project</p>
          <form onSubmit={onSubmit} className="mt-4 space-y-3">
            <Field label="Project title" required><Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. SME Finance Field Research" /></Field>
            <Field label="Description" required><Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What are you working on?" /></Field>
            <Field label="Status"><Select value={status} onChange={(e) => setStatus(e.target.value as typeof status)}><option value="planning">Planning</option><option value="active">Active</option><option value="completed">Completed</option></Select></Field>
            <div className="flex justify-end gap-2 section-rule pt-4"><Button type="button" variant="outline" onClick={() => setAdding(false)}>Cancel</Button><Button type="submit" loading={create.isPending}>Create project</Button></div>
          </form>
        </Card>
      )}

      {isLoading ? (
        <Card className="editorial-frame p-5 text-sm text-muted">Loading projects…</Card>
      ) : projects?.length ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <Card key={project.id} className="editorial-frame p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="eyebrow text-brand-ink">{project.status}</span>
                  <h2 className="mt-2 text-base font-semibold text-ink">{project.title}</h2>
                </div>
                <button type="button" onClick={() => remove.mutateAsync(project.id).then(() => notify('Project deleted'))} className="rounded-control p-1.5 text-muted hover:bg-danger-soft hover:text-danger" aria-label="Delete project"><Trash2 className="h-4 w-4" /></button>
              </div>
              <p className="mt-2 text-sm leading-6 text-muted">{project.description}</p>
              <p className="mt-4 section-rule pt-3 font-mono text-2xs uppercase tracking-[0.08em] text-muted">Created {formatDate(project.createdAt)} · {project.collaboratorIds.length} collaborators</p>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState icon={<FolderKanban className="h-5 w-5" />} title="No projects yet" description="Create a project to organise your work and track collaborators." action={<Button size="sm" onClick={() => setAdding(true)}>Create project</Button>} />
      )}
    </div>
  )
}
