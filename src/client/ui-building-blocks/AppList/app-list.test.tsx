import { render, screen, fireEvent } from '@testing-library/react'

import AppList from './app-list'

const scrollToSpy = jest.spyOn(global, 'scrollTo')

describe('UI building blocks / AppList', () => {
  it('should render with default "data" prop', () => {
    render(
      <AppList>
        <div data-testid="item">item</div>
      </AppList>
    )
    expect(screen.queryByTestId('app-list')).toBeDefined()
    expect(screen.queryAllByTestId('item')).toHaveLength(0)
  })

  it('should render an empty list', () => {
    render(
      <AppList data={{ count: 0, data: [] }}>
        <div data-testid="item">item</div>
      </AppList>
    )
    expect(screen.queryByTestId('app-list')).toBeDefined()
    expect(screen.queryAllByTestId('item')).toHaveLength(0)
  })

  it('should render a list with items', () => {
    const data = { count: 2, data: [{ id: 1 }, { id: 2 }] }
    render(
      <AppList data={data} isLoading={false} isFetching={false}>
        {data.data.map(item => (
          <div key={item.id} data-testid="item">
            item
          </div>
        ))}
      </AppList>
    )
    expect(screen.queryByTestId('app-list')).toBeDefined()
    expect(screen.queryAllByTestId('item')).toHaveLength(2)
  })

  it('should render a list with title', () => {
    const data = { count: 2, data: [{ id: 1 }, { id: 2 }] }
    render(
      <AppList title="List title" data={data} isLoading={false} isFetching={false}>
        {data.data.map(item => (
          <div key={item.id} data-testid="item">
            item
          </div>
        ))}
      </AppList>
    )
    expect(screen.queryByTestId('list')).toBeDefined()
    expect(screen.queryAllByTestId('item')).toHaveLength(2)
    expect(screen.queryByText('List title')).toBeDefined()
  })

  it('should display appLoader', () => {
    render(
      <AppList isLoading>
        <div data-testid="item">item</div>
      </AppList>
    )
    expect(screen.getByTestId('app-loader')).toBeDefined()
    expect(screen.queryAllByTestId('item')).toHaveLength(0)
  })

  it('should display appLoader', () => {
    render(
      <AppList isFetching data={{ count: 0, data: [] }}>
        <div data-testid="item">item</div>
      </AppList>
    )
    expect(screen.getByTestId('app-loader')).toBeDefined()
    expect(screen.queryAllByTestId('item')).toHaveLength(0)
  })

  it('should display scroll top button and click on it', () => {
    const data = { count: 1, data: [{ id: 1 }] }
    render(
      <AppList pageSize={2} data={data} isLoading={false} isFetching={false}>
        {data.data.map(item => (
          <div key={item.id} data-testid="item">
            item
          </div>
        ))}
      </AppList>
    )
    const scrollTopBtn = screen.getByTestId('scroll-top-btn')
    expect(scrollTopBtn).toBeDefined()
    fireEvent.click(scrollTopBtn)
    expect(scrollToSpy).toHaveBeenCalledTimes(1)
    expect(scrollToSpy).toHaveBeenCalledWith({ behavior: 'smooth', top: 0 })
  })
})
