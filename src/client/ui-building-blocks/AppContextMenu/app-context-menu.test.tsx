import { render, screen } from '@testing-library/react'

import AppContextMenu from './app-context-menu'

describe('UI building blocks / AppContextMenu', () => {
  it('should render menu with two items', () => {
    render(
      <AppContextMenu
        items={[
          { label: 'Menu item 1', onClick: () => null },
          { label: 'Menu item 2', onClick: () => null },
        ]}
      />
    )
    expect(screen.queryByTestId('app-context-menu')).toBeDefined()
    expect(screen.queryAllByTestId('app-context-menu-item')).toHaveLength(2)
  })

  it('should render menu with two items with icons', () => {
    render(
      <AppContextMenu
        items={[
          {
            label: 'Menu item 1',
            icon: { name: 'bug', color: 'red' },
            onClick: () => null,
          },
          {
            label: 'Menu item 2',
            icon: { name: 'close', color: 'blue' },
            onClick: () => null,
          },
        ]}
      />
    )
    expect(screen.queryByTestId('app-context-menu')).toBeDefined()
    expect(screen.queryAllByTestId('app-context-menu-item')).toHaveLength(2)
    expect(screen.queryAllByTestId('app-context-menu-item-icon')).toHaveLength(2)
  })

  it('should render menu with label and two items', () => {
    render(
      <AppContextMenu
        label="Label"
        items={[
          { label: 'Menu item 1', onClick: () => null },
          { label: 'Menu item 2', onClick: () => null },
        ]}
      />
    )
    expect(screen.queryByTestId('app-context-menu')).toBeDefined()
    expect(screen.queryByText('Label')).toBeDefined()
    expect(screen.queryAllByTestId('app-context-menu-item')).toHaveLength(2)
  })
})
