import { render, screen, fireEvent } from '@testing-library/react'
import AppChip from './app-chip'

describe('UI building blocks / AppChip', () => {
  it('should render chip with text', () => {
    render(<AppChip text="Sample Chip" />)
    const chip = screen.getByText('Sample Chip')
    expect(chip).toBeInTheDocument()
  })

  it('should render chip with specified variant', () => {
    render(<AppChip variant="outlined" />)
    const chip = screen.getByTestId('app-chip')
    expect(chip).toHaveClass('outlined')
  })

  it('should render chip with specified size', () => {
    render(<AppChip size="large" />)
    const chip = screen.getByTestId('app-chip')
    expect(chip).toHaveClass('large')
  })

  it('should render chip with specified icon', () => {
    render(<AppChip iconName="search" />)
    const icon = screen.getByTestId('app-icon')
    expect(icon).toBeInTheDocument()
  })

  it('should call onIconClick handler when icon is clicked', () => {
    const handleIconClick = jest.fn()
    render(<AppChip iconName="search" onIconClick={handleIconClick} />)
    const icon = screen.getByTestId('app-icon')
    fireEvent.click(icon)
    expect(handleIconClick).toHaveBeenCalled()
  })

  it('should render centered chip', () => {
    render(<AppChip centered />)
    const chip = screen.getByTestId('app-chip')
    expect(chip).toHaveClass('center')
  })
})
