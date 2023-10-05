import { render, screen } from '@testing-library/react'

import { WithRouter } from 'client/helpers'

import PageContainer from './page-container'

describe('PageContainer', () => {
  it('should render', () => {
    render(
      <WithRouter>
        <PageContainer>
          <div>Hello</div>
        </PageContainer>
      </WithRouter>
    )
    screen.getAllByTestId('page-container')
  })
})
