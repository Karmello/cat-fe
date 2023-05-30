import { render, screen } from 'client/setup/test-utils'
import renderer from 'react-test-renderer'

import FluidMenu from './fluid-menu'

describe('FluidMenu', () => {
  describe('snapshots', () => {
    it('has all props default', () => {
      const tree = renderer.create(<FluidMenu>child</FluidMenu>).toJSON()
      expect(tree).toMatchSnapshot()
    })

    it('has menu items', () => {
      const tree = renderer
        .create(
          <FluidMenu
            menuItems={[
              {
                label: 'Option 1',
                icon: { name: 'user', color: 'blue' },
                onClick: () => null,
              },
              {
                label: 'Option 2',
                icon: { name: 'star', color: 'yellow' },
                onClick: () => null,
              },
            ]}
          >
            child
          </FluidMenu>
        )
        .toJSON()
      expect(tree).toMatchSnapshot()
    })

    it('has a single menu item disabled', () => {
      const tree = renderer
        .create(
          <FluidMenu
            menuItems={[
              {
                label: 'Option 1',
                icon: { name: 'user', color: 'blue' },
                onClick: () => null,
              },
              {
                label: 'Option 2',
                icon: { name: 'star', color: 'yellow' },
                disabled: true,
                onClick: () => null,
              },
            ]}
          >
            child
          </FluidMenu>
        )
        .toJSON()
      expect(tree).toMatchSnapshot()
    })

    it('has a single menu item hidden', () => {
      const tree = renderer
        .create(
          <FluidMenu
            menuItems={[
              {
                label: 'Option 1',
                icon: { name: 'user', color: 'blue' },
                onClick: () => null,
              },
              {
                label: 'Option 2',
                icon: { name: 'star', color: 'yellow' },
                hide: true,
                onClick: () => null,
              },
            ]}
          >
            child
          </FluidMenu>
        )
        .toJSON()
      expect(tree).toMatchSnapshot()
    })

    it('has custom menu items', () => {
      const tree = renderer
        .create(
          <FluidMenu
            customMenuItems={[
              {
                node: <div>Node 1</div>,
              },
              {
                node: <div>Node 2</div>,
              },
            ]}
          >
            child
          </FluidMenu>
        )
        .toJSON()
      expect(tree).toMatchSnapshot()
    })

    it('has a single custom menu item hidden', () => {
      const tree = renderer
        .create(
          <FluidMenu
            customMenuItems={[
              {
                node: <div>Node 1</div>,
              },
              {
                node: <div>Node 2</div>,
                hide: true,
              },
            ]}
          >
            child
          </FluidMenu>
        )
        .toJSON()
      expect(tree).toMatchSnapshot()
    })

    it('has an active item index set', () => {
      const tree = renderer
        .create(
          <FluidMenu
            menuItems={[
              {
                label: 'Option 1',
                icon: { name: 'user', color: 'blue' },
                onClick: () => null,
              },
              {
                label: 'Option 2',
                icon: { name: 'star', color: 'yellow' },
                onClick: () => null,
              },
            ]}
            activeItemIndex={0}
          >
            child
          </FluidMenu>
        )
        .toJSON()
      expect(tree).toMatchSnapshot()
    })

    it('is hidden', () => {
      const tree = renderer
        .create(
          <FluidMenu
            menuItems={[
              {
                label: 'Option 1',
                icon: { name: 'user', color: 'blue' },
                onClick: () => null,
              },
              {
                label: 'Option 2',
                icon: { name: 'star', color: 'yellow' },
                onClick: () => null,
              },
            ]}
            hideMenu
          >
            child
          </FluidMenu>
        )
        .toJSON()
      expect(tree).toMatchSnapshot()
    })
  })

  describe('events', () => {
    it('performs menu button click', async () => {
      const onClickMock = jest.fn()
      render(
        <FluidMenu
          menuItems={[
            {
              label: 'Option 1',
              icon: { name: 'user', color: 'blue' },
              onClick: () => null,
            },
            {
              label: 'Option 2',
              icon: { name: 'star', color: 'yellow' },
              onClick: onClickMock,
            },
          ]}
          activeItemIndex={0}
        >
          child
        </FluidMenu>
      )

      const btns = await screen.findAllByTestId('fluid-menu-btn')
      expect(btns).toHaveLength(2)

      btns[1].click()
      expect(onClickMock).toHaveBeenCalledTimes(1)
    })
  })
})
