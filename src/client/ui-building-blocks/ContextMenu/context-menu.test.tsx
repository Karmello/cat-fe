import { render, screen } from '@testing-library/react'

import ContextMenu from './context-menu'

describe('UI building blocks / ContextMenu', () => {
  it('should render menu with two items', () => {
    render(
      <ContextMenu
        items={[
          { label: 'Menu item 1', onClick: () => null },
          { label: 'Menu item 2', onClick: () => null },
        ]}
      />
    )
    expect(screen.queryByTestId('context-menu')).toBeDefined()
    expect(screen.queryAllByTestId('context-menu-item')).toHaveLength(2)
  })

  it('should render menu with two items with icons', () => {
    render(
      <ContextMenu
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
    expect(screen.queryByTestId('context-menu')).toBeDefined()
    expect(screen.queryAllByTestId('context-menu-item')).toHaveLength(2)
    expect(screen.queryAllByTestId('context-menu-item-icon')).toHaveLength(2)
  })

  it('should render menu with label and two items', () => {
    render(
      <ContextMenu
        label="Label"
        items={[
          { label: 'Menu item 1', onClick: () => null },
          { label: 'Menu item 2', onClick: () => null },
        ]}
      />
    )
    expect(screen.queryByTestId('context-menu')).toBeDefined()
    expect(screen.queryByText('Label')).toBeDefined()
    expect(screen.queryAllByTestId('context-menu-item')).toHaveLength(2)
  })
})
