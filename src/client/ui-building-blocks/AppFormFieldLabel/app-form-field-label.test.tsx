import { render, screen } from '@testing-library/react'
import AppFormFieldLabel from './app-form-field-label'

describe('UI building blocks / AppFormFieldLabel', () => {
  it('should render AppFormFieldLabel component with default props', () => {
    render(<AppFormFieldLabel label="Test Label" error="" />)
    const appFormFieldLabel = screen.getByText('Test Label')
    expect(appFormFieldLabel).toBeInTheDocument()
  })

  it('should render AppFormFieldLabel component with error prop', () => {
    render(<AppFormFieldLabel label="Test Label" error="Error Message" />)
    const appFormFieldLabel = screen.getByText('Test Label - Error Message')
    expect(appFormFieldLabel).toBeInTheDocument()
  })
})
