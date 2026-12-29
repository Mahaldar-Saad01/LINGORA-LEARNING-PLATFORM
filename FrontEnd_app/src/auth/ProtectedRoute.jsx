import { Navigate, Outlet, useLocation } from 'react-router-dom'
import FloatingAITutor from '../components/FloatingAITutor' // use the same file AppRoutes imports

export default function ProtectedRoute() {
  const location = useLocation()
  const hasAccessToken = Boolean(localStorage.getItem('accessToken'))

  if (!hasAccessToken) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return (
    <>
      <FloatingAITutor />
      <Outlet />
    </>
  )
}