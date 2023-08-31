import { render, screen, fireEvent } from '@testing-library/react'

import SectionContainer from './section-container'

describe('UI building blocks / SectionContainer', () => {
  it('should render in not expandable mode', () => {
    render(
      <SectionContainer iconName="settings" title="Section title">
        content
      </SectionContainer>
    )
    expect(screen.queryByTestId('section-container')).toBeDefined()
    expect(screen.queryByTestId('section-container-content')).toBeVisible()
  })

  it('should render in expandable mode but not expanded', () => {
    render(
      <SectionContainer iconName="settings" title="Section title" defaultExpanded={false}>
        content
      </SectionContainer>
    )
    expect(screen.queryByTestId('section-container')).toBeDefined()
    expect(screen.queryByTestId('section-container-content')).not.toBeVisible()
  })

  it('should expand', () => {
    render(
      <SectionContainer iconName="settings" title="Section title" defaultExpanded={false}>
        content
      </SectionContainer>
    )
    expect(screen.queryByTestId('section-container')).toBeDefined()
    expect(screen.queryByTestId('section-container-content')).not.toBeVisible()
    fireEvent.click(screen.getByTestId('expand-toggle'))
    expect(screen.queryByTestId('section-container-content')).toBeVisible()
  })

  it('should render with context menu', () => {
    render(
      <SectionContainer
        iconName="settings"
        title="Section title"
        contextMenuItems={[
          { label: 'Menu item 1', onClick: () => null },
          { label: 'Menu item 2', onClick: () => null },
        ]}
      >
        content
      </SectionContainer>
    )
    expect(screen.queryByTestId('section-container')).toBeDefined()
    expect(screen.queryByTestId('section-container-content')).toBeVisible()
  })
})
