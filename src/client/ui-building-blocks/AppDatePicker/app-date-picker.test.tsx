import { render, screen } from '@testing-library/react'
import AppDatePicker from './app-date-picker'

describe('UI building blocks / AppDatePicker', () => {
  const mockOnChange = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should render the label', () => {
    const label = 'Test Label'
    render(
      <AppDatePicker
        label={label}
        minDate={new Date()}
        value=""
        onChange={mockOnChange}
      />
    )
    expect(screen.getByText(label)).toBeInTheDocument()
  })

  it('should render the datepicker', () => {
    render(
      <AppDatePicker
        label="Test Label"
        minDate={new Date()}
        value=""
        onChange={mockOnChange}
      />
    )
    expect(screen.getByRole('textbox')).toBeInTheDocument()
  })

  it('should disable the datepicker when disabled prop is true', () => {
    render(
      <AppDatePicker
        label="Test Label"
        minDate={new Date()}
        value=""
        onChange={mockOnChange}
        disabled
      />
    )
    expect(screen.getByRole('textbox')).toBeDisabled()
  })

  it('should display error message when error prop is provided', () => {
    const error = 'Test Error'
    render(
      <AppDatePicker
        label="Test Label"
        minDate={new Date()}
        value=""
        onChange={mockOnChange}
        error={error}
      />
    )
    expect(screen.getByText('Test Label - ' + error)).toBeInTheDocument()
  })
})
