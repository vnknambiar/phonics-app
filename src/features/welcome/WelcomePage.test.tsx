import { fireEvent, render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import { routes } from '../../app/routes'
import { markLetterDone, markLettersDone } from '../../lib/progress'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
  return router
}

describe('Welcome page', () => {
  it('shows the app name, Mithu and the Play button', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { name: 'Smile and Spell with Priyanka' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Say hello to Mithu' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: "Let's play" })).toBeInTheDocument()
  })

  it('opens the learning map when Play is tapped', async () => {
    renderAt('/')
    fireEvent.click(screen.getByRole('button', { name: "Let's play" }))
    expect(await screen.findByRole('heading', { name: 'Group 1' }, { timeout: 3000 })).toBeInTheDocument()
  })

  it('sends unknown addresses back to the welcome page', () => {
    renderAt('/no-such-page')
    expect(screen.getByRole('button', { name: "Let's play" })).toBeInTheDocument()
  })
})

describe('Learning map', () => {
  it('lets the child start with s and keeps later letters waiting', () => {
    renderAt('/map')
    expect(screen.getByRole('button', { name: 'Letter s: play now' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Letter a: not yet' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Kite Festival quiz: not yet' })).toBeInTheDocument()
  })

  it('shows s as finished once its lesson is done', () => {
    markLetterDone('s')
    renderAt('/map')
    expect(screen.getByRole('button', { name: 'Letter s: finished' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Letter a: play now' })).toBeInTheDocument()
  })

  it('opens the s lesson from its kite', async () => {
    const router = renderAt('/map')
    fireEvent.click(screen.getByRole('button', { name: 'Letter s: play now' }))
    expect(router.state.location.pathname).toBe('/level-1/s')
    expect(await screen.findByRole('button', { name: 'The letter s. Tap to hear its sound.' })).toBeInTheDocument()
  })

  it('keeps the quiz closed until all six letters are done, even by its address', () => {
    const router = renderAt('/level-1/quiz')
    expect(router.state.location.pathname).toBe('/map')
  })

  it('opens the quiz once every letter is finished', async () => {
    markLettersDone(['s', 'a', 't', 'p', 'i', 'n'])
    renderAt('/map')
    fireEvent.click(screen.getByRole('button', { name: 'Kite Festival quiz: play now' }))
    expect(await screen.findByRole('list', { name: 'Step 1 of 10' })).toBeInTheDocument()
  })

  it('starts later letters with a warm-up of earlier sounds', async () => {
    markLetterDone('s')
    renderAt('/level-1/a')
    expect(await screen.findByRole('button', { name: 'Kite with the letter s' })).toBeInTheDocument()
  })
})

describe('Parental gate', () => {
  it('asks a grown-up question before the parents area, even when opened by its address', () => {
    renderAt('/parents')
    expect(screen.getByRole('dialog', { name: 'For grown-ups' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: "Parents' area" })).not.toBeInTheDocument()
  })

  it('opens the parents area after the right answer', () => {
    renderAt('/parents')
    const sum = screen.getByText(/× .* = \?/).textContent ?? ''
    const [a, b] = sum.match(/\d+/g)!.map(Number)
    for (const digit of String(a * b)) fireEvent.click(screen.getByRole('button', { name: digit }))
    expect(screen.getByRole('heading', { name: "Parents' area" })).toBeInTheDocument()
  })
})
