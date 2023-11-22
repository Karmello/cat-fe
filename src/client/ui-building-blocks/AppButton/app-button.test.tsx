import { render, screen, fireEvent } from '@testing-library/react'
import AppButton from './app-button'

describe('UI building blocks / AppButton', () => {
  it('should render button with text', () => {
    render(<AppButton text="Click me" />)
    const button = screen.getByText('Click me')
    expect(button).toBeInTheDocument()
  })

  it('should render button with icon', () => {
    render(<AppButton iconName="search" />)
    const icon = screen.getByTestId('app-button-icon')
    expect(icon).toBeInTheDocument()
  })

  it('should render button with icon on the right', () => {
    render(<AppButton iconName="search" iconPosition="right" />)
    const icon = screen.getByTestId('app-button-icon')
    expect(icon).toBeInTheDocument()
  })

  it('should render button with specified variant', () => {
    render(<AppButton variant="outlined" />)
    const button = screen.getByTestId('app-button')
    expect(button).toHaveClass('outlined')
  })

  it('should render button with specified size', () => {
    render(<AppButton size="large" />)
    const button = screen.getByTestId('app-button')
    expect(button).toHaveClass('large')
  })

  it('should render button with specified position', () => {
    render(<AppButton position="right" />)
    const button = screen.getByTestId('app-button')
    expect(button).toHaveClass('right')
  })

  it('should render button with specified text position', () => {
    render(<AppButton textPosition="right" />)
    const button = screen.getByTestId('app-button')
    expect(button).toHaveClass('textPosition_right')
  })

  it('should render button with data-testid attribute', () => {
    render(<AppButton dataTestId="custom-button" />)
    const button = screen.getByTestId('custom-button')
    expect(button).toBeInTheDocument()
  })

  it('should render button with aria-label attribute', () => {
    render(<AppButton ariaLabel="Search" />)
    const button = screen.getByLabelText('Search')
    expect(button).toBeInTheDocument()
  })

  it('should call onClick handler when button is clicked', () => {
    const handleClick = jest.fn()
    render(<AppButton onClick={handleClick} />)
    const button = screen.getByTestId('app-button')
    fireEvent.click(button)
    expect(handleClick).toHaveBeenCalled()
  })

  it('should render disabled button', () => {
    render(<AppButton disabled />)
    const button = screen.getByTestId('app-button')
    expect(button).toBeDisabled()
  })

  it('should render loading button', () => {
    render(<AppButton iconName="search" loading />)
    const icon = screen.getByTestId('app-button-icon')
    expect(icon).not.toBeVisible()
  })
})
