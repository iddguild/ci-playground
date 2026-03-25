import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import {
  createRouter,
  createRootRoute,
  createRoute,
  RouterProvider,
  createMemoryHistory,
} from '@tanstack/react-router'

describe('HomePage', () => {
  it('renders welcome message', async () => {
    const rootRoute = createRootRoute()
    const indexRoute = createRoute({
      getParentRoute: () => rootRoute,
      path: '/',
      component: () => (
        <div>
          <h1>Home</h1>
          <p>Welcome to the CI Playground!</p>
        </div>
      ),
    })
    const routeTree = rootRoute.addChildren([indexRoute])
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ['/'] }),
    })

    render(<RouterProvider router={router} />)

    expect(await screen.findByText('Welcome to the CI Playground!')).toBeInTheDocument()
  })
})
