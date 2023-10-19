import { render, screen, fireEvent } from '@testing-library/react'

import List from './list'

const scrollToSpy = jest.spyOn(global, 'scrollTo')

const mockScrollIntoView = jest.fn()
global.HTMLElement.prototype.scrollIntoView = mockScrollIntoView

describe('UI building blocks / List', () => {
  it('should render with default "data" prop', () => {
    render(<List renderItem={() => <div data-testid="item">item</div>} />)
    expect(screen.queryByTestId('list')).toBeDefined()
    expect(screen.queryAllByTestId('item')).toHaveLength(0)
  })

  it('should render an empty list', () => {
    render(
      <List
        data={{ count: 0, data: [] }}
        renderItem={() => <div data-testid="item">item</div>}
      />
    )
    expect(screen.queryByTestId('list')).toBeDefined()
    expect(screen.queryAllByTestId('item')).toHaveLength(0)
  })

  it('should render a list with items', () => {
    render(
      <List
        data={{ count: 2, data: [{ id: 1 }, { id: 2 }] }}
        renderItem={(item: { id: string }) => (
          <div key={item.id} data-testid="item">
            item
          </div>
        )}
      />
    )
    expect(screen.queryByTestId('list')).toBeDefined()
    expect(screen.queryAllByTestId('item')).toHaveLength(2)
  })

  it('should render a list with title and click on it', () => {
    render(
      <List
        title="List title"
        data={{ count: 2, data: [{ id: 1 }, { id: 2 }] }}
        renderItem={(item: { id: string }) => (
          <div key={item.id} data-testid="item">
            item
          </div>
        )}
      />
    )
    expect(screen.queryByTestId('list')).toBeDefined()
    expect(screen.queryAllByTestId('item')).toHaveLength(2)
    expect(screen.queryByText('List title')).toBeDefined()
    fireEvent.click(screen.getByTestId('title'))
    expect(mockScrollIntoView).toHaveBeenCalledTimes(1)
    expect(mockScrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' })
  })

  it('should display appLoader', () => {
    render(<List isLoading renderItem={() => <div data-testid="item">item</div>} />)
    expect(screen.getByTestId('app-loader')).toBeDefined()
    expect(screen.queryAllByTestId('item')).toHaveLength(0)
  })

  it('should display appLoader', () => {
    render(
      <List
        isFetching
        data={{ count: 0, data: [] }}
        renderItem={() => <div data-testid="item">item</div>}
      />
    )
    expect(screen.getByTestId('app-loader')).toBeDefined()
    expect(screen.queryAllByTestId('item')).toHaveLength(0)
  })

  it('should display scroll top button and click on it', () => {
    render(
      <List
        pageSize={2}
        data={{ count: 1, data: [{ id: 1 }] }}
        renderItem={(item: { id: string }) => (
          <div key={item.id} data-testid="item">
            item
          </div>
        )}
      />
    )
    const scrollTopBtn = screen.getByTestId('scroll-top-btn')
    expect(scrollTopBtn).toBeDefined()
    fireEvent.click(scrollTopBtn)
    expect(scrollToSpy).toHaveBeenCalledTimes(1)
    expect(scrollToSpy).toHaveBeenCalledWith({ behavior: 'smooth', top: 0 })
  })
})
