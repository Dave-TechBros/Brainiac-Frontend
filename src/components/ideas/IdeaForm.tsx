import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { X } from 'lucide-react'
import { Button, Card, Field, Input, Select, Textarea } from '@/components/ui'
import { COLLABORATION_TYPES, DEVELOPMENT_STAGES, IDEA_CATEGORIES, NIGERIAN_CITIES_BY_STATE, NIGERIAN_STATES } from '@/data/nigeria'
import { ideaSchema } from '@/lib/schemas'
import { useCreateIdea, useUpdateIdea } from '@/hooks/queries'
import { useToast } from '@/context/ToastContext'
import { cn } from '@/lib/utils'
import type { CollaborationType, Idea } from '@/types'

type RawFormValues = z.infer<typeof ideaSchema>

export function IdeaForm({ idea, onDone, onCancel }: { idea?: Idea; onDone?: (ideaId: string) => void; onCancel?: () => void }) {
  const { notify } = useToast()
  const create = useCreateIdea()
  const update = useUpdateIdea()
  const [skillInput, setSkillInput] = useState('')

  const form = useForm<RawFormValues>({
    resolver: zodResolver(ideaSchema),
    defaultValues: {
      title: idea?.title ?? '',
      description: idea?.description ?? '',
      problem: idea?.problem ?? '',
      solution: idea?.solution ?? '',
      category: idea?.category ?? '',
      industry: idea?.industry ?? '',
      targetAudience: idea?.targetAudience ?? '',
      stage: idea?.stage ?? 'concept',
      requiredSkills: idea?.requiredSkills ?? [],
      collaborationTypes: idea?.collaborationTypes ?? [],
      location: idea?.location ?? null,
      remoteFriendly: idea?.remoteFriendly ?? true,
      attachments: idea?.attachments ?? [],
      visibility: idea?.visibility ?? 'public',
      fundingAmount: idea?.fundingNeeded ? String(idea.fundingNeeded.amount) : '',
    },
  })

  const selectedState = form.watch('location')?.state ?? ''
  const cities = selectedState ? NIGERIAN_CITIES_BY_STATE[selectedState] ?? [] : []
  const skills = form.watch('requiredSkills')
  const collabs = form.watch('collaborationTypes')

  const addSkill = (value?: string) => {
    const skill = (value ?? skillInput).trim()
    if (!skill) return
    if (skills.includes(skill)) { setSkillInput(''); return }
    form.setValue('requiredSkills', [...skills, skill], { shouldValidate: true })
    setSkillInput('')
  }

  const toggleCollab = (value: CollaborationType) => {
    const next = collabs.includes(value) ? collabs.filter((c) => c !== value) : [...collabs, value]
    form.setValue('collaborationTypes', next, { shouldValidate: true })
  }

  const onSubmit = form.handleSubmit(async (values) => {
    const payload = {
      title: values.title.trim(),
      description: values.description.trim(),
      problem: values.problem.trim(),
      solution: values.solution.trim(),
      category: values.category,
      industry: values.industry.trim(),
      targetAudience: values.targetAudience.trim(),
      stage: values.stage,
      requiredSkills: values.requiredSkills,
      collaborationTypes: values.collaborationTypes,
      location: values.location?.state ? { city: values.location.city || '', state: values.location.state, country: 'Nigeria' } : null,
      remoteFriendly: values.remoteFriendly,
      attachments: values.attachments,
      visibility: values.visibility,
      fundingNeeded: values.fundingAmount && Number(values.fundingAmount) > 0 ? { amount: Number(values.fundingAmount), currency: 'NGN' as const } : null,
    }
    try {
      if (idea) {
        const saved = await update.mutateAsync({ id: idea.id, patch: payload })
        notify('Idea updated')
        onDone?.(saved.id)
      } else {
        const saved = await create.mutateAsync(payload)
        notify('Idea published to the marketplace')
        onDone?.(saved.id)
      }
    } catch (error) {
      notify(error instanceof Error ? error.message : 'Could not save idea', 'error')
    }
  })

  const errors = form.formState.errors

  return (
    <Card className="editorial-frame p-4 sm:p-6">
      <form onSubmit={onSubmit} className="space-y-5">
        <div className="section-rule pb-4">
          <p className="eyebrow">{idea ? 'Update listing' : 'Structured opportunity'}</p>
          <h2 className="section-title mt-2 text-xl">{idea ? 'Edit idea' : 'Publish an idea'}</h2>
          <p className="mt-1 text-sm leading-6 text-muted">Share a clear opportunity. Brainiac helps people discover and discuss it — users handle agreements independently.</p>
        </div>

        <Field label="Idea title" required error={errors.title?.message}>
          <Input placeholder="e.g. Shared solar cold-chain hubs for smallholder farmers" {...form.register('title')} />
        </Field>

        <Field label="Short description" required error={errors.description?.message} hint="What is it, in plain language?">
          <Textarea className="min-h-[120px]" placeholder="Summarise the opportunity and who it serves..." {...form.register('description')} />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Problem being solved" required error={errors.problem?.message}>
            <Textarea className="min-h-[130px]" placeholder="What problem exists today?" {...form.register('problem')} />
          </Field>
          <Field label="Proposed solution" required error={errors.solution?.message}>
            <Textarea className="min-h-[130px]" placeholder="How does your idea solve it?" {...form.register('solution')} />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Category" required error={errors.category?.message}>
            <Select {...form.register('category')}>
              <option value="">Select category</option>
              {IDEA_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </Select>
          </Field>
          <Field label="Industry" required error={errors.industry?.message}>
            <Input placeholder="e.g. Agriculture & Food" {...form.register('industry')} />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Target audience" required error={errors.targetAudience?.message}>
            <Input placeholder="Who is this for?" {...form.register('targetAudience')} />
          </Field>
          <Field label="Development stage" required error={errors.stage?.message}>
            <Select {...form.register('stage')}>
              {DEVELOPMENT_STAGES.map((s) => <option key={s.value} value={s.value}>{s.label} — {s.hint}</option>)}
            </Select>
          </Field>
        </div>

        <Field label="Skills required" required error={errors.requiredSkills?.message} hint="Add the skills or roles needed to move this forward.">
          <div className="flex gap-2">
            <Input
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addSkill() } }}
              placeholder="e.g. Mobile Development"
              aria-label="Add required skill"
            />
            <Button type="button" variant="outline" onClick={() => addSkill()}>Add</Button>
          </div>
          {skills.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span key={skill} className="inline-flex items-center gap-1 rounded-full border border-brand/15 bg-brand-soft px-2.5 py-1 text-xs font-medium text-brand-ink">
                  {skill}
                  <button type="button" onClick={() => form.setValue('requiredSkills', skills.filter((s) => s !== skill), { shouldValidate: true })} aria-label={`Remove ${skill}`}><X className="h-3 w-3" /></button>
                </span>
              ))}
            </div>
          )}
        </Field>

        <Field label="Collaboration needed" required error={errors.collaborationTypes?.message} hint="Select all that apply.">
          <div className="flex flex-wrap gap-2">
            {COLLABORATION_TYPES.map((type) => {
              const active = collabs.includes(type.value)
              return (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => toggleCollab(type.value)}
                  className={cn('rounded-control border px-3 py-1.5 text-sm font-medium transition-colors', active ? 'border-idea/25 bg-idea-soft text-idea-ink' : 'border-line bg-surface text-muted hover:bg-elevated')}
                  aria-pressed={active}
                >
                  {type.label}
                </button>
              )
            })}
          </div>
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="State (location)">
            <Select
              value={selectedState}
              onChange={(e) => {
                const state = e.target.value
                form.setValue('location', state ? { state, city: '', country: 'Nigeria' } : null)
              }}
            >
              <option value="">No specific location</option>
              {NIGERIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
            </Select>
          </Field>
          <Field label="City">
            <Select
              value={form.watch('location')?.city ?? ''}
              onChange={(e) => {
                const city = e.target.value
                const loc = form.getValues('location')
                if (loc) form.setValue('location', { ...loc, city })
              }}
              disabled={!selectedState}
            >
              <option value="">{selectedState ? 'Select city' : 'Select state first'}</option>
              {cities.map((city) => <option key={city} value={city}>{city}</option>)}
            </Select>
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Funding needed (₦)" hint="Optional. Leave blank if not seeking funding now.">
            <Input type="number" min="0" step="1000" placeholder="e.g. 5000000" {...form.register('fundingAmount')} />
          </Field>
          <Field label="Visibility">
            <Select {...form.register('visibility')}>
              <option value="public">Public — visible in the marketplace</option>
              <option value="connections">Connections only</option>
            </Select>
          </Field>
        </div>

        <label className="flex items-center gap-2.5 text-sm text-ink">
          <input type="checkbox" className="h-4 w-4 rounded border-line text-brand focus:ring-brand" {...form.register('remoteFriendly')} />
          <span>Open to remote collaborators</span>
        </label>

        <p className="soft-panel px-3 py-3 text-xs leading-5 text-muted">
          By publishing, you confirm you have the right to share this information. Brainiac does not automatically protect intellectual property or guarantee funding. Users negotiate and complete agreements independently.
        </p>

        <div className="flex items-center justify-end gap-2 section-rule pt-4">
          {onCancel && <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>}
          <Button type="submit" variant="idea" loading={create.isPending || update.isPending}>{idea ? 'Save changes' : 'Publish idea'}</Button>
        </div>
      </form>
    </Card>
  )
}
