import { render, screen } from '@testing-library/react'

import { WithRouter } from 'client/helpers'

import Steps from './steps'

describe('Homepage Steps component', () => {
  it('should render', () => {
    render(
      <WithRouter>
        <Steps />
      </WithRouter>
    )
    screen.getAllByTestId('home-steps')
  })
})
