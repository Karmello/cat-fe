import { render, screen, within } from '@testing-library/react'

import { AppContextProvider, PageStateContextProvider } from 'client/hooks'

import AppFormSelect from './app-form-select'

describe('UI building blocks / AppFormSelect', () => {
  const options = [
    { value: 'option1', text: 'Option 1' },
    { value: 'option2', text: 'Option 2' },
    { value: 'option3', text: 'Option 3' },
  ]

  it('should render select with label', () => {
    render(
      <AppFormSelect
        label="Select an option"
        value=""
        options={options}
        onChange={() => null}
      />
    )
    const label = screen.getByText('Select an option')
    expect(label).toBeInTheDocument()
  })

  it('should render select with options', () => {
    render(
      <AppFormSelect
        label="Select an option"
        value=""
        options={options}
        onChange={() => null}
      />
    )
    const option1 = screen.getByText('Option 1')
    const option2 = screen.getByText('Option 2')
    const option3 = screen.getByText('Option 3')
    expect(option1).toBeInTheDocument()
    expect(option2).toBeInTheDocument()
    expect(option3).toBeInTheDocument()
  })

  it('should call onChange handler when select value changes', () => {
    const handleChange = jest.fn()
    render(
      <AppContextProvider>
        <PageStateContextProvider>
          <AppFormSelect
            label="Select"
            value="option1"
            options={options}
            onChange={handleChange}
          />
        </PageStateContextProvider>
      </AppContextProvider>
    )
    const select = screen.getByTestId('app-form-select')
    select.click()
    const option2 = within(select).getByText('Option 2')
    option2.click()
    expect(handleChange).toHaveBeenCalled()
  })

  it('should show error message when error prop is provided', () => {
    render(
      <AppFormSelect
        label="Country"
        value=""
        options={options}
        onChange={() => null}
        error="is required"
      />
    )
    const error = screen.getByText('Country - is required')
    expect(error).toBeInTheDocument()
  })

  it('should show select on the left by default', () => {
    render(
      <AppFormSelect
        label="Select an option"
        value=""
        options={options}
        onChange={() => null}
      />
    )
    const select = screen.getByTestId('app-form-select')
    expect(select).toHaveClass('left')
  })

  it('should show select on the right when position prop is set to "right"', () => {
    render(
      <AppFormSelect
        label="Select an option"
        value=""
        options={options}
        onChange={() => null}
        position="right"
      />
    )
    const select = screen.getByTestId('app-form-select')
    expect(select).toHaveClass('right')
  })
})
