import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import { PublicLayout } from '@/components/layout/PublicLayout'
import { AppShell } from '@/components/layout/AppShell'
import { ProtectedRoute, AdminRoute, PublicOnlyRoute } from '@/components/layout/RouteGuards'
import LandingPage from '@/pages/public/LandingPage'
import AboutPage from '@/pages/public/AboutPage'
import HowItWorksPage from '@/pages/public/HowItWorksPage'
import LoginPage from '@/pages/public/LoginPage'
import SignupPage from '@/pages/public/SignupPage'
import ForgotPasswordPage from '@/pages/public/ForgotPasswordPage'
import PrivacyPage from '@/pages/public/PrivacyPage'
import TermsPage from '@/pages/public/TermsPage'
import HomePage from '@/pages/app/HomePage'
import ExplorePage from '@/pages/app/ExplorePage'
import IdeasPage from '@/pages/app/IdeasPage'
import IdeaDetailsPage from '@/pages/app/IdeaDetailsPage'
import CreateIdeaPage from '@/pages/app/CreateIdeaPage'
import EditIdeaPage from '@/pages/app/EditIdeaPage'
import PostDetailsPage from '@/pages/app/PostDetailsPage'
import CreatePostPage from '@/pages/app/CreatePostPage'
import EditPostPage from '@/pages/app/EditPostPage'
import PostsPage from '@/pages/app/PostsPage'
import ProfilePage from '@/pages/app/ProfilePage'
import EditProfilePage from '@/pages/app/EditProfilePage'
import NetworkPage from '@/pages/app/NetworkPage'
import ConnectionRequestsPage from '@/pages/app/ConnectionRequestsPage'
import MessagesPage from '@/pages/app/MessagesPage'
import NotificationsPage from '@/pages/app/NotificationsPage'
import SavedPage from '@/pages/app/SavedPage'
import ProjectsPage from '@/pages/app/ProjectsPage'
import CollaborationPage from '@/pages/app/CollaborationPage'
import WorkspacePage from '@/pages/app/WorkspacePage'
import SettingsLayout from '@/pages/app/settings/SettingsLayout'
import AccountSettingsPage from '@/pages/app/settings/AccountSettingsPage'
import PrivacySettingsPage from '@/pages/app/settings/PrivacySettingsPage'
import SecuritySettingsPage from '@/pages/app/settings/SecuritySettingsPage'
import NotificationSettingsPage from '@/pages/app/settings/NotificationSettingsPage'
import AccessibilitySettingsPage from '@/pages/app/settings/AccessibilitySettingsPage'
import AppearanceSettingsPage from '@/pages/app/settings/AppearanceSettingsPage'
import AdminLayout from '@/pages/admin/AdminLayout'
import AdminDashboardPage from '@/pages/admin/AdminDashboardPage'
import AdminUsersPage from '@/pages/admin/AdminUsersPage'
import AdminModerationPage from '@/pages/admin/AdminModerationPage'
import AdminReportsPage from '@/pages/admin/AdminReportsPage'
import AdminSponsoredPage from '@/pages/admin/AdminSponsoredPage'
import AdminStatsPage from '@/pages/admin/AdminStatsPage'
import NotFoundPage from '@/pages/public/NotFoundPage'

const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <LandingPage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/how-it-works', element: <HowItWorksPage /> },
      { path: '/privacy', element: <PrivacyPage /> },
      { path: '/terms', element: <TermsPage /> },
    ],
  },
  {
    element: <PublicOnlyRoute />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/signup', element: <SignupPage /> },
      { path: '/forgot-password', element: <ForgotPasswordPage /> },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppShell />,
        children: [
          { path: '/home', element: <HomePage /> },
          { path: '/explore', element: <ExplorePage /> },
          { path: '/ideas', element: <IdeasPage /> },
          { path: '/ideas/new', element: <CreateIdeaPage /> },
          { path: '/ideas/:id', element: <IdeaDetailsPage /> },
          { path: '/ideas/:id/edit', element: <EditIdeaPage /> },
          { path: '/posts', element: <PostsPage /> },
          { path: '/posts/:id', element: <PostDetailsPage /> },
          { path: '/posts/:id/edit', element: <EditPostPage /> },
          { path: '/create', element: <CreatePostPage /> },
          { path: '/profile/me', element: <ProfilePage /> },
          { path: '/profile/:id', element: <ProfilePage /> },
          { path: '/profile/edit', element: <EditProfilePage /> },
          { path: '/network', element: <NetworkPage /> },
          { path: '/network/requests', element: <ConnectionRequestsPage /> },
          { path: '/messages', element: <MessagesPage /> },
          { path: '/messages/:conversationId', element: <MessagesPage /> },
          { path: '/notifications', element: <NotificationsPage /> },
          { path: '/saved', element: <SavedPage /> },
          { path: '/projects', element: <ProjectsPage /> },
          { path: '/collaboration', element: <CollaborationPage /> },
          { path: '/workspace', element: <WorkspacePage /> },
          {
            path: '/settings',
            element: <SettingsLayout />,
            children: [
              { index: true, element: <AccountSettingsPage /> },
              { path: 'privacy', element: <PrivacySettingsPage /> },
              { path: 'security', element: <SecuritySettingsPage /> },
              { path: 'notifications', element: <NotificationSettingsPage /> },
              { path: 'accessibility', element: <AccessibilitySettingsPage /> },
              { path: 'appearance', element: <AppearanceSettingsPage /> },
            ],
          },
        ],
      },
      {
        path: '/admin',
        element: <AdminRoute />,
        children: [
          {
            element: <AdminLayout />,
            children: [
              { index: true, element: <AdminDashboardPage /> },
              { path: 'users', element: <AdminUsersPage /> },
              { path: 'moderation', element: <AdminModerationPage /> },
              { path: 'reports', element: <AdminReportsPage /> },
              { path: 'sponsored', element: <AdminSponsoredPage /> },
              { path: 'stats', element: <AdminStatsPage /> },
            ],
          },
        ],
      },
    ],
  },
  { element: <PublicLayout />, children: [{ path: '*', element: <NotFoundPage /> }] },
  { path: '/app', element: <Navigate to="/home" replace /> },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
