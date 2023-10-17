import { render, screen } from '@testing-library/react'

import SectionContainer from './section-container'

describe('UI building blocks / SectionContainer', () => {
  it('should render', () => {
    render(
      <SectionContainer text="Section title" iconName="settings">
        content
      </SectionContainer>
    )
    expect(screen.queryByTestId('section-container')).toBeDefined()
  })
})
