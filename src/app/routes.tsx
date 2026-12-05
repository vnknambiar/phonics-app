import { Navigate, type RouteObject } from 'react-router'
import { LessonPage } from '../features/lesson/LessonPage'
import { LearningMap } from '../features/map/LearningMap'
import { ParentsHome } from '../features/parent/ParentsHome'
import { QuizPage } from '../features/quiz/QuizPage'
import { WelcomePage } from '../features/welcome/WelcomePage'

// Every screen in the app is listed here.
export const routes: RouteObject[] = [
  { path: '/', element: <WelcomePage /> },
  { path: '/map', element: <LearningMap /> },
  { path: '/level-1/quiz', element: <QuizPage /> },
  { path: '/level-1/:letter', element: <LessonPage /> },
  // Adults only: the page itself asks the parental gate question.
  { path: '/parents', element: <ParentsHome /> },
  // Any unknown address goes back to the welcome screen.
  { path: '*', element: <Navigate to="/" replace /> },
]
