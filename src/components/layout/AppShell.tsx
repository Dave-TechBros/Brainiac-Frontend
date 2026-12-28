import { Outlet, Navigate } from 'react-router-dom'
import { TopBar } from './TopBar'
import { LeftSidebar } from './LeftSidebar'
import { RightSidebar } from './RightSidebar'
import { MobileBottomNav } from './MobileBottomNav'
import { useAuth } from '@/context/AuthContext'
import { useConversations, useNotifications } from '@/hooks/queries'

export function AppShell() {
  const { isAuthenticated, user } = useAuth()
  const notifications = useNotifications()
  const conversations = useConversations()
  if (!isAuthenticated) return <Navigate to="/login" replace />

  const unreadNotifications = (notifications.data ?? []).filter((n) => !n.read).length
  const unreadMessages = (conversations.data ?? []).filter((c) => c.lastMessage && c.lastMessage.senderId !== user?.id && !c.lastMessage.readAt).length

  return (
    <div className="min-h-screen bg-canvas">
      <TopBar />
      <div className="grid w-full grid-cols-1 gap-5 px-4 pb-24 pt-5 sm:px-5 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-6 lg:px-6 lg:pb-10 xl:grid-cols-[260px_minmax(0,1fr)_320px] 2xl:grid-cols-[280px_minmax(0,1fr)_340px]">
        <div className="hidden lg:block">
          <div className="scrollbar-left sticky top-[78px] max-h-[calc(100vh-92px)] overflow-y-auto overflow-x-hidden pb-2 pl-1">
            <LeftSidebar messageCount={unreadMessages} notificationCount={unreadNotifications} />
          </div>
        </div>

        <main id="main-content" className="min-w-0">
          <Outlet />
        </main>

        <div className="hidden xl:block">
          <div className="scrollbar-left sticky top-[78px] max-h-[calc(100vh-92px)] overflow-y-auto overflow-x-hidden pb-2 pl-1">
            <RightSidebar />
          </div>
        </div>
      </div>
      <MobileBottomNav />
    </div>
  )
}
