import { createHashRouter } from 'react-router'
import { routes } from './routes'

// A hash router keeps page addresses after a "#" (for example .../#/map).
// GitHub Pages only knows about index.html, so this stops "page not found"
// errors when someone reloads or opens a deep link.
export const router = createHashRouter(routes)
