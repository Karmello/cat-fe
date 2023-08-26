import { render, screen } from 'client/helpers'
import renderer from 'react-test-renderer'

import List from './list'

jest.mock('react-i18next', () => ({
  ...jest.requireActual('react-i18next'),
  useTranslation: () => ({ t: () => null }),
}))

const renderItem = ({ label, key }) => <div key={key}>{label}</div>

describe('list', () => {
  describe('snapshots', () => {
    it('has undefined data prop', () => {
      const tree = renderer
        .create(<List data={undefined} renderItem={renderItem} />)
        .toJSON()
      expect(tree).toMatchSnapshot()
    })

    it('has no items', () => {
      const tree = renderer
        .create(<List data={{ count: 0, data: [] }} renderItem={renderItem} />)
        .toJSON()
      expect(tree).toMatchSnapshot()
    })

    it('has two items', () => {
      const tree = renderer
        .create(
          <List
            data={{
              count: 2,
              data: [
                { label: 'Item 1', key: '1' },
                { label: 'Item 2', key: '2' },
              ],
            }}
            renderItem={renderItem}
          />
        )
        .toJSON()
      expect(tree).toMatchSnapshot()
    })

    it('has two items, title and is loading', () => {
      const tree = renderer
        .create(
          <List
            data={{
              count: 2,
              data: [
                { label: 'Item 1', key: '1' },
                { label: 'Item 2', key: '2' },
              ],
            }}
            renderItem={renderItem}
            title="my-list"
            isLoading
          />
        )
        .toJSON()
      expect(tree).toMatchSnapshot()
    })
  })

  describe('events', () => {
    it('performs scroll to top button click', async () => {
      window.scrollTo = jest.fn()
      render(
        <List
          data={{
            count: 2,
            data: [
              { label: 'Item 1', key: '1' },
              { label: 'Item 2', key: '2' },
            ],
          }}
          renderItem={renderItem}
          displayScrollTopBtn
        />
      )

      const btn = await screen.findByTestId('scroll-top-btn')
      btn.click()

      expect(window.scrollTo).toHaveBeenCalledTimes(1)
    })
  })
})
