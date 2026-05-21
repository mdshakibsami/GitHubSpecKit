import { render, screen, fireEvent } from '@testing-library/react'
import App from '../src/App'

test('renders add form and subscriptions empty state', () => {
  render(<App />)
  expect(screen.getByPlaceholderText(/paste feed url/i)).toBeInTheDocument()
  expect(screen.getByText(/no subscriptions yet/i)).toBeInTheDocument()
})
