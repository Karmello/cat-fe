import { render, screen, fireEvent, waitFor, within } from '@testing-library/react'

import Navigation from './navigation'

const mockOnPageChange = jest.fn()

describe('UI building blocks / Navigation', () => {
  beforeEach(() => {
    mockOnPageChange.mockClear()
  })

  it('should render with no data prop', () => {
    render(
      <Navigation
        isDisabled={false}
        pageSize={10}
        activePage={1}
        onPageChange={() => null}
      />
    )
    expect(screen.queryByTestId('list-navigation')).toBeDefined()
  })

  it('should render with some data', () => {
    render(
      <Navigation
        data={{ count: 2, data: [{ id: 1 }, { id: 2 }] }}
        isDisabled={false}
        pageSize={10}
        activePage={1}
        onPageChange={() => null}
      />
    )
    expect(screen.queryByTestId('list-navigation')).toBeDefined()
  })

  it('should call "onPageChange" when dropdown item changes', async () => {
    render(
      <Navigation
        data={{ count: 5, data: [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }] }}
        isDisabled={false}
        pageSize={2}
        activePage={1}
        onPageChange={mockOnPageChange}
      />
    )
    expect(screen.queryByTestId('list-navigation')).toBeDefined()
    fireEvent.click(
      within(screen.getByTestId('list-navigation-dropdown')).getAllByRole('option')[1]
    )
    await waitFor(() => {
      expect(mockOnPageChange).toHaveBeenCalledTimes(1)
    })
  })

  it('should call "onPageChange" when navigating', async () => {
    render(
      <Navigation
        data={{ count: 5, data: [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }] }}
        isDisabled={false}
        pageSize={2}
        activePage={1}
        onPageChange={mockOnPageChange}
      />
    )
    expect(screen.queryByTestId('list-navigation')).toBeDefined()
    fireEvent.click(screen.getByTestId('next-item-icon'))
    await waitFor(() => {
      expect(mockOnPageChange).toHaveBeenCalledTimes(1)
    })
  })
})
