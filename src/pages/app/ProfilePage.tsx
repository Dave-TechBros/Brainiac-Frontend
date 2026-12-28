import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { MapPin, Calendar, Pencil, Briefcase, GraduationCap, BadgeCheck, Users, Lightbulb } from 'lucide-react'
import { Avatar, Badge, Button, Card, EmptyState, Skeleton, Tabs } from '@/components/ui'
import { PostCard } from '@/components/posts/PostCard'
import { IdeaCard } from '@/components/ideas/IdeaCard'
import { ConnectionAction } from '@/components/users/UserCard'
import { useAuth } from '@/context/AuthContext'
import { useIdeas, usePosts, useUser, useConnections } from '@/hooks/queries'
import { formatDate } from '@/lib/utils'

export default function ProfilePage() {
  const { id } = useParams()
  const { user: me } = useAuth()
  const profileId = !id || id === 'me' ? me?.id : id
  const isOwn = profileId === me?.id
  const { data: user, isLoading } = useUser(profileId)
  const posts = usePosts({ authorId: profileId, page: 1, pageSize: 20 })
  const ideas = useIdeas({ page: 1, pageSize: 50 })
  const connections = useConnections('accepted')
  const [tab, setTab] = useState<'posts' | 'ideas' | 'about'>('posts')

  if (isLoading) return <div className="space-y-6"><Card className="p-6"><Skeleton className="h-20 w-20 rounded-full" /><Skeleton className="mt-4 h-6 w-48" /></Card></div>
  if (!user) return <EmptyState title="Profile not found" description="This profile may not exist." action={<Link to="/home"><Button variant="outline">Go home</Button></Link>} />

  const userIdeas = (ideas.data?.items ?? []).filter((i) => i.creatorId === user.id)
  const connectionCount = (connections.data ?? []).filter((c) => c.status === 'accepted').length

  return (
    <div className="space-y-4">
      <Card className="editorial-frame overflow-hidden">
        <div className="relative h-28 overflow-hidden border-b border-line sm:h-36">
          <img src="/images/meeting-bright.jpg" alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand/90 via-brand/50 to-transparent" />
        </div>
        <div className="px-5 pb-5 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="-mt-10 flex items-end gap-4">
              <Avatar name={user.fullName} src={user.avatarUrl} size="xl" className="ring-4 ring-surface" />
            </div>
            <div className="flex gap-2 sm:pb-1">
              {isOwn ? (
                <Link to="/profile/edit"><Button variant="outline"><Pencil className="h-4 w-4" /> Edit profile</Button></Link>
              ) : (
                <ConnectionAction user={user} />
              )}
            </div>
          </div>
          <div className="mt-4">
            <p className="eyebrow">{isOwn ? 'Your profile' : 'Professional profile'}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <h1 className="section-heading">{user.fullName}</h1>
              {user.verified && <Badge tone="brand"><BadgeCheck className="h-3.5 w-3.5" /> Verified</Badge>}
              {user.openToCollaboration && <Badge tone="success">Open to collaboration</Badge>}
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{user.headline}</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {user.location.city}, {user.location.state}, Nigeria</span>
              <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4" /> Joined {formatDate(user.createdAt)}</span>
              <span className="inline-flex items-center gap-1.5"><Users className="h-4 w-4" /> {isOwn ? connectionCount : user.connectionsCount} connections</span>
            </div>
          </div>

          {user.skills.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5 section-rule pt-4">
              {user.skills.map((skill) => <span key={skill} className="rounded-full border border-line bg-elevated px-2.5 py-1 text-xs font-medium text-muted">{skill}</span>)}
            </div>
          )}
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="space-y-4">
          <Card className="px-2 pt-1">
            <Tabs
              active={tab}
              onChange={setTab}
              tabs={[
                { value: 'posts', label: 'Posts', count: posts.data?.items.length ?? 0 },
                { value: 'ideas', label: 'Ideas', count: userIdeas.length },
                { value: 'about', label: 'About' },
              ]}
            />
          </Card>

          {tab === 'posts' && (
            <div className="space-y-4">
              {posts.data?.items.length ? posts.data.items.map((post) => <PostCard key={post.id} post={post} />) : <EmptyState title="No posts yet" description={isOwn ? 'Share an insight to get started.' : `${user.fullName.split(' ')[0]} hasn’t posted yet.`} action={isOwn ? <Link to="/create?type=post"><Button size="sm">Create a post</Button></Link> : undefined} />}
            </div>
          )}

          {tab === 'ideas' && (
            <div className="space-y-4">
              {userIdeas.length ? userIdeas.map((idea) => <IdeaCard key={idea.id} idea={idea} />) : <EmptyState icon={<Lightbulb className="h-5 w-5" />} title="No ideas yet" description={isOwn ? 'Publish an idea to the marketplace.' : `${user.fullName.split(' ')[0]} hasn’t published an idea yet.`} action={isOwn ? <Link to="/ideas/new"><Button size="sm" variant="idea">Publish an idea</Button></Link> : undefined} />}
            </div>
          )}

          {tab === 'about' && (
            <Card className="editorial-frame p-5 space-y-5">
              <div>
                <h2 className="section-title">About</h2>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-muted">{user.bio || 'No bio added yet.'}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-ink">Industries</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {user.industries.length ? user.industries.map((i) => <Badge key={i} tone="neutral">{i}</Badge>) : <p className="text-sm text-muted">No industries listed.</p>}
                </div>
              </div>
              {user.education.length > 0 && (
                <div>
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-ink"><GraduationCap className="h-4 w-4" /> Education</h3>
                  <ul className="mt-2 space-y-1 text-sm text-muted">{user.education.map((e) => <li key={e}>{e}</li>)}</ul>
                </div>
              )}
            </Card>
          )}
        </div>

        <div className="space-y-4">
          <Card className="editorial-frame p-5">
            <p className="eyebrow">Experience</p>
            <h2 className="section-title mt-1.5 flex items-center gap-2"><Briefcase className="h-4 w-4" /> Experience</h2>
            <div className="mt-4 space-y-4">
              {user.experience.length ? user.experience.map((exp) => (
                <div key={exp.id} className="border-l-2 border-line pl-3">
                  <p className="text-sm font-semibold text-ink">{exp.role}</p>
                  <p className="text-sm text-muted">{exp.organization}</p>
                  <p className="mt-0.5 text-xs text-muted">{exp.period}</p>
                  {exp.description && <p className="mt-1.5 text-xs leading-5 text-muted">{exp.description}</p>}
                </div>
              )) : <p className="text-sm text-muted">No experience added yet.</p>}
            </div>
          </Card>

          <Card className="editorial-frame p-5">
            <p className="eyebrow">Profile strength</p>
            <h2 className="section-title mt-1.5">Profile strength</h2>
            <div className="mt-3">
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="text-muted">Completion</span>
                <span className="font-semibold text-brand-ink">{user.profileCompletion}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-elevated">
                <div className="h-full rounded-full bg-brand" style={{ width: `${user.profileCompletion}%` }} />
              </div>
              {isOwn && user.profileCompletion < 100 && (
                <Link to="/profile/edit" className="mt-3 inline-flex text-sm font-semibold text-brand-ink hover:underline">Complete your profile</Link>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
