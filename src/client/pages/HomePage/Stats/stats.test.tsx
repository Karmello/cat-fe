import { render, screen } from '@testing-library/react'

import Stats from './stats'

describe('Homepage Stats component', () => {
  it('should render', () => {
    render(<Stats />)
    screen.getAllByTestId('home-stats')
  })
})
