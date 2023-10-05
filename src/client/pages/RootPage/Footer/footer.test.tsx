import { render, screen } from '@testing-library/react'

import { WithRouter } from 'client/helpers'

import Footer from './footer'

describe('Footer', () => {
  it('should render', () => {
    render(
      <WithRouter>
        <Footer />
      </WithRouter>
    )
    screen.getAllByTestId('footer')
  })
})
