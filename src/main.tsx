import '@fontsource/andika/latin-400.css'
import '@fontsource/andika/latin-700.css'
import './index.css'

import { MotionConfig } from 'motion/react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import { router } from './app/router'

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('The #root element is missing from index.html')

createRoot(rootElement).render(
  <StrictMode>
    {/* reducedMotion="user": if the device asks for less motion, we calm the animations. */}
    <MotionConfig reducedMotion="user">
      <RouterProvider router={router} />
    </MotionConfig>
  </StrictMode>,
)
