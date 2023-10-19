import { render, screen } from '@testing-library/react'

import AppLoader from './app-loader'

describe('UI building blocks / AppLoader', () => {
  it('should return null by default', () => {
    render(<AppLoader />)
    expect(screen.queryByTestId('app-loader')).toBeNull()
  })

  it('should render when "active" prop set to true', () => {
    render(<AppLoader active />)
    expect(screen.queryByTestId('app-loader')).toBeDefined()
  })
})
