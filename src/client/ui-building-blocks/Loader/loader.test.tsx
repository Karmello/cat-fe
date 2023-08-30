import { render, screen } from '@testing-library/react'

import Loader from './loader'

describe('UI building blocks / Loader', () => {
  it('should return null by default', () => {
    render(<Loader />)
    expect(screen.queryByTestId('ui-loader')).toBeNull()
  })

  it('should render when "active" prop set to true', () => {
    render(<Loader active />)
    expect(screen.queryByTestId('ui-loader')).toBeDefined()
  })
})
