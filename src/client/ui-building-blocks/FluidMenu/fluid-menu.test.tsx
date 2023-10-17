import { render, screen, within, fireEvent } from '@testing-library/react'

import FluidMenu from './fluid-menu'

const mockOnMenuItemClick = jest.fn()

describe('UI building blocks / FluidMenu', () => {
  it('should render default menu with multiple children', () => {
    render(
      <FluidMenu
        menuItems={[
          {
            label: 'Menu item 1',
            icon: 'bug',
            onClick: () => null,
          },
          {
            label: 'Menu item 2',
            icon: 'bug',
            onClick: () => null,
          },
        ]}
        defaultItemIndex={0}
      >
        <div>content 1</div>
        <div>content 2</div>
      </FluidMenu>
    )
    expect(screen.queryByTestId('fluid-menu')).toBeDefined()
    expect(screen.queryAllByTestId('menu-item')).toHaveLength(2)
  })

  it('should render default menu with multiple children and one menu item disabled', () => {
    render(
      <FluidMenu
        menuItems={[
          {
            label: 'Menu item 1',
            icon: 'bug',
            onClick: () => null,
          },
          {
            label: 'Menu item 2',
            icon: 'bug',
            onClick: () => null,
            disabled: true,
          },
        ]}
        defaultItemIndex={0}
      >
        <div>content 1</div>
        <div>content 2</div>
      </FluidMenu>
    )
    expect(screen.queryByTestId('fluid-menu')).toBeDefined()
    expect(screen.queryAllByTestId('menu-item')).toHaveLength(2)
  })

  it('should render default menu with multiple children and one menu item hidden', () => {
    render(
      <FluidMenu
        menuItems={[
          {
            label: 'Menu item 1',
            icon: 'bug',
            onClick: () => null,
          },
          {
            label: 'Menu item 2',
            icon: 'bug',
            onClick: () => null,
            hide: true,
          },
        ]}
        defaultItemIndex={0}
      >
        <div>content 1</div>
        <div>content 2</div>
      </FluidMenu>
    )
    expect(screen.queryByTestId('fluid-menu')).toBeDefined()
    expect(screen.queryAllByTestId('menu-item')).toHaveLength(1)
  })

  it('should render default menu and call "onClick" function', () => {
    render(
      <FluidMenu
        menuItems={[
          {
            label: 'Menu item 1',
            icon: 'bug',
            onClick: () => mockOnMenuItemClick(),
          },
          {
            label: 'Menu item 2',
            icon: 'bug',
            onClick: () => mockOnMenuItemClick(),
          },
        ]}
        defaultItemIndex={0}
      >
        <div>content 1</div>
        <div>content 2</div>
      </FluidMenu>
    )
    expect(screen.queryByTestId('fluid-menu')).toBeDefined()
    expect(screen.queryAllByTestId('menu-item')).toHaveLength(2)
    fireEvent.click(within(screen.getAllByTestId('menu-item')[0]).getByRole('button'))
    expect(mockOnMenuItemClick).toHaveBeenCalledTimes(1)
  })

  it('should render default menu with an image', () => {
    render(
      <FluidMenu
        menuItems={[
          {
            label: 'Menu item 1',
            icon: 'bug',
            onClick: () => null,
          },
          {
            label: 'Menu item 2',
            icon: 'bug',
            onClick: () => null,
          },
        ]}
        defaultItemIndex={0}
      >
        <div>content 1</div>
        <div>content 2</div>
      </FluidMenu>
    )
    expect(screen.queryByTestId('fluid-menu')).toBeDefined()
    expect(screen.queryAllByTestId('menu-item')).toHaveLength(2)
    expect(screen.queryByTestId('image-container')).toBeDefined()
  })
})
