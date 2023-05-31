import renderer from 'react-test-renderer'

import ContextMenu from './context-menu'

describe('ContextMenu', () => {
  describe('snapshots', () => {
    it('has items undefined', () => {
      const tree = renderer.create(<ContextMenu items={undefined} />).toJSON()
      expect(tree).toMatchSnapshot()
    })

    it('has 3 items and label', () => {
      const tree = renderer
        .create(
          <ContextMenu
            label="Menu"
            items={[
              {
                label: 'Item 1',
                icon: { name: 'user', color: 'blue' },
                onClick: () => null,
              },
              {
                label: 'Item 2',
                icon: { name: 'check', color: 'green' },
                onClick: () => null,
              },
              {
                label: 'Item 3',
                icon: { name: 'bug', color: 'red' },
                onClick: () => null,
              },
            ]}
          />
        )
        .toJSON()
      expect(tree).toMatchSnapshot()
    })

    it('has 3 items and no label', () => {
      const tree = renderer
        .create(
          <ContextMenu
            items={[
              {
                label: 'Item 1',
                icon: { name: 'user', color: 'blue' },
                onClick: () => null,
              },
              {
                label: 'Item 2',
                icon: { name: 'check', color: 'green' },
                onClick: () => null,
              },
              {
                label: 'Item 3',
                icon: { name: 'bug', color: 'red' },
                onClick: () => null,
              },
            ]}
          />
        )
        .toJSON()
      expect(tree).toMatchSnapshot()
    })
  })
})
