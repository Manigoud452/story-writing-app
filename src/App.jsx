import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import CreateStoryPage from './pages/CreateStoryPage'
import RegisterPage from './pages/RegisterPage'
import LoginPage from './pages/LoginPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import DashboardPage from './pages/DashboardPage'
import ProfilePage from './pages/ProfilePage'
import ProtectedRoute from './components/auth/ProtectedRoute'
import MyStoriesPage from './pages/MyStoriesPage'
import ChapterEditorPage from './pages/ChapterEditorPage'
function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
  path="/stories/:storyId"
  element={
    <ProtectedRoute>
      <ChapterEditorPage />
    </ProtectedRoute>
  }
/>
        <Route
  path="/profile"
  element={
    <ProtectedRoute>
      <ProfilePage />
    </ProtectedRoute>
  }
/>
<Route
  path="/create-story"
  element={
    <ProtectedRoute>
      <CreateStoryPage />
    </ProtectedRoute>
  }
/>
<Route
  path="/my-stories"
  element={
    <ProtectedRoute>
      <MyStoriesPage />
    </ProtectedRoute>
  }
/>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App